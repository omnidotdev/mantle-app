import { pluralize } from "@/features/dashboard/lib/metrics";
import { lateUseSummary } from "@/features/partners/alerts";

/** The API's limit on the exports in one import */
export const MAX_IMPORT_BYTES = 10 * 1024 * 1024;

interface ImportCounts {
  newConversions: number;
  updatedConversions: number;
  unchangedConversions: number;
  beforeStart: number;
  otherProgramOrders: number;
  refundedConversions: number;
  reducedConversions: number;
  usedAfterEnd: {
    code: string;
    partnerName: string;
    orders: number;
    latestOn: string;
  }[];
  verifiedAgainstSync: number;
  unmatchedCodes: { code: string; orders: number }[];
}

interface PartnerTotal {
  newCount: number;
  newBase: string;
  newCommission: string;
}

/** Orders an import writes: new ones, and ones that changed since */
export const importCount = (result: ImportCounts) =>
  result.newConversions + result.updatedConversions;

/** The import button, e.g. "Import 3 orders" */
export const importButtonLabel = (count: number) =>
  `Import ${pluralize(count, "order")}`;

const cents = (value: string) => Math.round(Number(value) * 100);

/** Every partner's new orders added up */
export const importTotals = (perPartner: PartnerTotal[]) => {
  const total = perPartner.reduce(
    (sum, p) => ({
      count: sum.count + p.newCount,
      base: sum.base + cents(p.newBase),
      commission: sum.commission + cents(p.newCommission),
    }),
    { count: 0, base: 0, commission: 0 },
  );

  return {
    count: total.count,
    base: (total.base / 100).toFixed(2),
    commission: (total.commission / 100).toFixed(2),
  };
};

/** What the import leaves alone or changes besides new orders, in plain words */
export const previewNotes = (result: ImportCounts): string[] => [
  ...(result.updatedConversions
    ? [
        `${pluralize(result.updatedConversions, "order")} already imported changed since (a refund or an edit) and will be updated`,
      ]
    : []),
  ...(result.unchangedConversions
    ? [
        `${pluralize(result.unchangedConversions, "order")} already imported, unchanged`,
      ]
    : []),
  ...(result.refundedConversions
    ? [
        `${pluralize(result.refundedConversions, "order")} Etsy shows fully refunded or cancelled: recorded, never counted`,
      ]
    : []),
  ...(result.reducedConversions
    ? [
        `${pluralize(result.reducedConversions, "partly refunded order")} counted on ${result.reducedConversions === 1 ? "its" : "their"} reduced item total`,
      ]
    : []),
  ...(result.beforeStart
    ? [
        `${pluralize(result.beforeStart, "order")} with a partner's code from before their start date, not counted`,
      ]
    : []),
  ...(result.otherProgramOrders
    ? [
        `${pluralize(result.otherProgramOrders, "order")} already credited in another program, left alone`,
      ]
    : []),
  ...result.usedAfterEnd.map(
    (u) =>
      `${u.code} (${u.partnerName || "Partner"}): ${lateUseSummary(u, "the code")}. Not credited, so turn the Etsy coupon off`,
  ),
  ...(result.verifiedAgainstSync
    ? [
        `${pluralize(result.verifiedAgainstSync, "order")} match orders synced from Etsy`,
      ]
    : []),
  ...result.unmatchedCodes.map(
    (u) =>
      `${u.code} (${pluralize(u.orders, "order")}): not a partner code, ignored`,
  ),
];

/** Why the chosen files cannot be imported, or null when they can */
export const filesProblem = (
  files: { name: string; size: number }[],
): string | null => {
  if (!files.length) return "Choose at least one Etsy Orders file";

  const other = files.find((f) => !f.name.toLowerCase().endsWith(".csv"));
  if (other)
    return `${other.name} is not a CSV file. Download the Orders CSV from Etsy`;

  const bytes = files.reduce((sum, f) => sum + f.size, 0);
  if (bytes > MAX_IMPORT_BYTES)
    return "These files are larger than 10 MB in total. Import fewer at a time";

  return null;
};
