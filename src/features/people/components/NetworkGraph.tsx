import { useNavigate } from "@tanstack/react-router";
import { forceCollide, forceX, forceY } from "d3-force";
import { Users } from "lucide-react";
import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import EmptyState from "@/components/core/EmptyState";
import LoadingState from "@/components/core/LoadingState";
import { TONE_CSS_VARS, getPeopleTone } from "@/features/people/tagPalette";
import { useWorkspaceSlug } from "@/lib/hooks/util/useWorkspaceSlug";
import { useTheme } from "@/providers/ThemeProvider";

import type { ForceGraphMethods, NodeObject } from "react-force-graph-2d";
import type {
  NetworkGraphData,
  NetworkHub,
  NetworkLink,
  NetworkNode,
  NetworkSizeBy,
} from "@/features/people/network";
import type { TagTone } from "@/features/people/tagPalette";

const ForceGraph2D = lazy(() => import("react-force-graph-2d"));

interface NetworkGraphProps {
  graph: NetworkGraphData;
  /** What circle sizes show */
  sizeBy?: NetworkSizeBy;
  /** Currency of the revenue figures, for hub labels when sizing by revenue */
  currency?: string | null;
  /** Shown when there is nothing to draw */
  emptyHint: string;
}

interface GraphColors {
  font: string;
  background: string;
  link: string;
  referral: string;
  label: string;
  labelBackground: string;
  hub: string;
  tones: Record<TagTone, string>;
}

/** A node as the force simulation hands it back, with its position */
type PlacedNode = NetworkNode & { x?: number; y?: number };

/** A node's label, queued while circles paint and drawn after them */
interface PendingLabel {
  x: number;
  y: number;
  radius: number;
  label: string;
  isHub: boolean;
  /** Lower draws first and wins a contested spot (the hovered node, then the biggest hubs) */
  priority: number;
}

/** A link as the simulation hands it back: ends resolved to their nodes */
type PlacedLink = Omit<NetworkLink, "source" | "target"> & {
  source: string | PlacedNode;
  target: string | PlacedNode;
};

const PERSON_RADIUS = 3;

/** Zoom level past which contact names are drawn */
const PERSON_LABEL_ZOOM = 2.5;

/** Hubs labeled at the starting zoom; more appear as you zoom in */
const HUB_LABELS_AT_FIT = 30;

/** Graph height: most of the viewport on phones, capped on large screens */
const GRAPH_HEIGHT = "min(72vh, 720px)";

/** The furthest the first fit zooms in */
const MAX_FIT_ZOOM = 2.5;

/** How faint everything outside the hovered node's neighborhood gets */
const DIMMED_ALPHA = 0.15;

const endId = (end: string | PlacedNode) =>
  typeof end === "string" ? end : end.id;

/** Read the theme tokens the canvas paints with (canvas cannot use CSS classes) */
const readGraphColors = (): GraphColors => {
  const styles = getComputedStyle(document.documentElement);
  const read = (name: string, fallback: string) =>
    styles.getPropertyValue(name).trim() || fallback;

  const tones = Object.fromEntries(
    Object.entries(TONE_CSS_VARS).map(([tone, cssVar]) => [
      tone,
      read(cssVar, "gray"),
    ]),
  ) as Record<TagTone, string>;

  return {
    font: getComputedStyle(document.body).fontFamily || "sans-serif",
    background: read("--card", "white"),
    link: read("--border", "lightgray"),
    referral: read("--primary", "teal"),
    label: read("--foreground", "black"),
    labelBackground: read("--card", "white"),
    hub: read("--primary", "teal"),
    tones,
  };
};

const NetworkGraph = ({
  graph,
  sizeBy = "contacts",
  currency,
  emptyHint,
}: NetworkGraphProps) => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const workspaceSlug = useWorkspaceSlug();
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [colors, setColors] = useState<GraphColors | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const graphRef = useRef<ForceGraphMethods | undefined>(undefined);
  // The graph data the forces were tuned for, and the one last zoomed to fit
  const tunedFor = useRef<object | null>(null);
  const fittedFor = useRef<object | null>(null);
  // Labels queued while painting circles, drawn on top once all are painted
  const pendingLabels = useRef<PendingLabel[]>([]);

  // Re-read the palette whenever the theme flips
  // biome-ignore lint/correctness/useExhaustiveDependencies: `theme` is the trigger, the colors come from the DOM
  useEffect(() => {
    setColors(readGraphColors());
  }, [theme]);

  const hasNodes = graph.nodes.length > 0;

  // Size the canvas to its container (mounted only once there is a graph)
  useEffect(() => {
    if (!hasNodes) return;

    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const { width, height } = entry.contentRect;
      setSize({ width: Math.floor(width), height: Math.floor(height) });
    });
    observer.observe(el);

    return () => observer.disconnect();
  }, [hasNodes]);

  // The simulation mutates nodes in place, so hand it fresh copies per graph
  // (and per sizing, so the layout re-spaces for the new circle sizes)
  // biome-ignore lint/correctness/useExhaustiveDependencies: `sizeBy` restarts the layout
  const graphData = useMemo(
    () => ({
      nodes: graph.nodes.map((node) => ({ ...node })),
      links: graph.links.map((link) => ({ ...link })),
    }),
    [graph, sizeBy],
  );

  const maxRevenue = useMemo(
    () =>
      Math.max(
        0,
        ...graph.nodes.map((node) => (node.kind === "hub" ? node.revenue : 0)),
      ),
    [graph],
  );
  const byRevenue = sizeBy === "revenue" && maxRevenue > 0;

  /** Hubs grow with their contacts (gently, so one big group does not dominate) or their share of the top revenue */
  const hubRadius = useCallback(
    (hub: NetworkHub) =>
      byRevenue
        ? 4 + Math.sqrt(hub.revenue / maxRevenue) * 16
        : 5 + Math.sqrt(hub.count) * 2.5,
    [byRevenue, maxRevenue],
  );

  const nodeRadius = useCallback(
    (node: NetworkNode) =>
      node.kind === "hub" ? hubRadius(node) : PERSON_RADIUS,
    [hubRadius],
  );

  /** How far a hub's contacts sit from its center */
  const linkDistance = useCallback(
    (hub: NetworkNode) => 14 + nodeRadius(hub) * 1.6,
    [nodeRadius],
  );

  const money = useMemo(() => {
    if (!currency) return null;
    try {
      return new Intl.NumberFormat(undefined, {
        style: "currency",
        currency,
        notation: "compact",
        maximumFractionDigits: 1,
      });
    } catch {
      return null;
    }
  }, [currency]);

  // Hubs ranked by size: the biggest get labels first, so names do not pile up
  const hubRank = useMemo(() => {
    const hubs = graph.nodes.filter((node) => node.kind === "hub");
    hubs.sort((a, b) =>
      byRevenue ? b.revenue - a.revenue : b.count - a.count,
    );
    return new Map(hubs.map((hub, i) => [hub.id, i]));
  }, [graph, byRevenue]);

  // Who each node is linked to, for lighting up a hovered node's neighborhood
  const neighbors = useMemo(() => {
    const map = new Map<string, Set<string>>();
    const add = (a: string, b: string) => {
      const set = map.get(a) ?? new Set<string>();
      set.add(b);
      map.set(a, set);
    };
    for (const link of graph.links) {
      add(link.source, link.target);
      add(link.target, link.source);
    }
    return map;
  }, [graph]);

  // Contacts linked to two or more hubs, ringed so they read as bridges
  const bridges = useMemo(() => {
    const groups = new Map<string, number>();
    for (const link of graph.links) {
      if (link.kind !== "group") continue;
      groups.set(link.source, (groups.get(link.source) ?? 0) + 1);
    }
    return new Set(
      [...groups.entries()].filter(([, n]) => n >= 2).map(([id]) => id),
    );
  }, [graph]);

  // Contacts on a referral line between two contacts, named so a chain reads without hovering
  const referralPeople = useMemo(() => {
    const hubs = new Set(
      graph.nodes.filter((n) => n.kind === "hub").map((n) => n.id),
    );
    const ids = new Set<string>();
    for (const link of graph.links) {
      if (link.kind !== "referral") continue;
      if (!hubs.has(link.source)) ids.add(link.source);
      if (!hubs.has(link.target)) ids.add(link.target);
    }
    return ids;
  }, [graph]);

  const hasReferrals = useMemo(
    () => graph.links.some((link) => link.kind === "referral"),
    [graph],
  );

  const inFocus = useCallback(
    (id: string) =>
      !hovered || id === hovered || !!neighbors.get(hovered)?.has(id),
    [hovered, neighbors],
  );

  // Space clusters apart: links reach past the hub's circle, and nodes push
  // each other away enough that neighboring groups do not overlap. Referral
  // links are long and weak, so they cross between clusters without pulling
  // them together
  const tuneForces = () => {
    const fg = graphRef.current;
    if (!fg || tunedFor.current === graphData) return;
    tunedFor.current = graphData;

    // Referral links between two contacts are the overlay; in the referral
    // tree they run from a referrer's hub and space like any spoke
    const crossing = (link: PlacedLink) =>
      link.kind === "referral" &&
      (link.source as PlacedNode).kind !== "hub" &&
      (link.target as PlacedNode).kind !== "hub";
    const hubEnd = (link: PlacedLink) => {
      const source = link.source as PlacedNode;
      return source.kind === "hub" ? source : (link.target as PlacedNode);
    };
    fg.d3Force("link")
      ?.distance((link: PlacedLink) =>
        crossing(link) ? 110 : linkDistance(hubEnd(link)),
      )
      // Referral lines pull gently: groups that refer each other sit nearer,
      // without one cluster being dragged into another
      .strength((link: PlacedLink) => (crossing(link) ? 0.03 : 1));
    // Hubs push hard and contacts gently, so clusters spread apart while
    // each one stays a tight ring
    fg.d3Force("charge")
      ?.strength((node: PlacedNode) => (node.kind === "hub" ? -160 : -14))
      .distanceMax(320);
    // No two circles overlap, and a hub keeps room under it for its name
    fg.d3Force(
      "collide",
      forceCollide<NodeObject>((raw) => {
        const node = raw as PlacedNode;
        return node.kind === "hub" ? nodeRadius(node) + 16 : PERSON_RADIUS + 3;
      }).iterations(2),
    );
    // A light pull to the middle keeps separate groups from drifting off
    fg.d3Force("x", forceX<NodeObject>(0).strength(0.05));
    fg.d3Force("y", forceY<NodeObject>(0).strength(0.07));
    fg.d3ReheatSimulation();
  };

  // Once the layout settles, frame the whole graph
  const fitOnce = () => {
    const fg = graphRef.current;
    if (!fg || fittedFor.current === graphData) return;
    fittedFor.current = graphData;
    fg.zoomToFit(400, 24);
    // A handful of nodes would otherwise fill the canvas edge to edge
    setTimeout(() => {
      if (fg.zoom() > MAX_FIT_ZOOM) fg.zoom(MAX_FIT_ZOOM, 300);
    }, 450);
  };

  const paintNode = useCallback(
    (raw: object, ctx: CanvasRenderingContext2D, globalScale: number) => {
      if (!colors) return;

      const node = raw as PlacedNode;

      const x = node.x ?? 0;
      const y = node.y ?? 0;
      const radius = nodeRadius(node);
      const isHub = node.kind === "hub";
      const focused = inFocus(node.id);

      ctx.globalAlpha = focused ? 1 : DIMMED_ALPHA;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.fillStyle = isHub
        ? colors.hub
        : colors.tones[getPeopleTone(node.tags)];
      ctx.fill();

      // A contact in two groups gets a ring in the hub color
      if (!isHub && bridges.has(node.id)) {
        ctx.beginPath();
        ctx.arc(x, y, radius + 1.6, 0, 2 * Math.PI);
        ctx.strokeStyle = colors.hub;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      const showLabel =
        hovered === node.id ||
        (focused &&
          (isHub
            ? (hubRank.get(node.id) ?? 0) <
              HUB_LABELS_AT_FIT * Math.max(1, globalScale) ** 2
            : globalScale >= PERSON_LABEL_ZOOM ||
              referralPeople.has(node.id) ||
              (!!hovered && neighbors.get(hovered)?.has(node.id))));
      if (!showLabel) return;

      const figure =
        byRevenue && isHub && money
          ? money.format(node.revenue)
          : isHub
            ? String(node.count)
            : null;
      const label = figure ? `${node.name} (${figure})` : node.name;

      // Queue the label; all labels are drawn after every circle, so no
      // circle ever covers a name
      pendingLabels.current.push({
        x,
        y,
        radius,
        label,
        isHub,
        priority:
          hovered === node.id ? -1 : isHub ? (hubRank.get(node.id) ?? 0) : 1000,
      });
    },
    [
      colors,
      hovered,
      hubRank,
      inFocus,
      bridges,
      neighbors,
      referralPeople,
      nodeRadius,
      byRevenue,
      money,
    ],
  );

  // Draw the queued labels in screen pixels, so they keep one size and render
  // crisply at any zoom, skipping any that would land on one already drawn
  const drawLabels = useCallback(
    (ctx: CanvasRenderingContext2D, globalScale: number) => {
      if (!colors) return;
      const taken: { x0: number; y0: number; x1: number; y1: number }[] = [];
      const queue = [...pendingLabels.current].sort(
        (a, b) => a.priority - b.priority,
      );
      for (const item of queue) {
        const fontSize = item.isHub ? 12 : 10;
        ctx.save();
        ctx.translate(item.x, item.y);
        ctx.scale(1 / globalScale, 1 / globalScale);
        ctx.font = `${item.isHub ? "600 " : ""}${fontSize}px ${colors.font}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        const textWidth = ctx.measureText(item.label).width;
        // Just below the circle, so a label stays with its circle at any size
        const top = item.radius * globalScale + 3;
        const pad = 2;
        const box = {
          x0: item.x * globalScale - textWidth / 2 - pad,
          y0: item.y * globalScale + top - pad,
          x1: item.x * globalScale + textWidth / 2 + pad,
          y1: item.y * globalScale + top + fontSize + pad,
        };
        const clash = taken.some(
          (b) =>
            box.x0 < b.x1 && box.x1 > b.x0 && box.y0 < b.y1 && box.y1 > b.y0,
        );
        if (clash && item.priority >= 0) {
          ctx.restore();
          continue;
        }
        taken.push(box);

        // A card-colored plate keeps the label legible over links and dots
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = colors.labelBackground;
        ctx.beginPath();
        ctx.roundRect(
          -textWidth / 2 - pad - 1,
          top - pad,
          textWidth + pad * 2 + 2,
          fontSize + pad * 2,
          3,
        );
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = colors.label;
        ctx.fillText(item.label, 0, top);
        ctx.restore();
      }
    },
    [colors],
  );

  const linkColor = useCallback(
    (raw: object) => {
      if (!colors) return "transparent";
      const link = raw as PlacedLink;
      const color = link.kind === "referral" ? colors.referral : colors.link;
      if (!hovered) {
        // With referral arrows on top, group lines step back so the arrows read
        return link.kind === "group" && hasReferrals
          ? `color-mix(in srgb, ${color} 55%, transparent)`
          : color;
      }
      const touches =
        endId(link.source) === hovered || endId(link.target) === hovered;
      return touches ? color : `color-mix(in srgb, ${color} 20%, transparent)`;
    },
    [colors, hovered, hasReferrals],
  );

  const openNode = useCallback(
    (node: PlacedNode) => {
      if (node.kind === "person") {
        navigate({
          to: "/@{$workspaceSlug}/people/contacts/$contactId",
          params: { workspaceSlug, contactId: node.id },
        });
        return;
      }

      const { target } = node;
      if (target.type === "company") {
        navigate({
          to: "/@{$workspaceSlug}/people/companies/$companyId",
          params: { workspaceSlug, companyId: target.companyId },
        });
        return;
      }

      if (target.type === "person") {
        navigate({
          to: "/@{$workspaceSlug}/people/contacts/$contactId",
          params: { workspaceSlug, contactId: target.personId },
        });
        return;
      }

      // Tag and option hubs open the contacts list narrowed to that group
      navigate({
        to: "/@{$workspaceSlug}/people",
        params: { workspaceSlug },
        search: (prev) => ({
          ...prev,
          tab: "contacts" as const,
          search: target.type === "search" ? target.search : "",
          fields:
            target.type === "field"
              ? `${target.fieldId}:${target.optionId}`
              : "",
        }),
      });
    },
    [navigate, workspaceSlug],
  );

  if (!hasNodes) {
    return (
      <EmptyState icon={Users} title="No network yet" description={emptyHint} />
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden"
      style={{ height: GRAPH_HEIGHT }}
    >
      {colors && size.width > 0 && (
        <Suspense fallback={<LoadingState label="Loading network graph" />}>
          <ForceGraph2D
            ref={graphRef}
            graphData={graphData}
            nodeId="id"
            nodeCanvasObject={paintNode}
            nodePointerAreaPaint={(node, color, ctx) => {
              ctx.beginPath();
              ctx.arc(
                node.x ?? 0,
                node.y ?? 0,
                nodeRadius(node as NetworkNode) + 1,
                0,
                2 * Math.PI,
              );
              ctx.fillStyle = color;
              ctx.fill();
            }}
            nodeLabel={(node) =>
              (node as NetworkNode).kind === "person"
                ? (node as NetworkNode).name
                : ""
            }
            onNodeHover={(node) => setHovered((node?.id as string) ?? null)}
            onNodeClick={(node) => openNode(node as PlacedNode)}
            onRenderFramePost={drawLabels}
            onRenderFramePre={() => {
              pendingLabels.current = [];
            }}
            width={size.width}
            height={size.height}
            linkColor={linkColor}
            linkWidth={(link) =>
              (link as PlacedLink).kind === "referral" ? 1.4 : 0.6
            }
            linkDirectionalArrowLength={(link) =>
              (link as PlacedLink).kind === "referral" ? 4 : 0
            }
            linkDirectionalArrowRelPos={0.85}
            linkCurvature={(link) =>
              (link as PlacedLink).kind === "referral" ? 0.15 : 0
            }
            backgroundColor={colors.background}
            onEngineTick={tuneForces}
            onEngineStop={fitOnce}
            // Settle quickly, then stop the simulation so the canvas idles
            cooldownTicks={220}
            d3AlphaDecay={0.04}
            d3VelocityDecay={0.35}
          />
        </Suspense>
      )}
    </div>
  );
};

export default NetworkGraph;
