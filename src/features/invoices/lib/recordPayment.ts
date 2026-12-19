import { derivePaidFields } from "@/features/invoices/types/invoice";

import type { InvoiceStatus, Payment } from "@/features/invoices/types/invoice";

const toCents = (amount: number): number => Math.round(amount * 100);

/** Why a typed payment amount cannot be recorded, or null when it can */
export const paymentAmountProblem = (amount: string): string | null => {
  const trimmed = amount.trim();
  if (!trimmed) return "Enter the amount received";

  const value = Number(trimmed);
  if (!Number.isFinite(value)) return "Enter a number";
  if (toCents(value) <= 0) return "Enter an amount above zero";

  return null;
};

/**
 * How much of a payment goes past the balance due, in dollars (0 when it does
 * not). The API turns that excess into workspace credit
 */
export const paymentExcess = (amount: string, balance: number): number => {
  const excessCents = toCents(Number(amount) || 0) - toCents(balance);

  return excessCents > 0 ? excessCents / 100 : 0;
};

/**
 * The invoice's status and paidAt once its payments change, or null when they
 * stay as saved, so a payment that leaves the status alone writes nothing more.
 * A paid invoice that is owed money again reopens as overdue once its due date
 * has passed, otherwise as sent
 */
export const paidFieldsPatch = ({
  total,
  status,
  paidAt,
  dueDate,
  payments,
  appliedCredit,
  today,
}: {
  total: string;
  status: InvoiceStatus;
  paidAt: string | null;
  dueDate: string | null;
  payments: Pick<Payment, "amount" | "paidAt">[];
  appliedCredit: number;
  /** Today's local date ("YYYY-MM-DD") */
  today: string;
}): { status: InvoiceStatus; paidAt: string | null } | null => {
  const derived = derivePaidFields(total, status, payments, appliedCredit);
  const pastDue = !!dueDate && dueDate.slice(0, 10) < today;
  const next =
    status === "paid" && derived.status !== "paid" && pastDue
      ? { ...derived, status: "overdue" as const }
      : derived;
  const sameDay =
    (next.paidAt ?? "").slice(0, 10) === (paidAt ?? "").slice(0, 10);

  return next.status === status && sameDay ? null : next;
};
