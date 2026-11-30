import { useNavigate } from "@tanstack/react-router";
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

import type { ForceGraphMethods } from "react-force-graph-2d";
import type {
  NetworkGraphData,
  NetworkHub,
  NetworkNode,
} from "@/features/people/network";
import type { TagTone } from "@/features/people/tagPalette";

const ForceGraph2D = lazy(() => import("react-force-graph-2d"));

interface NetworkGraphProps {
  graph: NetworkGraphData;
  /** What the hubs are, for the empty state (e.g. "company") */
  groupLabel: string;
}

interface GraphColors {
  background: string;
  link: string;
  label: string;
  labelBackground: string;
  hub: string;
  tones: Record<TagTone, string>;
}

/** A node as the force simulation hands it back, with its position */
type PlacedNode = NetworkNode & { x?: number; y?: number };

const PERSON_RADIUS = 3;

/** Zoom level past which contact names are drawn */
const PERSON_LABEL_ZOOM = 2.5;

/** Hubs labeled at the starting zoom; more appear as you zoom in */
const HUB_LABELS_AT_FIT = 15;

/** Graph height: most of the viewport on phones, capped on large screens */
const GRAPH_HEIGHT = "min(70vh, 640px)";

/** Hubs grow with their contact count, gently so one big group does not dominate */
const hubRadius = (hub: NetworkHub) => 5 + Math.sqrt(hub.count) * 2.5;

const nodeRadius = (node: NetworkNode) =>
  node.kind === "hub" ? hubRadius(node) : PERSON_RADIUS;

/** How far a hub's contacts sit from its center */
const linkDistance = (hub: NetworkNode) => 14 + nodeRadius(hub) * 1.6;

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
    background: read("--card", "white"),
    link: read("--border", "lightgray"),
    label: read("--foreground", "black"),
    labelBackground: read("--card", "white"),
    hub: read("--primary", "teal"),
    tones,
  };
};

const NetworkGraph = ({ graph, groupLabel }: NetworkGraphProps) => {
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
  const graphData = useMemo(
    () => ({
      nodes: graph.nodes.map((node) => ({ ...node })),
      links: graph.links.map((link) => ({ ...link })),
    }),
    [graph],
  );

  // Hubs ranked by size: the biggest get labels first, so names do not pile up
  const hubRank = useMemo(() => {
    const hubs = graph.nodes.filter((node) => node.kind === "hub");
    hubs.sort((a, b) => b.count - a.count);
    return new Map(hubs.map((hub, i) => [hub.id, i]));
  }, [graph]);

  // Space clusters apart: links reach past the hub's circle, and nodes push
  // each other away enough that neighboring groups do not overlap
  const tuneForces = () => {
    const fg = graphRef.current;
    if (!fg || tunedFor.current === graphData) return;
    tunedFor.current = graphData;

    fg.d3Force("link")?.distance((link: { target: NetworkNode }) =>
      linkDistance(link.target),
    );
    fg.d3Force("charge")?.strength(-28);
    fg.d3ReheatSimulation();
  };

  // Once the layout settles, frame the whole graph
  const fitOnce = () => {
    const fg = graphRef.current;
    if (!fg || fittedFor.current === graphData) return;
    fittedFor.current = graphData;
    fg.zoomToFit(400, 24);
  };

  const paintNode = useCallback(
    (raw: object, ctx: CanvasRenderingContext2D, globalScale: number) => {
      if (!colors) return;

      const node = raw as PlacedNode;

      const x = node.x ?? 0;
      const y = node.y ?? 0;
      const radius = nodeRadius(node);
      const isHub = node.kind === "hub";

      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.fillStyle = isHub
        ? colors.hub
        : colors.tones[getPeopleTone(node.tags)];
      ctx.fill();

      const showLabel =
        hovered === node.id ||
        (isHub
          ? (hubRank.get(node.id) ?? 0) <
            HUB_LABELS_AT_FIT * Math.max(1, globalScale) ** 2
          : globalScale >= PERSON_LABEL_ZOOM);
      if (!showLabel) return;

      // Labels keep a steady on-screen size whatever the zoom
      const fontSize = (isHub ? 12 : 10) / globalScale;
      const label = isHub ? `${node.name} (${node.count})` : node.name;
      ctx.font = `${isHub ? "600 " : ""}${fontSize}px sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      const textWidth = ctx.measureText(label).width;
      // A hub's label sits just outside the ring of its contacts
      const top =
        y + (isHub ? linkDistance(node) + 4 : radius + 2 / globalScale);

      // A card-colored plate keeps the label legible over links
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = colors.labelBackground;
      ctx.fillRect(
        x - textWidth / 2 - 2 / globalScale,
        top - 1 / globalScale,
        textWidth + 4 / globalScale,
        fontSize + 2 / globalScale,
      );
      ctx.globalAlpha = 1;
      ctx.fillStyle = colors.label;
      ctx.fillText(label, x, top);
    },
    [colors, hovered, hubRank],
  );

  const openNode = useCallback(
    (node: PlacedNode) => {
      if (node.kind === "person") {
        navigate({
          to: "/@{$workspaceSlug}/people/contacts/$contactId/edit",
          params: { workspaceSlug, contactId: node.id },
        });
        return;
      }

      const { target } = node;
      if (target.type === "company") {
        navigate({
          to: "/@{$workspaceSlug}/people/companies/$companyId/edit",
          params: { workspaceSlug, companyId: target.companyId },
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
      <EmptyState
        icon={Users}
        title="No network yet"
        description={`Link contacts to a ${groupLabel.toLowerCase()} to see how they connect.`}
      />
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
            width={size.width}
            height={size.height}
            linkColor={() => colors.link}
            linkWidth={0.6}
            backgroundColor={colors.background}
            onEngineTick={tuneForces}
            onEngineStop={fitOnce}
            // Settle quickly, then stop the simulation so the canvas idles
            cooldownTicks={150}
            d3AlphaDecay={0.04}
            d3VelocityDecay={0.35}
          />
        </Suspense>
      )}
    </div>
  );
};

export default NetworkGraph;
