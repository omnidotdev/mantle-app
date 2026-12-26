import { formatCurrency } from "@/features/invoices/types/invoice";
import { graphqlErrorCode, partnerErrorMessage } from "@/lib/graphql/errors";

/** What to enter for a sale held after a partial refund, in the API's words */
export const PARTIAL_REFUND_BASE_HINT =
  "This sale was partly refunded. Enter the base left after the refund (the covered items or plan, without shipping or tax)";

/** The API's explanation when a partly refunded sale is counted without a base */
export const PARTIAL_REFUND_BASE_MESSAGE = `${PARTIAL_REFUND_BASE_HINT} to count it`;

/** A sale held for review, as the base field needs it */
export interface HeldSale {
  baseAmount: string;
  currency: string;
  reviewReason: string | null;
  /** The conversion's facts (refunded, creditedBase, ...), as the API gives them */
  facts?: unknown;
}

const BASE_PATTERN = /^\d{1,10}(\.\d{1,2})?$/;

const toCents = (value: unknown) => Math.round(Number(value) * 100);

const factNumber = (facts: unknown, key: string): number | null => {
  if (!facts || typeof facts !== "object") return null;
  const value = Number((facts as Record<string, unknown>)[key]);

  return Number.isFinite(value) ? value : null;
};

/**
 * The base a sale was credited with before a partial refund, in cents, when
 * it waits for the base left after it (held with `refunded` and a refund on
 * record, as the API checks), else null. An Etsy order held for a refund has
 * no refund on record and keeps its optional base
 */
export const partialRefundCeilingCents = (sale: HeldSale): number | null => {
  if (sale.reviewReason !== "refunded") return null;
  if ((factNumber(sale.facts, "refunded") ?? 0) <= 0) return null;

  return toCents(factNumber(sale.facts, "creditedBase") ?? sale.baseAmount);
};

/** The base the field opens with: the sale's own, when it has one in the program's currency */
export const initialBase = (sale: HeldSale, currency: string): string =>
  sale.currency === currency && Number(sale.baseAmount) > 0
    ? sale.baseAmount
    : "";

/**
 * What is wrong with the base entered to count a sale, or null when it can be
 * saved. Another currency needs a base in the program's; a partial refund
 * needs one above 0 and no more than the base before the refund
 */
export const reviewBaseProblem = (
  sale: HeldSale,
  base: string,
  currency: string,
): string | null => {
  const trimmed = base.trim();
  const otherCurrency = sale.currency !== currency;
  const ceiling = partialRefundCeilingCents(sale);

  if (trimmed === "") {
    if (otherCurrency) return `Enter the base in ${currency}`;

    return ceiling === null ? null : "Enter the base left after the refund";
  }
  if (!BASE_PATTERN.test(trimmed))
    return "Enter the base in dollars and cents, e.g. 27.00";
  if (ceiling === null) return null;
  if (toCents(trimmed) <= 0) return "Enter a base above 0";
  if (!otherCurrency && toCents(trimmed) > ceiling)
    return `Enter at most ${formatCurrency((ceiling / 100).toFixed(2), currency)}, the base before the refund`;

  return null;
};

/**
 * The `baseAmount` to send when counting a sale, or null to keep its base. A
 * partly refunded sale always sends it, since the API needs the base left
 */
export const baseToSend = (sale: HeldSale, base: string): string | null => {
  const trimmed = base.trim();
  if (!trimmed) return null;
  if (partialRefundCeilingCents(sale) !== null) return trimmed;

  return trimmed !== sale.baseAmount ? trimmed : null;
};

/** Toast-ready message for a review decision the API refused */
export const reviewDecisionErrorMessage = (
  err: unknown,
  sale: HeldSale,
  fallback: string,
): string =>
  graphqlErrorCode(err) === "INVALID_AMOUNT" &&
  partialRefundCeilingCents(sale) !== null
    ? PARTIAL_REFUND_BASE_MESSAGE
    : partnerErrorMessage(err, fallback);
