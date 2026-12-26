import { Input } from "@omnidotdev/thornberry/input";
import { Label } from "@omnidotdev/thornberry/label";
import { Link } from "@tanstack/react-router";
import { useState } from "react";

import EmptyState from "@/components/core/EmptyState";
import SectionCard from "@/components/core/SectionCard";
import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import { formatCurrency, formatDate } from "@/features/invoices/types/invoice";
import { AdminOnly } from "@/features/partners/components/Labels";
import { REVIEW_REASON_LABELS } from "@/features/partners/partner";
import {
  PARTIAL_REFUND_BASE_HINT,
  baseToSend,
  initialBase,
  partialRefundCeilingCents,
  reviewBaseProblem,
} from "@/features/partners/reviewBase";

export interface ReviewRow {
  rowId: string;
  partnerId: string;
  partnerName: string;
  externalOrderId: string;
  occurredOn: string;
  baseAmount: string;
  currency: string;
  reviewReason: string | null;
  /** The conversion's facts; a refund on record makes the base required */
  facts?: unknown;
}

interface ReviewListProps {
  rows: ReviewRow[];
  workspaceSlug: string;
  /** The program's currency; an order in another one needs a base in it */
  currency: string;
  canManage: boolean;
  onCount: (row: ReviewRow, baseAmount: string | null) => Promise<void>;
  onExclude: (row: ReviewRow) => Promise<void>;
}

/** Held for an open chargeback: Mantle counts it again once the dispute is won */
const DISPUTED = "disputed";

/**
 * Orders held for review (refunds, edits, a partner's own order, another
 * currency, a chargeback, unknown code coverage). An owner or admin counts
 * each, optionally with a corrected base, or excludes it, which reverses its
 * commission. A sale held after a partial refund needs the base left after
 * it. A sale with an open chargeback cannot be counted until the dispute
 * closes
 */
const ReviewList = ({
  rows,
  workspaceSlug,
  currency,
  canManage,
  onCount,
  onExclude,
}: ReviewListProps) => {
  const [counting, setCounting] = useState<ReviewRow | null>(null);
  const [base, setBase] = useState("");
  const [excluding, setExcluding] = useState<ReviewRow | null>(null);
  const [busy, setBusy] = useState(false);

  const otherCurrency = !!counting && counting.currency !== currency;
  const refundCeiling = counting ? partialRefundCeilingCents(counting) : null;
  const baseProblem = counting
    ? reviewBaseProblem(counting, base, currency)
    : null;

  const openCount = (row: ReviewRow) => {
    setBase(initialBase(row, currency));
    setCounting(row);
  };

  const settle = async (action: () => Promise<void>) => {
    setBusy(true);
    try {
      await action();
    } finally {
      setBusy(false);
      setCounting(null);
      setExcluding(null);
    }
  };

  return (
    <SectionCard
      title={`To review (${rows.length})`}
      badge={!canManage && rows.length > 0 ? <AdminOnly /> : undefined}
    >
      {rows.length === 0 ? (
        <EmptyState
          title="Nothing to review"
          description="Orders held back (refunds, edits, a partner's own order, another currency, chargebacks) show here."
        />
      ) : (
        <ul className="divide-y divide-border">
          {rows.map((row) => (
            <li
              key={row.rowId}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3 first:pt-0 last:pb-0"
            >
              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="text-sm font-medium">
                  Order <span className="font-mono">{row.externalOrderId}</span>
                  {" · "}
                  <Link
                    to="/@{$workspaceSlug}/partners/$partnerId"
                    params={{ workspaceSlug, partnerId: row.partnerId }}
                    className="underline-offset-2 hover:underline"
                  >
                    {row.partnerName}
                  </Link>
                </p>
                <p className="text-xs text-muted-foreground">
                  {formatDate(row.occurredOn)} ·{" "}
                  {formatCurrency(row.baseAmount, row.currency)} ·{" "}
                  {row.reviewReason
                    ? (REVIEW_REASON_LABELS[row.reviewReason] ??
                      row.reviewReason)
                    : "Held for review"}
                </p>
                {row.reviewReason === DISPUTED && (
                  <p className="text-xs text-muted-foreground">
                    It counts again on its own if the chargeback is won, and
                    earns nothing if it is lost.
                  </p>
                )}
              </div>
              {canManage && (
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={row.reviewReason === DISPUTED}
                    title={
                      row.reviewReason === DISPUTED
                        ? "It can be counted once the chargeback closes"
                        : undefined
                    }
                    onClick={() => openCount(row)}
                  >
                    Count
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setExcluding(row)}
                  >
                    Exclude
                  </Button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={!!counting}
        onOpenChange={(open) => {
          if (!open) setCounting(null);
        }}
        title={`Count order ${counting?.externalOrderId ?? ""} toward ${counting?.partnerName ?? "the partner"}'s sales?`}
        description="It earns a commission like any other sale, after the hold."
        confirmLabel="Count"
        variant="default"
        closeOnConfirm={false}
        loading={busy}
        loadingLabel="Saving"
        confirmDisabled={!!baseProblem}
        onConfirm={() => {
          const row = counting;
          if (!row || baseProblem) return;
          void settle(() => onCount(row, baseToSend(row, base)));
        }}
      >
        <div className="space-y-1.5">
          <Label htmlFor="review-base">Base ({currency})</Label>
          <Input
            id="review-base"
            type="number"
            inputMode="decimal"
            min={refundCeiling === null ? "0" : "0.01"}
            max={
              refundCeiling !== null && !otherCurrency
                ? (refundCeiling / 100).toFixed(2)
                : undefined
            }
            step="0.01"
            required={otherCurrency || refundCeiling !== null}
            value={base}
            onChange={(e) => setBase(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            {refundCeiling !== null
              ? `${PARTIAL_REFUND_BASE_HINT}${
                  otherCurrency
                    ? `, in ${currency}`
                    : `, up to ${formatCurrency((refundCeiling / 100).toFixed(2), currency)}`
                }. A commission already approved or paid is lowered to match, and the difference comes out of the next payout.`
              : otherCurrency
                ? `This order is in ${counting?.currency}. Enter its item total after the discount in ${currency}.`
                : counting?.reviewReason === "coverage_unknown"
                  ? "The whole item total after the discount. Lower it to the items the code covers."
                  : "The item total after the discount. Correct it for a partial refund."}
          </p>
          {baseProblem && base.trim() !== "" && (
            <p className="text-xs text-destructive">{baseProblem}</p>
          )}
        </div>
      </ConfirmDialog>

      <ConfirmDialog
        open={!!excluding}
        onOpenChange={(open) => {
          if (!open) setExcluding(null);
        }}
        title={`Exclude order ${excluding?.externalOrderId ?? ""} from ${excluding?.partnerName ?? "the partner"}'s sales?`}
        description="Its commission will be reversed."
        confirmLabel="Exclude"
        closeOnConfirm={false}
        loading={busy}
        loadingLabel="Excluding"
        onConfirm={() => {
          const row = excluding;
          if (row) void settle(() => onExclude(row));
        }}
      />
    </SectionCard>
  );
};

export default ReviewList;
