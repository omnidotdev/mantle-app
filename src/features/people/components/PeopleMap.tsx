import { Link } from "@tanstack/react-router";
import { hierarchy, pack } from "d3-hierarchy";
import { ArrowLeft, Users, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import EmptyState from "@/components/core/EmptyState";
import { ENGAGEMENT_STATUSES } from "@/features/people/network";
import { personName } from "@/features/people/types";
import { formatMoney } from "@/features/people/usePeopleDirectory";
import { useWorkspaceSlug } from "@/lib/hooks/util/useWorkspaceSlug";
import cn from "@/lib/utils";
import Avatar, { initials } from "./Avatar";

import type { HierarchyCircularNode } from "d3-hierarchy";
import type { KeyboardEvent, ReactNode } from "react";
import type {
  ContactEngagement,
  EngagementStatus,
  NetworkGroup,
  NetworkMap,
  NetworkRevenue,
  NetworkSizeBy,
} from "@/features/people/network";
import type { Person } from "@/features/people/types";

/** Dot fill per status, on the theme's status tokens so both themes read */
const STATUS_FILL: Record<EngagementStatus, string> = {
  replied: "fill-success",
  opened: "fill-warning",
  sent: "fill-info",
  bounced: "fill-destructive",
  none: "fill-muted-foreground/30",
};

/** The same colors as legend swatches */
export const STATUS_SWATCH: Record<EngagementStatus, string> = {
  replied: "bg-success",
  opened: "bg-warning",
  sent: "bg-info",
  bounced: "bg-destructive",
  none: "bg-muted-foreground/30",
};

/** Layout units the circles are packed in, before fitting to the screen */
const LAYOUT = 1000;

/** How long a zoom takes, matching the transition classes below */
const ZOOM_MS = 700;

/** Smallest on-screen radius that gets a group label, a contact's initials, and their first name */
const GROUP_LABEL_RADIUS = 30;
const INITIALS_RADIUS = 13;
const NAME_RADIUS = 30;

/** Largest a typical contact's dot grows, in pixels: zoomed out, and zoomed into one group */
const MAX_DOT_RADIUS = 40;
const MAX_FOCUSED_DOT_RADIUS = 64;

/** Space kept clear around the circles */
const FRAME_PAD = 16;

/** How much of a group's circle its contacts fill, leaving a band at the top for its name */
const CONTENT_SCALE = 0.8;

/** Map height: square on phones, most of the viewport on large screens */
const MAP_HEIGHT = "min(72vh, 720px, 100vw)";

/** A circle as packed: the root, a group, or one contact inside a group */
interface Datum {
  group?: NetworkGroup;
  personId?: string;
  children?: Datum[];
}

type Circle = HierarchyCircularNode<Datum>;

interface Leaf {
  key: string;
  personId: string;
  groupId: string;
  x: number;
  y: number;
  r: number;
}

interface Box {
  /** Center */
  x: number;
  y: number;
  w: number;
  h: number;
}

const boxesOverlap = (a: Box, b: Box) =>
  Math.abs(a.x - b.x) < (a.w + b.w) / 2 &&
  Math.abs(a.y - b.y) < (a.h + b.h) / 2;

interface View {
  k: number;
  tx: number;
  ty: number;
}

interface PeopleMapProps {
  map: NetworkMap;
  people: Person[];
  /** A contact's first company, for the details card */
  companyOf: (personId: string) => string | undefined;
  engagement: ReadonlyMap<string, ContactEngagement>;
  /** What each status means under the current coloring */
  statusLabels: Record<EngagementStatus, string>;
  /** A campaign's name, for "Replied to <campaign>" */
  campaignName: (campaignId: string) => string | undefined;
  /** Shown under the legend (a caveat about the current coloring) */
  legendNote?: ReactNode;
  sizeBy: NetworkSizeBy;
  revenue: NetworkRevenue;
  currency: string | null;
  showReferrals: boolean;
  emptyHint: string;
}

const dateFormat = new Intl.DateTimeFormat(undefined, {
  month: "short",
  day: "numeric",
});

const formatDate = (at: string | null) => {
  const date = at ? new Date(at) : null;
  return date && Number.isFinite(date.getTime()) ? dateFormat.format(date) : "";
};

/** What a contact's status says in a sentence, e.g. "Replied to Spring update, Mar 3" */
const describeEngagement = (
  engagement: ContactEngagement | undefined,
  campaignName: (id: string) => string | undefined,
): string | null => {
  if (!engagement || engagement.status === "none") return null;
  const verb = {
    replied: "Replied to",
    opened: "Opened",
    sent: "Hasn't opened",
    bounced: "Bounced on",
  }[engagement.status];
  const name = engagement.campaignId
    ? campaignName(engagement.campaignId)
    : undefined;
  const date = formatDate(engagement.at);
  return [name ? `${verb} ${name}` : verb, date].filter(Boolean).join(", ");
};

/** Activate a focusable SVG element with Enter or Space, like a button */
const onActivate =
  (action: () => void) => (event: KeyboardEvent<SVGElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      action();
    }
  };

/**
 * The people map: each group is a circle with its contacts packed inside as
 * dots, colored by email engagement. Click a group to zoom in, a contact to
 * see their details and referrals, and the background to zoom back out
 */
const PeopleMap = ({
  map,
  people,
  companyOf,
  engagement,
  statusLabels,
  campaignName,
  legendNote,
  sizeBy,
  revenue,
  currency,
  showReferrals,
  emptyHint,
}: PeopleMapProps) => {
  const workspaceSlug = useWorkspaceSlug();
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [focusId, setFocusId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [highlight, setHighlight] = useState<EngagementStatus | null>(null);
  const [hovered, setHovered] = useState<
    { kind: "leaf"; leaf: Leaf } | { kind: "group"; circle: Circle } | null
  >(null);
  const [settled, setSettled] = useState(true);

  const hasGroups = map.groups.length > 0;
  const personById = useMemo(
    () => new Map(people.map((p) => [p.id, p])),
    [people],
  );
  const statusOf = (personId: string): EngagementStatus =>
    engagement.get(personId)?.status ?? "none";

  // Size the map to its container (mounted only once there is something to draw)
  useEffect(() => {
    if (!hasGroups) return;
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const { width, height } = entry.contentRect;
      setSize({ width: Math.floor(width), height: Math.floor(height) });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasGroups]);

  // A new grouping starts zoomed out, with nothing picked
  // biome-ignore lint/correctness/useExhaustiveDependencies: `map` is the trigger
  useEffect(() => {
    setFocusId(null);
    setSelectedId(null);
  }, [map]);

  const layout = useMemo(() => {
    const maxRevenue = Math.max(0, ...revenue.byPerson.values());
    const byRevenue = sizeBy === "revenue" && maxRevenue > 0;
    // Contacts with no revenue keep a small dot so they stay findable
    const dotValue = (personId: string) =>
      byRevenue
        ? Math.max(revenue.byPerson.get(personId) ?? 0, maxRevenue * 0.04)
        : 1;

    const root = hierarchy<Datum>({
      children: map.groups.map((group) => ({
        group,
        children: group.memberIds.map((personId) => ({ group, personId })),
      })),
    })
      .sum((d) => (d.personId ? dotValue(d.personId) : 0))
      .sort((a, b) => (b.value ?? 0) - (a.value ?? 0));

    const packed = pack<Datum>()
      .size([LAYOUT, LAYOUT])
      .padding((d) => (d.depth === 0 ? 16 : 3))(root);

    const groups = packed.children ?? [];
    // Shrink each group's contacts toward the bottom of its circle, leaving a band at the top for its name
    const leaves: Leaf[] = groups.flatMap((circle) =>
      (circle.children ?? []).flatMap((node) => {
        const { personId, group } = node.data;
        if (!personId || !group) return [];
        const cy = circle.y + circle.r * (1 - CONTENT_SCALE);
        return [
          {
            key: `${group.id}/${personId}`,
            personId,
            groupId: group.id,
            x: circle.x + (node.x - circle.x) * CONTENT_SCALE,
            y: cy + (node.y - circle.y) * CONTENT_SCALE,
            r: node.r * CONTENT_SCALE,
          },
        ];
      }),
    );

    return { root: packed, groups, leaves };
  }, [map, sizeBy, revenue]);

  const focus = layout.groups.find((g) => g.data.group?.id === focusId);

  /** Fit the focused group, or everyone, into the frame */
  const view = useMemo((): View => {
    // Fit the circles' bounds, not the packing's outer circle, so wide frames fill
    const circles = focus ? [focus] : layout.groups;
    const left = Math.min(...circles.map((c) => c.x - c.r));
    const right = Math.max(...circles.map((c) => c.x + c.r));
    const top = Math.min(...circles.map((c) => c.y - c.r));
    const bottom = Math.max(...circles.map((c) => c.y + c.r));
    const width = size.width - FRAME_PAD * 2;
    const height = size.height - FRAME_PAD * 2;
    // Small workspaces and groups stop zooming once their dots are large enough to read
    // (the typical dot, so one big earner sized by revenue does not shrink the rest)
    const radii = layout.leaves
      .filter((leaf) => !focus || leaf.groupId === focusId)
      .map((leaf) => leaf.r)
      .sort((a, b) => a - b);
    const typicalDot = radii[Math.floor(radii.length / 2)] ?? 0;
    const k =
      width > 0 && height > 0 && right > left
        ? Math.min(
            width / (right - left),
            height / (bottom - top),
            typicalDot > 0
              ? (focus ? MAX_FOCUSED_DOT_RADIUS : MAX_DOT_RADIUS) / typicalDot
              : Number.POSITIVE_INFINITY,
          )
        : 1;
    return {
      k,
      tx: size.width / 2 - ((left + right) / 2) * k,
      ty: size.height / 2 - ((top + bottom) / 2) * k,
    };
  }, [focus, focusId, layout.groups, layout.leaves, size]);

  // Only a zoom animates (a resize snaps); labels and arrows sit it out and fade back once the circles land
  // biome-ignore lint/correctness/useExhaustiveDependencies: `focusId` is the trigger
  useEffect(() => {
    const timer = setTimeout(() => setSettled(true), ZOOM_MS + 150);
    return () => clearTimeout(timer);
  }, [focusId]);

  const toScreen = useCallback(
    (x: number, y: number, r: number) => ({
      x: x * view.k + view.tx,
      y: y * view.k + view.ty,
      r: r * view.k,
    }),
    [view],
  );

  /** One dot per contact for arrows: in the focused group when they are in it */
  const anchorOf = useMemo(() => {
    const anchors = new Map<string, Leaf>();
    for (const leaf of layout.leaves) {
      const current = anchors.get(leaf.personId);
      if (!current || (leaf.groupId === focusId && current.groupId !== focusId))
        anchors.set(leaf.personId, leaf);
    }
    return anchors;
  }, [layout.leaves, focusId]);

  const referredBy = useMemo(() => {
    const referred = new Map<string, Person[]>();
    for (const person of people) {
      if (!person.referredById) continue;
      referred.set(person.referredById, [
        ...(referred.get(person.referredById) ?? []),
        person,
      ]);
    }
    return referred;
  }, [people]);

  const selected = selectedId ? personById.get(selectedId) : undefined;
  const referrer = selected?.referredById
    ? personById.get(selected.referredById)
    : undefined;
  const referred = selected ? (referredBy.get(selected.id) ?? []) : [];

  /** Referral arrows: all of them when asked, and always the picked contact's */
  const arrows = useMemo(() => {
    const pairs: { from: string; to: string; strong: boolean }[] = [];
    const seen = new Set<string>();
    const add = (from: string, to: string, strong: boolean) => {
      const key = `${from}>${to}`;
      if (seen.has(key) || !anchorOf.has(from) || !anchorOf.has(to)) return;
      seen.add(key);
      pairs.push({ from, to, strong });
    };
    if (selectedId) {
      const person = personById.get(selectedId);
      if (person?.referredById) add(person.referredById, selectedId, true);
      for (const p of referredBy.get(selectedId) ?? [])
        add(selectedId, p.id, true);
    }
    if (showReferrals) {
      for (const person of people) {
        if (person.referredById)
          add(person.referredById, person.id, !selectedId);
      }
    }
    return pairs;
  }, [selectedId, showReferrals, people, personById, referredBy, anchorOf]);

  /** Contacts the picked contact's referrals touch stay lit */
  const related = useMemo(() => {
    if (!selectedId) return null;
    const ids = new Set([selectedId]);
    for (const { from, to, strong } of arrows) {
      if (strong) {
        ids.add(from);
        ids.add(to);
      }
    }
    return ids;
  }, [selectedId, arrows]);

  const dimmed = (personId: string) =>
    (highlight !== null && statusOf(personId) !== highlight) ||
    (related !== null && !related.has(personId));

  /** Unique contacts in scope (the focused group, or everyone on the map), by status */
  const scopeIds = useMemo(() => {
    const ids = focus?.data.group
      ? focus.data.group.memberIds
      : layout.leaves.map((l) => l.personId);
    return [...new Set(ids)];
  }, [focus, layout.leaves]);

  const counts = useMemo(() => {
    const result = Object.fromEntries(
      ENGAGEMENT_STATUSES.map((s) => [s, [] as Person[]]),
    ) as Record<EngagementStatus, Person[]>;
    for (const id of scopeIds) {
      const person = personById.get(id);
      if (person) result[engagement.get(id)?.status ?? "none"].push(person);
    }
    return result;
  }, [scopeIds, personById, engagement]);

  const groupLabels = useMemo(() => {
    const labels: { id: string; name: string; x: number; y: number }[] = [];
    const placed: Box[] = [];
    // Biggest groups first; a label that would overlap one already placed is left off (hover still names it)
    const circles = focus ? [focus] : layout.groups;
    for (const circle of [...circles].sort((a, b) => b.r - a.r)) {
      const group = circle.data.group;
      if (!group) continue;
      const at = toScreen(circle.x, circle.y, circle.r);
      if (at.r < GROUP_LABEL_RADIUS) continue;
      // Centered in the band above the contacts
      const box = {
        x: at.x,
        y: at.y - at.r * CONTENT_SCALE,
        w: Math.min(group.name.length * 7 + 24, 220),
        h: 22,
      };
      if (placed.some((p) => boxesOverlap(p, box))) continue;
      placed.push(box);
      labels.push({ id: group.id, name: group.name, x: box.x, y: box.y });
    }
    return labels;
  }, [layout.groups, focus, toScreen]);

  const select = (personId: string | null) => {
    setSelectedId(personId);
    setHovered(null);
  };

  const zoomTo = (groupId: string | null) => {
    // Set together so the frame that moves the circles also carries the transition
    if (groupId !== focusId) setSettled(false);
    setFocusId(groupId);
    setSelectedId(null);
    setHovered(null);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Escape") return;
    if (selectedId) select(null);
    else if (focusId) zoomTo(null);
    else if (highlight) setHighlight(null);
  };

  if (!hasGroups) {
    return (
      <EmptyState
        icon={Users}
        title="Nothing to map yet"
        description={emptyHint}
      />
    );
  }

  const ready = size.width > 0;
  const showOverlay = ready && settled;
  const focusGroup = focus?.data.group;
  const scopeRevenue = focusGroup
    ? focusGroup.revenue
    : [...revenue.byPerson.values()].reduce((sum, v) => sum + v, 0);

  return (
    <div
      className="grid lg:grid-cols-[minmax(0,1fr)_20rem]"
      onKeyDown={onKeyDown}
    >
      <div
        ref={containerRef}
        className="relative overflow-hidden"
        style={{ height: MAP_HEIGHT }}
      >
        {ready && (
          <svg
            width={size.width}
            height={size.height}
            className="block select-none"
            role="img"
            aria-label={`Map of ${scopeIds.length} contacts in ${map.groups.length} groups`}
          >
            {/* Background: clicking empty space zooms back out */}
            <rect
              width={size.width}
              height={size.height}
              className="fill-transparent"
              onClick={() => (selectedId ? select(null) : zoomTo(null))}
            />
            <g
              className={cn(
                !settled &&
                  "transition-transform duration-700 ease-in-out motion-reduce:transition-none",
              )}
              style={{
                transform: `translate(${view.tx}px, ${view.ty}px) scale(${view.k})`,
                transformOrigin: "0 0",
              }}
            >
              {layout.groups.map((circle) => {
                const group = circle.data.group;
                if (!group) return null;
                const isFocus = group.id === focusId;
                return (
                  <circle
                    key={group.id}
                    cx={circle.x}
                    cy={circle.y}
                    r={circle.r}
                    role="button"
                    tabIndex={0}
                    aria-label={
                      isFocus
                        ? `${group.name}, zoomed in`
                        : `Zoom into ${group.name}`
                    }
                    className={cn(
                      "cursor-pointer stroke-border transition-colors outline-none focus-visible:stroke-ring",
                      isFocus
                        ? "fill-foreground/3 stroke-primary/60"
                        : "fill-foreground/4 hover:fill-foreground/8",
                      focusId !== null && !isFocus && "opacity-40",
                    )}
                    style={{ vectorEffect: "non-scaling-stroke" }}
                    strokeWidth={isFocus ? 1.5 : 1}
                    onClick={() => (isFocus ? select(null) : zoomTo(group.id))}
                    onKeyDown={onActivate(() => zoomTo(group.id))}
                    onPointerEnter={() => setHovered({ kind: "group", circle })}
                    onPointerLeave={() => setHovered(null)}
                  />
                );
              })}
              {layout.leaves.map((leaf) => {
                const isSelected = leaf.personId === selectedId;
                return (
                  <circle
                    key={leaf.key}
                    cx={leaf.x}
                    cy={leaf.y}
                    r={leaf.r}
                    className={cn(
                      "cursor-pointer transition-opacity duration-300",
                      STATUS_FILL[statusOf(leaf.personId)],
                      isSelected ? "stroke-foreground" : "stroke-card",
                      (dimmed(leaf.personId) ||
                        (focusId !== null && leaf.groupId !== focusId)) &&
                        "opacity-15",
                    )}
                    style={{ vectorEffect: "non-scaling-stroke" }}
                    strokeWidth={isSelected ? 2.5 : 1}
                    onClick={(event) => {
                      event.stopPropagation();
                      select(isSelected ? null : leaf.personId);
                    }}
                    onPointerEnter={() => setHovered({ kind: "leaf", leaf })}
                    onPointerLeave={() => setHovered(null)}
                  />
                );
              })}
            </g>

            {/* Referral arrows, drawn in screen space once a zoom lands */}
            <g
              className={cn(
                "pointer-events-none transition-opacity duration-200",
                showOverlay ? "opacity-100" : "opacity-0",
              )}
            >
              <defs>
                <marker
                  id="people-map-arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto-start-reverse"
                >
                  <path d="M0,0 L10,5 L0,10 z" className="fill-primary" />
                </marker>
              </defs>
              {arrows.map(({ from, to, strong }) => {
                const a = anchorOf.get(from);
                const b = anchorOf.get(to);
                if (!a || !b) return null;
                const p = toScreen(a.x, a.y, a.r);
                const q = toScreen(b.x, b.y, b.r);
                const dx = q.x - p.x;
                const dy = q.y - p.y;
                const dist = Math.hypot(dx, dy);
                if (dist < p.r + q.r + 4) return null;
                // Bow each arrow to one side so arrows between the same circles do not overlap
                const mx = (p.x + q.x) / 2 - dy * 0.18;
                const my = (p.y + q.y) / 2 + dx * 0.18;
                const start = towards(p, { x: mx, y: my }, p.r + 2);
                const end = towards(q, { x: mx, y: my }, q.r + 3);
                return (
                  <path
                    key={`${from}>${to}`}
                    d={`M${start.x},${start.y} Q${mx},${my} ${end.x},${end.y}`}
                    className={cn(
                      "fill-none stroke-primary",
                      strong ? "opacity-90" : "opacity-35",
                    )}
                    strokeWidth={strong ? 2 : 1.25}
                    markerEnd="url(#people-map-arrow)"
                  />
                );
              })}
            </g>
          </svg>
        )}

        {/* Labels, placed in screen space so they stay crisp and readable at any zoom */}
        <div
          className={cn(
            "pointer-events-none absolute inset-0 transition-opacity duration-200",
            showOverlay ? "opacity-100" : "opacity-0",
          )}
          aria-hidden
        >
          {groupLabels.map((label) =>
            label.id === focusId ? (
              <span
                key={label.id}
                className="absolute max-w-55 -translate-x-1/2 -translate-y-1/2 truncate rounded-full border border-primary/40 bg-card px-2.5 py-0.5 text-xs font-medium shadow-xs"
                style={{ left: label.x, top: label.y }}
              >
                {label.name}
              </span>
            ) : (
              <button
                key={label.id}
                type="button"
                tabIndex={-1}
                onClick={() => zoomTo(label.id)}
                className="pointer-events-auto absolute max-w-55 -translate-x-1/2 -translate-y-1/2 truncate rounded-full border border-border bg-card px-2.5 py-0.5 text-xs font-medium shadow-xs transition-colors hover:border-primary/50 hover:bg-accent"
                style={{ left: label.x, top: label.y }}
              >
                {label.name}
              </button>
            ),
          )}
          {layout.leaves.map((leaf) => {
            const at = toScreen(leaf.x, leaf.y, leaf.r);
            if (at.r < INITIALS_RADIUS) return null;
            if (focus && leaf.groupId !== focusId) return null;
            if (!focus && at.r < NAME_RADIUS && layout.leaves.length > 60)
              return null;
            const person = personById.get(leaf.personId);
            if (!person) return null;
            const name = personName(person);
            const text =
              at.r >= NAME_RADIUS
                ? (person.firstName || name).slice(0, Math.floor(at.r / 4.5))
                : initials(name);
            return (
              <span
                key={leaf.key}
                className={cn(
                  "absolute -translate-x-1/2 -translate-y-1/2 truncate text-center font-semibold text-white drop-shadow-sm transition-opacity duration-300 dark:text-black/80 dark:drop-shadow-none",
                  at.r >= NAME_RADIUS ? "text-xs" : "text-[0.625rem]",
                  dimmed(leaf.personId) && "opacity-20",
                  statusOf(leaf.personId) === "none" &&
                    "text-foreground/70 drop-shadow-none dark:text-foreground/70",
                )}
                style={{ left: at.x, top: at.y, maxWidth: at.r * 1.8 }}
              >
                {text}
              </span>
            );
          })}
        </div>

        {/* Hover card */}
        {hovered && showOverlay && (
          <HoverCard
            hovered={hovered}
            toScreen={toScreen}
            personById={personById}
            engagement={engagement}
            campaignName={campaignName}
            revenue={revenue}
            currency={currency}
            width={size.width}
          />
        )}

        {focusGroup && (
          <button
            type="button"
            onClick={() => zoomTo(null)}
            className="absolute top-3 left-3 inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-medium shadow-xs transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            Everyone
          </button>
        )}
      </div>

      <aside className="border-t border-border lg:border-t-0 lg:border-l">
        {selected ? (
          <div className="space-y-4 p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <Avatar
                name={personName(selected)}
                src={selected.avatarUrl}
                size="md"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{personName(selected)}</p>
                {companyOf(selected.id) && (
                  <p className="truncate text-sm text-muted-foreground">
                    {companyOf(selected.id)}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => select(null)}
                className="-mt-1 -mr-1 rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
                aria-label="Close details"
              >
                <X className="size-4" />
              </button>
            </div>

            <dl className="space-y-2.5 text-sm">
              <Fact label="Email">
                <span className="inline-flex items-center gap-2">
                  <span
                    className={cn(
                      "size-2.5 shrink-0 rounded-full",
                      STATUS_SWATCH[statusOf(selected.id)],
                    )}
                    aria-hidden
                  />
                  {describeEngagement(
                    engagement.get(selected.id),
                    campaignName,
                  ) ?? statusLabels.none}
                </span>
              </Fact>
              {(revenue.byPerson.get(selected.id) ?? 0) > 0 && (
                <Fact label="Paid">
                  {formatMoney(
                    revenue.byPerson.get(selected.id) ?? 0,
                    currency,
                  )}
                </Fact>
              )}
              {referrer && (
                <Fact label="Referred by">
                  <PersonButton person={referrer} onSelect={select} />
                </Fact>
              )}
              {referred.length > 0 && (
                <Fact label="Referred">
                  <span className="flex flex-wrap gap-x-2 gap-y-1">
                    {referred.map((p) => (
                      <PersonButton key={p.id} person={p} onSelect={select} />
                    ))}
                  </span>
                  {referralRevenue(referred, revenue) > 0 && (
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {formatMoney(
                        referralRevenue(referred, revenue),
                        currency,
                      )}{" "}
                      paid by people they referred
                    </span>
                  )}
                </Fact>
              )}
            </dl>

            <Link
              to="/@{$workspaceSlug}/people/contacts/$contactId"
              params={{ workspaceSlug, contactId: selected.id }}
              className="inline-flex h-9 w-full items-center justify-center rounded-lg border border-border bg-card text-sm font-medium transition-colors hover:bg-accent"
            >
              Open contact
            </Link>
          </div>
        ) : (
          <div className="space-y-4 p-4 sm:p-5">
            <div>
              <p className="truncate font-semibold">
                {focusGroup?.name ?? "Everyone on the map"}
              </p>
              <p className="tabular text-sm text-muted-foreground">
                {scopeIds.length}{" "}
                {scopeIds.length === 1 ? "contact" : "contacts"}
                {scopeRevenue > 0 &&
                  ` · ${formatMoney(scopeRevenue, currency, true)} paid`}
              </p>
              {focusGroup && <GroupLink group={focusGroup} />}
            </div>

            <ul className="space-y-0.5">
              {ENGAGEMENT_STATUSES.map((status) => {
                const list = counts[status];
                const active = highlight === status;
                return (
                  <li key={status}>
                    <button
                      type="button"
                      aria-pressed={active}
                      disabled={list.length === 0}
                      onClick={() => setHighlight(active ? null : status)}
                      className={cn(
                        "flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm transition-colors hover:bg-accent disabled:pointer-events-none disabled:opacity-50",
                        active && "bg-accent",
                      )}
                    >
                      <span
                        className={cn(
                          "size-3 shrink-0 rounded-full",
                          STATUS_SWATCH[status],
                        )}
                        aria-hidden
                      />
                      <span className="flex-1">{statusLabels[status]}</span>
                      <span className="tabular text-muted-foreground">
                        {list.length}
                      </span>
                    </button>
                    {active && (
                      <ul className="mt-1 mb-2 ml-7 space-y-1">
                        {list.slice(0, 8).map((p) => (
                          <li key={p.id}>
                            <PersonButton person={p} onSelect={select} />
                          </li>
                        ))}
                        {list.length > 8 && (
                          <li className="text-xs text-muted-foreground">
                            and {list.length - 8} more
                          </li>
                        )}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>

            {legendNote && (
              <p className="text-xs text-muted-foreground">{legendNote}</p>
            )}
            <p className="text-xs text-muted-foreground">
              {focusGroup
                ? "Click a contact for details and referrals."
                : "Click a circle to zoom in, or a contact for details and referrals."}
            </p>
          </div>
        )}
      </aside>
    </div>
  );
};

/** A point `distance` from `from` along the line toward `to` */
const towards = (
  from: { x: number; y: number },
  to: { x: number; y: number },
  distance: number,
) => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy) || 1;
  return {
    x: from.x + (dx / length) * distance,
    y: from.y + (dy / length) * distance,
  };
};

const referralRevenue = (referred: Person[], revenue: NetworkRevenue) =>
  referred.reduce((sum, p) => sum + (revenue.byPerson.get(p.id) ?? 0), 0);

const Fact = ({ label, children }: { label: string; children: ReactNode }) => (
  <div>
    <dt className="text-xs text-muted-foreground">{label}</dt>
    <dd className="mt-0.5">{children}</dd>
  </div>
);

const PersonButton = ({
  person,
  onSelect,
}: {
  person: Person;
  onSelect: (personId: string) => void;
}) => (
  <button
    type="button"
    onClick={() => onSelect(person.id)}
    className="text-left text-sm font-medium text-primary underline-offset-2 hover:underline"
  >
    {personName(person)}
  </button>
);

/** A link from a zoomed-in group to where it lives in the app */
const GroupLink = ({ group }: { group: NetworkGroup }) => {
  const workspaceSlug = useWorkspaceSlug();
  const { target } = group;
  const className =
    "mt-2 inline-block text-sm font-medium text-primary underline-offset-2 hover:underline";

  if (target.type === "company") {
    return (
      <Link
        to="/@{$workspaceSlug}/people/companies/$companyId"
        params={{ workspaceSlug, companyId: target.companyId }}
        className={className}
      >
        Open company
      </Link>
    );
  }
  if (target.type === "person") {
    return (
      <Link
        to="/@{$workspaceSlug}/people/contacts/$contactId"
        params={{ workspaceSlug, contactId: target.personId }}
        className={className}
      >
        Open contact
      </Link>
    );
  }
  return (
    <Link
      to="/@{$workspaceSlug}/people"
      params={{ workspaceSlug }}
      search={(prev) => ({
        ...prev,
        tab: "contacts" as const,
        search: target.type === "search" ? target.search : "",
        fields:
          target.type === "field" ? `${target.fieldId}:${target.optionId}` : "",
      })}
      className={className}
    >
      Show in list
    </Link>
  );
};

const HoverCard = ({
  hovered,
  toScreen,
  personById,
  engagement,
  campaignName,
  revenue,
  currency,
  width,
}: {
  hovered: { kind: "leaf"; leaf: Leaf } | { kind: "group"; circle: Circle };
  toScreen: (
    x: number,
    y: number,
    r: number,
  ) => { x: number; y: number; r: number };
  personById: ReadonlyMap<string, Person>;
  engagement: ReadonlyMap<string, ContactEngagement>;
  campaignName: (id: string) => string | undefined;
  revenue: NetworkRevenue;
  currency: string | null;
  width: number;
}) => {
  let title = "";
  let lines: string[] = [];
  let at: { x: number; y: number; r: number };

  if (hovered.kind === "leaf") {
    const { leaf } = hovered;
    const person = personById.get(leaf.personId);
    if (!person) return null;
    at = toScreen(leaf.x, leaf.y, leaf.r);
    title = personName(person);
    const paid = revenue.byPerson.get(leaf.personId) ?? 0;
    lines = [
      describeEngagement(engagement.get(leaf.personId), campaignName) ?? "",
      paid > 0 ? `${formatMoney(paid, currency)} paid` : "",
    ].filter(Boolean);
  } else {
    const group = hovered.circle.data.group;
    if (!group) return null;
    at = toScreen(hovered.circle.x, hovered.circle.y, hovered.circle.r);
    title = group.name;
    const n = group.memberIds.length;
    lines = [
      `${n} ${n === 1 ? "contact" : "contacts"}`,
      group.revenue > 0 ? `${formatMoney(group.revenue, currency)} paid` : "",
    ].filter(Boolean);
  }

  // Sit above the circle (below it near the top edge), nudged inside the frame near its sides
  const left = Math.min(Math.max(at.x, 110), Math.max(width - 110, 110));
  const below = at.y - at.r < 68;

  return (
    <div
      className={cn(
        "pointer-events-none absolute z-10 w-max max-w-55 -translate-x-1/2 rounded-lg border border-border bg-popover px-3 py-2 text-xs text-popover-foreground shadow-raised",
        !below && "-translate-y-full",
      )}
      style={{ left, top: below ? at.y + at.r + 8 : at.y - at.r - 8 }}
    >
      <p className="truncate font-semibold">{title}</p>
      {lines.map((line) => (
        <p key={line} className="truncate text-muted-foreground">
          {line}
        </p>
      ))}
    </div>
  );
};

export default PeopleMap;
