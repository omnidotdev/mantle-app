/**
 * A saved view stores the list's search params (search, type, custom field
 * filters, sort). Defaults are dropped, so a view and the list it was saved
 * from compare equal however the URL spells an unset param
 */

const VIEW_FILTER_KEYS = [
  "search",
  "type",
  "fields",
  "company",
  "tag",
  "consent",
  "match",
  "sortBy",
  "sortDir",
] as const;

type ViewFilterKey = (typeof VIEW_FILTER_KEYS)[number];

export type ViewFilters = Partial<Record<ViewFilterKey, string>>;

/** Values a list treats as "no filter" */
const DEFAULTS: ViewFilters = { type: "all" };

/** The filters set on a list, without defaults */
export const pickFilters = (search: Record<string, unknown>): ViewFilters => {
  const filters: ViewFilters = {};
  for (const key of VIEW_FILTER_KEYS) {
    const value = search[key];
    if (typeof value === "string" && value && value !== DEFAULTS[key]) {
      filters[key] = value;
    }
  }
  return filters;
};

/** A stored filters value, keeping only the keys a view may set */
export const toViewFilters = (value: unknown): ViewFilters =>
  value && typeof value === "object" && !Array.isArray(value)
    ? pickFilters(value as Record<string, unknown>)
    : {};

export const sameFilters = (a: ViewFilters, b: ViewFilters): boolean =>
  VIEW_FILTER_KEYS.every((key) => (a[key] ?? "") === (b[key] ?? ""));

export const hasFilters = (filters: ViewFilters): boolean =>
  Object.keys(filters).length > 0;

/**
 * Whether a list opened from a link naming a view should take on that view's
 * filters: the link carries none of its own (e.g. a shared `?view=` URL), so
 * the list would otherwise show unfiltered under the view's chip
 */
export const linkNeedsViewFilters = (
  view: { filters: ViewFilters } | null,
  filters: ViewFilters,
): boolean => !!view && hasFilters(view.filters) && !hasFilters(filters);

/** List search params that open a view (every key set, so old filters clear) */
export const viewSearch = (filters: ViewFilters) => ({
  search: filters.search ?? "",
  type: (filters.type ?? "all") as "all" | "internal" | "external",
  fields: filters.fields ?? "",
  company: filters.company ?? "",
  tag: filters.tag ?? "",
  consent: (filters.consent === "yes" || filters.consent === "no"
    ? filters.consent
    : "") as "" | "yes" | "no",
  match: filters.match ?? "",
  sortBy: filters.sortBy,
  sortDir:
    filters.sortDir === "asc" || filters.sortDir === "desc"
      ? filters.sortDir
      : undefined,
});
