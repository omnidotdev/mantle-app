import { personName } from "@/features/people/types";

export const PARTNER_STATUSES = [
  "applied",
  "approved",
  "paused",
  "removed",
] as const;

export type PartnerStatus = (typeof PARTNER_STATUSES)[number];

export const PARTNER_STATUS_LABELS: Record<string, string> = {
  applied: "Applied",
  approved: "Active",
  paused: "Paused",
  removed: "Removed",
};

export const TAX_FORM_STATUSES = ["missing", "requested", "received"] as const;

export const TAX_FORM_LABELS: Record<string, string> = {
  missing: "Not received",
  requested: "Requested",
  received: "Received",
};

/** A partner's name: their contact, else their company */
export const partnerDisplayName = ({
  person,
  company,
}: {
  person?: { firstName?: string | null; lastName?: string | null } | null;
  company?: { name?: string | null } | null;
}): string =>
  (person && personName(person)) || company?.name?.trim() || "Unnamed partner";

const DAY_MS = 86_400_000;

/** A `YYYY-MM-DD` date moved by whole days */
const addDays = (key: string, days: number) =>
  new Date(Date.parse(`${key}T00:00:00.000Z`) + days * DAY_MS)
    .toISOString()
    .slice(0, 10);

/** Today's local calendar date as `YYYY-MM-DD` */
export const todayKey = (date = new Date()) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

/**
 * The end date for a partner removed today: sales from today on stop counting.
 * The end must come after the start, so a partner who starts today or later
 * ends the day after their start
 */
export const removalEndDate = (startedOn: string, today: string): string =>
  today > startedOn ? today : addDays(startedOn, 1);

/** Buyer ids typed as a list (commas, spaces, or lines), without repeats */
export const parseBuyerIds = (text: string): string[] => [
  ...new Set(
    text
      .split(/[\s,]+/)
      .map((id) => id.trim())
      .filter(Boolean),
  ),
];

/** A typed percent ("15") as the API's rate fraction ("0.1500"), or null */
export const percentToRate = (percent: string): string | null => {
  if (!percent.trim()) return null;
  const value = Number(percent);
  if (!Number.isFinite(value)) return null;

  return (value / 100).toFixed(4);
};

/** A rate fraction ("0.1500") as a percent to edit ("15") */
export const rateToPercent = (
  rate: string | number | null | undefined,
): string =>
  rate == null || rate === ""
    ? ""
    : String(Math.round(Number(rate) * 10_000) / 100);

/** A `YYYY-MM-DD` date for a GraphQL `Date` input */
export const dateInput = (key: string) => new Date(`${key}T00:00:00.000Z`);
