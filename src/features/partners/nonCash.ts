import { dateInput } from "@/features/partners/partner";

/**
 * What a partner was given instead of cash (free products to feature, free
 * access to a paid plan), recorded at its regular retail price. Its value
 * counts with cash payments toward the partner's 1099-NEC for the year it was
 * given, so it belongs on their tax form the same way a payment does
 */

export const NON_CASH_KINDS = ["product", "plan_access"] as const;

export type NonCashKind = (typeof NON_CASH_KINDS)[number];

export const NON_CASH_KIND_LABELS: Record<NonCashKind, string> = {
  product: "Free products",
  plan_access: "Free plan access",
};

export const isNonCashKind = (value: string): value is NonCashKind =>
  (NON_CASH_KINDS as readonly string[]).includes(value);

/** One item as the page lists it */
export interface NonCashItem {
  rowId: string;
  kind: string;
  description: string;
  retailValue: string;
  givenOn: string;
  note?: string | null;
}

/** What the add and edit form holds */
export interface NonCashDraft {
  kind: NonCashKind;
  description: string;
  retailValue: string;
  givenOn: string;
  note: string;
}

/** Longest description the API keeps */
const MAX_DESCRIPTION = 200;

export const emptyNonCashDraft = (givenOn: string): NonCashDraft => ({
  kind: "product",
  description: "",
  retailValue: "",
  givenOn,
  note: "",
});

export const draftOf = (item: NonCashItem): NonCashDraft => ({
  kind: isNonCashKind(item.kind) ? item.kind : "product",
  description: item.description,
  retailValue: item.retailValue,
  givenOn: item.givenOn,
  note: item.note ?? "",
});

/** Why a draft cannot be saved, or null when it can */
export const nonCashDraftProblem = (draft: NonCashDraft): string | null => {
  const description = draft.description.trim();
  if (!description) return "Say what you gave them";
  if (description.length > MAX_DESCRIPTION)
    return `Keep the description under ${MAX_DESCRIPTION} characters`;

  const value = draft.retailValue.trim();
  if (!/^\d+(\.\d{1,2})?$/.test(value) || Number(value) <= 0)
    return "Enter its retail value, more than zero";

  if (!/^\d{4}-\d{2}-\d{2}$/.test(draft.givenOn))
    return "Enter the date you gave it";

  return null;
};

/** A draft as the API stores it */
export const nonCashFields = (draft: NonCashDraft) => ({
  kind: draft.kind,
  description: draft.description.trim(),
  retailValue: draft.retailValue.trim(),
  givenOn: dateInput(draft.givenOn),
  note: draft.note.trim() || null,
});

/** Newest first */
export const sortNonCashItems = <T extends NonCashItem>(items: T[]): T[] =>
  [...items].sort(
    (a, b) =>
      b.givenOn.localeCompare(a.givenOn) ||
      a.description.localeCompare(b.description),
  );

/** Retail value given in each calendar year, newest year first */
export const nonCashByYear = (
  items: NonCashItem[],
): { year: string; total: number }[] => {
  const totals = new Map<string, number>();
  for (const item of items) {
    const year = item.givenOn.slice(0, 4);
    totals.set(
      year,
      Math.round(((totals.get(year) ?? 0) + Number(item.retailValue)) * 100) /
        100,
    );
  }

  return [...totals.entries()]
    .map(([year, total]) => ({ year, total }))
    .sort((a, b) => b.year.localeCompare(a.year));
};
