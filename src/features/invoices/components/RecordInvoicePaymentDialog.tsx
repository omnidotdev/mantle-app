import { Input } from "@omnidotdev/thornberry/input";
import { Label } from "@omnidotdev/thornberry/label";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

import ConfirmDialog from "@/components/ui/confirm-dialog";
import {
  paidFieldsPatch,
  paymentAmountProblem,
  paymentExcess,
} from "@/features/invoices/lib/recordPayment";
import { formatCurrency } from "@/features/invoices/types/invoice";
import {
  useAllInvoicesQuery,
  useCreatePaymentMutation,
  useUpdateInvoiceMutation,
  useWorkspaceCreditsQuery,
} from "@/generated/graphql";
import { todayKey } from "@/lib/util/dateKey";

import type { Invoice } from "@/features/invoices/types/invoice";

/** Suggestions for the method field; any other text is fine too */
const COMMON_METHODS = ["Bank transfer", "Check", "Card", "Cash", "PayPal"];

interface RecordInvoicePaymentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  invoice: Invoice;
  organizationId: string;
  /** What is still owed, after payments and applied workspace credit */
  balance: number;
  /** Workspace credit already applied to this invoice */
  appliedCredit: number;
}

/**
 * Record a payment received for an invoice without leaving its page. The
 * amount starts at the balance due, so a payment in full is one click, and the
 * invoice turns paid as soon as its payments cover the total
 */
const RecordInvoicePaymentDialog = ({
  open,
  onOpenChange,
  invoice,
  organizationId,
  balance,
  appliedCredit,
}: RecordInvoicePaymentDialogProps) => {
  const queryClient = useQueryClient();
  const createPayment = useCreatePaymentMutation();
  const updateInvoice = useUpdateInvoiceMutation();

  const [amount, setAmount] = useState(balance.toFixed(2));
  const [paidOn, setPaidOn] = useState(todayKey());
  const [method, setMethod] = useState("");
  const [reference, setReference] = useState("");
  const [busy, setBusy] = useState(false);
  const [touched, setTouched] = useState(false);

  const currency = invoice.currency || "USD";
  const amountProblem = paymentAmountProblem(amount);
  const excess = amountProblem ? 0 : paymentExcess(amount, balance);
  const remaining = Math.round((balance - Number(amount)) * 100) / 100;
  const paysInFull = !amountProblem && remaining <= 0;

  const handleRecord = async () => {
    if (busy || amountProblem || !paidOn) return;
    const recorded = Number(amount).toFixed(2);

    setBusy(true);
    try {
      await createPayment.mutateAsync({
        input: {
          payment: {
            invoiceId: invoice.id,
            amount: recorded,
            paidAt: new Date(paidOn),
            method: method.trim() || null,
            reference: reference.trim() || null,
          },
        },
      });

      const patch = paidFieldsPatch({
        total: invoice.total,
        status: invoice.status,
        paidAt: invoice.paidAt,
        dueDate: invoice.dueDate,
        today: todayKey(),
        payments: [
          ...(invoice.payments ?? []),
          { amount: recorded, paidAt: paidOn },
        ],
        appliedCredit,
      });

      // The payment is saved either way, so a failed status update is only
      // a warning: the next save of the invoice settles it again
      let statusSaved = true;
      if (patch) {
        try {
          await updateInvoice.mutateAsync({
            input: {
              rowId: invoice.id,
              patch: {
                status: patch.status,
                paidAt: patch.paidAt ? new Date(patch.paidAt) : null,
              },
            },
          });
        } catch {
          statusSaved = false;
        }
      }

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: useAllInvoicesQuery.getKey({ organizationId }),
        }),
        // An overpayment becomes workspace credit
        excess > 0 &&
          queryClient.invalidateQueries({
            queryKey: useWorkspaceCreditsQuery.getKey({ organizationId }),
          }),
      ]);

      if (!statusSaved) {
        toast.warning(
          "Payment recorded, but the invoice status did not update. Refresh to try again.",
        );
      } else if (excess > 0) {
        toast.success(
          `Payment recorded. ${formatCurrency(excess.toFixed(2), currency)} added to workspace credit.`,
        );
      } else if (patch?.status === "paid") {
        toast.success("Payment recorded. Invoice paid in full.");
      } else {
        toast.success("Payment recorded");
      }
      onOpenChange(false);
    } catch {
      toast.error("Could not record the payment. Try again.");
    } finally {
      setBusy(false);
    }
  };

  const amountHint =
    touched && amountProblem
      ? amountProblem
      : excess > 0
        ? `${formatCurrency(excess.toFixed(2), currency)} over the balance becomes workspace credit`
        : paysInFull
          ? "Pays the invoice in full"
          : amountProblem
            ? null
            : `Leaves ${formatCurrency(remaining.toFixed(2), currency)} due`;

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      variant="default"
      title={`Record a payment for ${invoice.invoiceNumber}`}
      description={`${formatCurrency(balance.toFixed(2), currency)} is due on this invoice.`}
      confirmLabel="Record payment"
      loadingLabel="Recording..."
      className="max-w-md"
      closeOnConfirm={false}
      loading={busy}
      confirmDisabled={!!amountProblem || !paidOn}
      onConfirm={handleRecord}
    >
      <form
        className="grid grid-cols-1 gap-3 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          handleRecord();
        }}
      >
        <div className="space-y-1.5">
          <Label htmlFor="record-payment-amount">Amount ({currency})</Label>
          <Input
            id="record-payment-amount"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            onBlur={() => setTouched(true)}
            onFocus={(e) => e.target.select()}
            aria-invalid={(touched && !!amountProblem) || undefined}
            aria-describedby="record-payment-amount-hint"
            className="tabular"
            autoFocus
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="record-payment-date">Received on</Label>
          <Input
            id="record-payment-date"
            type="date"
            value={paidOn}
            onChange={(e) => setPaidOn(e.target.value)}
            required
          />
        </div>
        {amountHint && (
          <p
            id="record-payment-amount-hint"
            className={
              touched && amountProblem
                ? "text-xs text-destructive sm:col-span-2"
                : "text-xs text-muted-foreground sm:col-span-2"
            }
          >
            {amountHint}
          </p>
        )}
        <div className="space-y-1.5">
          <Label htmlFor="record-payment-method">Method</Label>
          <Input
            id="record-payment-method"
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            list="record-payment-methods"
            placeholder="Bank transfer"
            autoComplete="off"
          />
          <datalist id="record-payment-methods">
            {COMMON_METHODS.map((option) => (
              <option key={option} value={option} />
            ))}
          </datalist>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="record-payment-reference">Reference</Label>
          <Input
            id="record-payment-reference"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="Check or transfer ID"
            autoComplete="off"
          />
        </div>
        {/* Enter in any field records the payment */}
        <button type="submit" hidden aria-hidden tabIndex={-1} />
      </form>
    </ConfirmDialog>
  );
};

export default RecordInvoicePaymentDialog;
