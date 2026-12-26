import Papa from "papaparse";

import { pluralize } from "@/features/dashboard/lib/metrics";
import { formatCurrency } from "@/features/invoices/types/invoice";
import { formatRate } from "@/features/partners/levels";

/** Today as a UTC date (YYYY-MM-DD), the day the API approves and pays on */
export const utcToday = (date = new Date()) => date.toISOString().slice(0, 10);

const cents = (value: string | number | null | undefined) =>
  Math.round(Number(value ?? 0) * 100);

const dollars = (amountCents: number) => (amountCents / 100).toFixed(2);

interface CommissionLike {
  rowId: string;
  partnerId: string;
  amount: string;
  rate: string;
  holdUntil: string;
  conversion: {
    externalOrderId: string;
    occurredOn: string;
    baseAmount: string;
  } | null;
}

/** Pending commissions past their hold on `today`: how many and how much */
export const dueSummary = (pending: CommissionLike[], today: string) => {
  const due = pending.filter((c) => c.holdUntil <= today);

  return {
    count: due.length,
    amount: dollars(due.reduce((sum, c) => sum + cents(c.amount), 0)),
  };
};

/** Commissions in sale order, the order the API pays them in */
export const oldestFirst = <T extends CommissionLike>(commissions: T[]) =>
  [...commissions].sort(
    (a, b) =>
      (a.conversion?.occurredOn ?? "").localeCompare(
        b.conversion?.occurredOn ?? "",
      ) ||
      (a.conversion?.externalOrderId ?? "").localeCompare(
        b.conversion?.externalOrderId ?? "",
      ),
  );

/**
 * Money paid to a partner but not matched to a paid commission (e.g. a
 * commission reversed after it was paid). The next payment draws on it
 */
export const unmatchedFunds = (
  payoutAmounts: string[],
  paidCommissionAmounts: string[],
) =>
  dollars(
    Math.max(
      0,
      payoutAmounts.reduce((sum, a) => sum + cents(a), 0) -
        paidCommissionAmounts.reduce((sum, a) => sum + cents(a), 0),
    ),
  );

/**
 * How many approved commissions (oldest first) a payment marks paid: whole
 * ones, while they fit in the amount plus unmatched earlier payments
 */
export const paidCommissionCount = ({
  approved,
  amount,
  unmatched,
}: {
  approved: string[];
  amount: string;
  unmatched: string;
}) => {
  let funds = cents(amount) + cents(unmatched);
  let count = 0;

  for (const commission of approved) {
    const value = cents(commission);
    if (value > funds) break;
    funds -= value;
    count++;
  }

  return count;
};

const AMOUNT_PATTERN = /^\d{1,10}(\.\d{1,2})?$/;

/**
 * Why a typed amount would pay part of a commission, or null. Mirrors the
 * API: an amount must pay whole approved commissions, oldest first, after
 * unmatched earlier payments, or be the whole balance
 */
export const splitsCommissionProblem = ({
  amountCents,
  owedCents,
  approved,
  unmatchedCents,
  format,
}: {
  amountCents: number;
  owedCents: number;
  approved: string[];
  unmatchedCents: number;
  format: (amountCents: number) => string;
}): string | null => {
  if (amountCents === owedCents) return null;

  const whole: number[] = [];
  let covered = 0;
  for (const commission of approved) {
    covered += cents(commission);
    if (covered - unmatchedCents > 0) whole.push(covered - unmatchedCents);
  }
  whole.push(owedCents);
  if (whole.includes(amountCents)) return null;

  const below = whole.filter((value) => value < amountCents);
  const above = whole.filter((value) => value > amountCents);
  const choices = [
    ...(below.length ? [Math.max(...below)] : []),
    ...(above.length ? [Math.min(...above)] : []),
  ];

  return `Pay ${choices.map(format).join(" or ")} so every commission is paid whole`;
};

/** Why a typed payment amount cannot be used, or null (empty pays all owed) */
export const payoutAmountProblem = (
  value: string,
  owed: string,
  currency: string,
  { approved, unmatched }: { approved: string[]; unmatched: string } = {
    approved: [],
    unmatched: "0.00",
  },
): string | null => {
  const amount = value.trim();
  if (!amount) return null;

  if (!AMOUNT_PATTERN.test(amount) || cents(amount) <= 0)
    return "Enter the amount in dollars and cents, above 0";
  if (cents(amount) > cents(owed))
    return `This is more than the ${formatCurrency(owed, currency)} owed`;

  return splitsCommissionProblem({
    amountCents: cents(amount),
    owedCents: cents(owed),
    approved,
    unmatchedCents: cents(unmatched),
    format: (value) => formatCurrency(dollars(value), currency),
  });
};

/** The record-payment dialog's title and description */
export const payoutDialogCopy = ({
  partnerName,
  amount,
  currency,
  commissionCount,
}: {
  partnerName: string;
  amount: string;
  currency: string;
  commissionCount: number;
}) => ({
  title: `Record a ${formatCurrency(amount, currency)} payment to ${partnerName}?`,
  description: `${
    commissionCount
      ? `This marks ${pluralize(commissionCount, "commission")} paid. `
      : ""
  }Pay them outside Mantle first.`,
});

interface StatementLike {
  partnerId: string;
  partnerName: string;
  owed: string;
  payNow: boolean;
  /** An ended partner with nothing left on hold: paid even below the minimum */
  finalPayment: boolean;
}

/**
 * What a partner's balance calls for: their final payment once they ended
 * and nothing is on hold or in review (paid even below the minimum), else
 * "Pay now" at the minimum, else null
 */
export const owedLabel = (statement: {
  owed: string;
  payNow: boolean;
  finalPayment: boolean;
}): "Final payment" | "Pay now" | null => {
  if (cents(statement.owed) <= 0) return null;
  if (statement.finalPayment) return "Final payment";

  return statement.payNow ? "Pay now" : null;
};

interface PartnerLike {
  rowId: string;
  taxFormStatus: string;
  payoutMethod: string | null;
  agreementSignedOn: string | null;
}

export interface OwedRow {
  partnerId: string;
  name: string;
  owed: string;
  payNow: boolean;
  /** Their final payment, paid even below the minimum */
  finalPayment: boolean;
  taxFormStatus: string;
  payoutMethod: string | null;
  /** A payment needs the signed agreement on record */
  agreementSigned: boolean;
}

/**
 * Partners owed something, removed ones included, those to pay now (at the
 * minimum, or a final payment) first
 */
export const owedRows = (
  statements: StatementLike[],
  partners: PartnerLike[],
): OwedRow[] => {
  const byId = new Map(partners.map((p) => [p.rowId, p]));

  return statements
    .filter((s) => cents(s.owed) > 0)
    .map((s) => ({
      partnerId: s.partnerId,
      name: s.partnerName || "Partner",
      owed: s.owed,
      payNow: s.payNow || s.finalPayment,
      finalPayment: s.finalPayment,
      taxFormStatus: byId.get(s.partnerId)?.taxFormStatus ?? "missing",
      payoutMethod: byId.get(s.partnerId)?.payoutMethod ?? null,
      agreementSigned: !!byId.get(s.partnerId)?.agreementSignedOn,
    }))
    .sort(
      (a, b) =>
        Number(b.payNow) - Number(a.payNow) ||
        cents(b.owed) - cents(a.owed) ||
        a.name.localeCompare(b.name),
    );
};

/**
 * What changed a partner's balance besides sales and payments, in plain
 * words: paid sales refunded later (clawed back, netted against the next
 * payment) and a removed partner's balance written off rather than asked back
 */
export const balanceAdjustments = (
  statement: { owed: string; clawedBack: string; writtenOff: string },
  currency: string,
): string[] => {
  const money = (amountCents: number) =>
    formatCurrency(dollars(amountCents), currency);
  const clawedBack = cents(statement.clawedBack);
  const owed = cents(statement.owed);
  const writtenOff = cents(statement.writtenOff);

  return [
    ...(clawedBack > 0
      ? [
          `${money(clawedBack)} clawed back: paid sales refunded later, taken out of earned`,
        ]
      : []),
    ...(owed < 0 ? [`${money(-owed)} comes off their next payment`] : []),
    ...(writtenOff > 0
      ? [`${money(writtenOff)} written off when they left, never asked back`]
      : []),
  ];
};

export interface ApprovedExportRow {
  partner: string;
  order: string;
  date: string;
  base: string;
  rate: string;
  commission: string;
}

/** Approved commissions for the export, by partner, then sale order */
export const approvedExportRows = (
  commissions: CommissionLike[],
  partnerNames: Map<string, string>,
): ApprovedExportRow[] =>
  oldestFirst(commissions)
    .map((c) => ({
      partner: partnerNames.get(c.partnerId) ?? "Partner",
      order: c.conversion?.externalOrderId ?? "",
      date: c.conversion?.occurredOn ?? "",
      base: dollars(cents(c.conversion?.baseAmount)),
      rate: formatRate(c.rate),
      commission: dollars(cents(c.amount)),
    }))
    .sort((a, b) => a.partner.localeCompare(b.partner));

/**
 * The export as CSV. Cells that a spreadsheet would run as a formula are
 * escaped, since partner names are typed by people
 */
export const approvedCsv = (rows: ApprovedExportRow[]) =>
  Papa.unparse(
    {
      fields: ["Partner", "Order", "Date", "Base", "Rate", "Commission"],
      data: rows.map((r) => [
        r.partner,
        r.order,
        r.date,
        r.base,
        r.rate,
        r.commission,
      ]),
    },
    { escapeFormulae: true },
  );

/**
 * Whether a payment's statement still has to go to the partner: one recorded
 * in Mantle, not voided, whose statement was never sent
 */
export const statementUnsent = (payout: {
  origin?: string | null;
  voidedAt: string | null;
  statementSentAt?: string | null;
}) => payout.origin === "mantle" && !payout.voidedAt && !payout.statementSentAt;

/**
 * Whether a payment without an amount (everything owed) can be recorded: the
 * balance reaches the minimum, or it is the partner's final payment
 */
export const paysAllOwed = ({
  owed,
  minimumPayout,
  finalPayment,
}: {
  owed: string;
  minimumPayout: string;
  finalPayment: boolean;
}) => finalPayment || cents(owed) >= cents(minimumPayout);
