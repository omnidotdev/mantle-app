import { Checkbox } from "@omnidotdev/thornberry/checkbox";
import { Input } from "@omnidotdev/thornberry/input";
import { Label } from "@omnidotdev/thornberry/label";
import { Link } from "@tanstack/react-router";
import { FileWarningIcon } from "lucide-react";
import { useState } from "react";

import ConfirmDialog from "@/components/ui/confirm-dialog";
import { formatCurrency } from "@/features/invoices/types/invoice";
import {
  paidCommissionCount,
  payoutAmountProblem,
  payoutDialogCopy,
  paysAllOwed,
} from "@/features/partners/payouts";
import { todayKey } from "@/lib/util/dateKey";

import type { ReactNode } from "react";
import type { OwedRow } from "@/features/partners/payouts";

export interface PaymentInput {
  paidOn: string;
  method: string;
  reference: string;
  /** Empty pays everything owed */
  amount: string;
}

interface RecordPaymentDialogProps {
  row: OwedRow | null;
  onOpenChange: (open: boolean) => void;
  workspaceSlug: string;
  currency: string;
  minimumPayout: string;
  /** The partner's approved commissions, oldest first */
  approved: string[];
  /** Earlier payments not matched to a paid commission */
  unmatched: string;
  onRecord: (row: OwedRow, input: PaymentInput) => Promise<void>;
}

const Field = ({
  id,
  label,
  hint,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  children: ReactNode;
}) => (
  <div className="space-y-1">
    <Label htmlFor={id}>{label}</Label>
    {children}
    {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
  </div>
);

/**
 * Record a payment made to a partner outside Mantle. The confirm stays off
 * until their tax form is received and their disclosure is checked. Key it
 * by partner, so each opening starts from a clean form
 */
const RecordPaymentDialog = ({
  row,
  onOpenChange,
  workspaceSlug,
  currency,
  minimumPayout,
  approved,
  unmatched,
  onRecord,
}: RecordPaymentDialogProps) => {
  const [draft, setDraft] = useState<PaymentInput>({
    paidOn: todayKey(),
    method: row?.payoutMethod ?? "",
    reference: "",
    amount: "",
  });
  const [disclosed, setDisclosed] = useState(false);
  const [busy, setBusy] = useState(false);

  const owed = row?.owed ?? "0.00";
  const amount = draft.amount.trim() || owed;
  const amountProblem = payoutAmountProblem(draft.amount, owed, currency, {
    approved,
    unmatched,
  });
  const finalPayment = !!row?.finalPayment;
  // A final payment pays the whole balance even below the minimum
  const belowMinimum =
    !draft.amount.trim() && !paysAllOwed({ owed, minimumPayout, finalPayment });
  const taxReady = row?.taxFormStatus === "received";
  const agreementReady = !!row?.agreementSigned;
  // What to record on the partner's page before paying, if anything
  const blocker = !agreementReady
    ? "Record when they signed the partner agreement first"
    : !taxReady
      ? "Record their W-9 first"
      : null;
  const { title, description } = payoutDialogCopy({
    partnerName: row?.name ?? "this partner",
    amount,
    currency,
    commissionCount: paidCommissionCount({ approved, amount, unmatched }),
  });

  const set = <K extends keyof PaymentInput>(key: K, value: string) =>
    setDraft((d) => ({ ...d, [key]: value }));

  return (
    <ConfirmDialog
      open={!!row}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      confirmLabel={finalPayment ? "Record final payment" : "Record payment"}
      variant="default"
      className="max-w-md"
      closeOnConfirm={false}
      loading={busy}
      loadingLabel="Recording"
      confirmDisabled={
        !!blocker ||
        !disclosed ||
        !!amountProblem ||
        belowMinimum ||
        !draft.paidOn
      }
      onConfirm={async () => {
        if (!row) return;
        setBusy(true);
        try {
          await onRecord(row, draft);
        } finally {
          setBusy(false);
        }
      }}
    >
      {row && blocker ? (
        <div className="flex gap-3 rounded-xl border border-warning/30 bg-warning/10 p-3 text-sm">
          <FileWarningIcon className="mt-0.5 size-4 shrink-0 text-warning" />
          <div className="space-y-1">
            <p className="font-medium">{blocker}</p>
            <Link
              to="/@{$workspaceSlug}/partners/$partnerId"
              params={{ workspaceSlug, partnerId: row.partnerId }}
              className="text-sm font-medium text-primary-600 underline-offset-2 hover:underline dark:text-primary-300"
            >
              Open {row.name}'s page
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Field id="payout-date" label="Paid on">
              <Input
                id="payout-date"
                type="date"
                value={draft.paidOn}
                onChange={(e) => set("paidOn", e.target.value)}
                required
              />
            </Field>
            <Field
              id="payout-amount"
              label={`Amount (${currency})`}
              hint={`Leave empty to pay all ${formatCurrency(owed, currency)} owed`}
            >
              <Input
                id="payout-amount"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                placeholder={owed}
                value={draft.amount}
                onChange={(e) => set("amount", e.target.value)}
                aria-invalid={!!amountProblem || undefined}
              />
            </Field>
            <Field id="payout-method" label="Method">
              <Input
                id="payout-method"
                value={draft.method}
                onChange={(e) => set("method", e.target.value)}
                placeholder="PayPal"
                autoComplete="off"
              />
            </Field>
            <Field id="payout-reference" label="Reference">
              <Input
                id="payout-reference"
                value={draft.reference}
                onChange={(e) => set("reference", e.target.value)}
                placeholder="Transaction id"
                autoComplete="off"
              />
            </Field>
          </div>
          {finalPayment && (
            <p className="text-xs text-muted-foreground">
              Final payment: {row?.name ?? "This partner"} has ended and nothing
              of theirs is on hold or in review, so what they are owed is paid
              even below the {formatCurrency(minimumPayout, currency)} minimum.
            </p>
          )}
          {amountProblem && (
            <p className="text-xs text-destructive">{amountProblem}</p>
          )}
          {belowMinimum && (
            <p className="text-xs text-muted-foreground">
              {formatCurrency(owed, currency)} is below the{" "}
              {formatCurrency(minimumPayout, currency)} minimum, so it carries
              over. Enter an amount to pay it anyway.
            </p>
          )}
          <Checkbox
            checked={disclosed}
            onCheckedChange={(details) =>
              setDisclosed(details.checked === true)
            }
            label="Their recent posts that share the code say they earn from it"
          />
        </div>
      )}
    </ConfirmDialog>
  );
};

export default RecordPaymentDialog;
