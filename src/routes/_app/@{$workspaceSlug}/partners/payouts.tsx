import { useQueryClient } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheckIcon,
  BanknoteIcon,
  DownloadIcon,
  HandshakeIcon,
  SendIcon,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import BackLink from "@/components/core/BackLink";
import EmptyState from "@/components/core/EmptyState";
import LoadingState from "@/components/core/LoadingState";
import PageContainer from "@/components/core/PageContainer";
import PageHeader from "@/components/core/PageHeader";
import SectionCard from "@/components/core/SectionCard";
import StatusBadge from "@/components/core/StatusBadge";
import { Button, buttonVariants } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import { pluralize } from "@/features/dashboard/lib/metrics";
import { formatCurrency, formatDate } from "@/features/invoices/types/invoice";
import { AdminOnly, BetaBadge } from "@/features/partners/components/Labels";
import RecordPaymentDialog from "@/features/partners/components/RecordPaymentDialog";
import { downloadText } from "@/features/partners/download";
import {
  TAX_FORM_LABELS,
  partnerDisplayName,
} from "@/features/partners/partner";
import {
  approvedCsv,
  approvedExportRows,
  balanceAdjustments,
  dueSummary,
  oldestFirst,
  owedRows,
  statementUnsent,
  unmatchedFunds,
  utcToday,
} from "@/features/partners/payouts";
import {
  partnerNodes,
  refreshPartnerLedger,
  useAllPartners,
  useAllStatusCommissions,
  useAllWorkspacePayouts,
  useCanManagePartners,
  usePartnerProgram,
} from "@/features/partners/queries";
import {
  useApprovePartnerCommissionsMutation,
  usePartnerStatementsQuery,
  useRecordPartnerPayoutMutation,
  useResendPartnerStatementMutation,
  useVoidPartnerPayoutMutation,
} from "@/generated/graphql";
import { partnerErrorMessage } from "@/lib/graphql/errors";
import { todayKey } from "@/lib/util/dateKey";

import type { PaymentInput } from "@/features/partners/components/RecordPaymentDialog";
import type { OwedRow } from "@/features/partners/payouts";
import type { StatusCommissionsQuery } from "@/generated/graphql";

type CommissionNode = NonNullable<
  NonNullable<StatusCommissionsQuery["commissions"]>["nodes"][number]
>;

interface PayoutView {
  rowId: string;
  partnerId: string;
  partnerName: string;
  amount: string;
  currency: string;
  paidOn: string;
  method: string | null;
  reference: string | null;
  origin: string;
  statementSentAt: string | null;
  voidedAt: string | null;
}

const commissionNodes = (data: StatusCommissionsQuery | undefined) =>
  (data?.commissions?.nodes ?? []).flatMap((node): CommissionNode[] =>
    node ? [node] : [],
  );

const PayoutsPage = () => {
  const { organizationId } = Route.useRouteContext();
  const { workspaceSlug } = Route.useParams();
  const queryClient = useQueryClient();
  const canManage = useCanManagePartners();
  const orgId = organizationId ?? "";
  const enabled = !!organizationId;

  const {
    program,
    defaultRule,
    isLoading: programLoading,
  } = usePartnerProgram(organizationId ?? undefined);
  const { data: partnersData } = useAllPartners(
    { organizationId: orgId },
    { enabled },
  );
  const { data: statementsData, isLoading: statementsLoading } =
    usePartnerStatementsQuery(
      { organizationId: orgId, programId: program?.rowId ?? "" },
      { enabled: enabled && !!program },
    );
  const { data: pendingData } = useAllStatusCommissions(
    { organizationId: orgId, status: "pending" },
    { enabled },
  );
  const { data: approvedData } = useAllStatusCommissions(
    { organizationId: orgId, status: "approved" },
    { enabled },
  );
  const { data: paidData } = useAllStatusCommissions(
    { organizationId: orgId, status: "paid" },
    { enabled },
  );
  const { data: payoutsData } = useAllWorkspacePayouts(
    { organizationId: orgId },
    { enabled },
  );

  const approve = useApprovePartnerCommissionsMutation();
  const record = useRecordPartnerPayoutMutation();
  const voidPayout = useVoidPartnerPayoutMutation();
  const resendStatement = useResendPartnerStatementMutation();

  const [approveOpen, setApproveOpen] = useState(false);
  const [paying, setPaying] = useState<OwedRow | null>(null);
  const [voiding, setVoiding] = useState<PayoutView | null>(null);
  const [busy, setBusy] = useState(false);
  const [sendingStatement, setSendingStatement] = useState<string | null>(null);

  const partners = useMemo(() => partnerNodes(partnersData), [partnersData]);
  const names = useMemo(
    () => new Map(partners.map((p) => [p.rowId, partnerDisplayName(p)])),
    [partners],
  );
  const statements = statementsData?.partnerStatements ?? [];
  const owed = useMemo(
    () => owedRows(statementsData?.partnerStatements ?? [], partners),
    [statementsData, partners],
  );
  const approved = useMemo(
    () => oldestFirst(commissionNodes(approvedData)),
    [approvedData],
  );
  const payouts = useMemo<PayoutView[]>(
    () =>
      (payoutsData?.payouts?.nodes ?? [])
        .flatMap((node) =>
          node
            ? [
                {
                  ...node,
                  partnerName: names.get(node.partnerId) ?? "Partner",
                },
              ]
            : [],
        )
        .sort(
          (a, b) =>
            b.paidOn.localeCompare(a.paidOn) ||
            Number(!!a.voidedAt) - Number(!!b.voidedAt),
        ),
    [payoutsData, names],
  );

  const dueCount = statements.reduce((sum, s) => sum + s.dueCount, 0);
  const due = dueSummary(commissionNodes(pendingData), utcToday());
  const pendingCount = statements.reduce((sum, s) => sum + s.pendingCount, 0);

  if (programLoading || (program && statementsLoading)) {
    return (
      <PageContainer>
        <LoadingState label="Loading payouts" />
      </PageContainer>
    );
  }

  const back = (
    <BackLink to="/@{$workspaceSlug}/partners" params={{ workspaceSlug }}>
      Partners
    </BackLink>
  );

  if (!program || !organizationId) {
    return (
      <PageContainer width="narrow">
        <PageHeader back={back} title="Payouts" badge={<BetaBadge />} />
        <EmptyState
          icon={HandshakeIcon}
          title="Set up your partner program first"
          description="Payouts pay partners what their sales earned."
          action={
            <Link
              to="/@{$workspaceSlug}/partners/program"
              params={{ workspaceSlug }}
              className={buttonVariants({ variant: "solid" })}
            >
              Set up the program
            </Link>
          }
        />
      </PageContainer>
    );
  }

  const currency = program.currency;
  const money = (value: string) => formatCurrency(value, currency);
  const adjusted = statements.flatMap((s) => {
    const lines = balanceAdjustments(s, currency);

    return lines.length
      ? [
          {
            partnerId: s.partnerId,
            name: names.get(s.partnerId) ?? s.partnerName,
            lines,
          },
        ]
      : [];
  });

  const partnerApproved = (partnerId: string) =>
    approved.filter((c) => c.partnerId === partnerId).map((c) => c.amount);

  const partnerUnmatched = (partnerId: string) =>
    unmatchedFunds(
      payouts
        .filter((p) => p.partnerId === partnerId && !p.voidedAt)
        .map((p) => p.amount),
      commissionNodes(paidData)
        .filter((c) => c.partnerId === partnerId)
        .map((c) => c.amount),
    );

  const handleApprove = async () => {
    setBusy(true);
    try {
      const result = await approve.mutateAsync({
        input: { organizationId, programId: program.rowId },
      });
      const done = result.approvePartnerCommissions;
      toast.success(
        done?.approvedCount
          ? `Approved ${pluralize(done.approvedCount, "commission")} (${money(done.approvedAmount)})`
          : "Nothing new to approve",
      );
      setApproveOpen(false);
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not approve commissions. Try again."),
      );
    } finally {
      await refreshPartnerLedger(queryClient);
      setBusy(false);
    }
  };

  const handleRecord = async (row: OwedRow, input: PaymentInput) => {
    try {
      const amount = input.amount.trim();
      await record.mutateAsync({
        input: {
          partnerId: row.partnerId,
          paidOn: new Date(`${input.paidOn}T00:00:00.000Z`),
          method: input.method.trim() || null,
          reference: input.reference.trim() || null,
          ...(amount ? { amount } : {}),
          disclosureChecked: true,
        },
      });
      toast.success(`Payment to ${row.name} recorded`);
      setPaying(null);
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not record the payment. Try again."),
      );
    } finally {
      await refreshPartnerLedger(queryClient);
    }
  };

  const handleVoid = async () => {
    if (!voiding) return;
    setBusy(true);
    try {
      await voidPayout.mutateAsync({ input: { payoutId: voiding.rowId } });
      toast.success("Payment voided");
      setVoiding(null);
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not void the payment. Try again."),
      );
    } finally {
      await refreshPartnerLedger(queryClient);
      setBusy(false);
    }
  };

  const handleSendStatement = async (payout: PayoutView) => {
    setSendingStatement(payout.rowId);
    try {
      await resendStatement.mutateAsync({ input: { payoutId: payout.rowId } });
      toast.success(`Statement sent to ${payout.partnerName}`);
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not send the statement. Try again."),
      );
    } finally {
      await refreshPartnerLedger(queryClient);
      setSendingStatement(null);
    }
  };

  const handleExport = () => {
    const rows = approvedExportRows(approved, names);
    downloadText(
      approvedCsv(rows),
      `approved-commissions-${todayKey()}.csv`,
      "text/csv;charset=utf-8",
    );
  };

  return (
    <PageContainer>
      <PageHeader
        back={back}
        title="Payouts"
        badge={<BetaBadge />}
        description="Commissions approve themselves once their hold ends. Record what you pay."
        actions={
          <Button
            variant="outline"
            onClick={handleExport}
            disabled={approved.length === 0}
          >
            <DownloadIcon />
            Export approved
          </Button>
        }
      />

      <div className="space-y-6">
        <SectionCard
          title="Approvals"
          badge={canManage && dueCount > 0 ? <AdminOnly /> : undefined}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1 text-sm">
              <p>
                Commissions approve themselves once a day after the{" "}
                {pluralize(program.holdDays, "day")} hold.
              </p>
              <p className="text-muted-foreground">
                {dueCount ? (
                  <>
                    <span className="tabular">
                      {pluralize(dueCount, "commission")}
                    </span>{" "}
                    (<span className="tabular">{money(due.amount)}</span>){" "}
                    {dueCount === 1 ? "is" : "are"} past the hold and{" "}
                    {dueCount === 1 ? "approves" : "approve"} with the next
                    daily run.
                  </>
                ) : pendingCount ? (
                  `${pluralize(pendingCount, "commission")} still on hold.`
                ) : (
                  "Nothing is on hold."
                )}
              </p>
            </div>
            {canManage && dueCount > 0 && (
              <div className="flex items-center gap-2">
                <Button variant="outline" onClick={() => setApproveOpen(true)}>
                  <BadgeCheckIcon />
                  Approve now
                </Button>
              </div>
            )}
          </div>
        </SectionCard>

        <SectionCard title="Owed">
          {owed.length === 0 ? (
            <EmptyState
              title="Nobody is owed anything"
              description="Partners show here once their commissions are approved."
            />
          ) : (
            <ul className="divide-y divide-border">
              {owed.map((row) => (
                <li
                  key={row.partnerId}
                  className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        to="/@{$workspaceSlug}/partners/$partnerId"
                        params={{ workspaceSlug, partnerId: row.partnerId }}
                        className="font-medium underline-offset-2 hover:underline"
                      >
                        {row.name}
                      </Link>
                      {row.finalPayment ? (
                        <StatusBadge
                          status="final-payment"
                          label="Final payment"
                          tone="success"
                        />
                      ) : (
                        row.payNow && (
                          <StatusBadge
                            status="pay-now"
                            label="Pay now"
                            tone="success"
                          />
                        )
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {!row.agreementSigned && (
                        <span className="text-warning">
                          Agreement not signed ·{" "}
                        </span>
                      )}
                      Tax form:{" "}
                      {TAX_FORM_LABELS[row.taxFormStatus] ?? "Not received"}
                      {row.payoutMethod && <> · {row.payoutMethod}</>}
                    </p>
                  </div>
                  <span className="tabular font-semibold">
                    {money(row.owed)}
                  </span>
                  {canManage ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPaying(row)}
                    >
                      <BanknoteIcon />
                      Record payment
                    </Button>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
          {owed.length > 0 && (
            <p className="mt-3 text-xs text-muted-foreground">
              Pay now means the balance reached the{" "}
              {money(program.minimumPayout)} minimum. A final payment, for a
              partner who has ended with nothing left on hold or in review, is
              paid even below it.
              {!canManage && " Only owners and admins can record payments."}
            </p>
          )}
        </SectionCard>

        {adjusted.length > 0 && (
          <SectionCard title="Clawbacks and write-offs">
            <ul className="divide-y divide-border">
              {adjusted.map((row) => (
                <li
                  key={row.partnerId}
                  className="space-y-0.5 py-3 first:pt-0 last:pb-0"
                >
                  <Link
                    to="/@{$workspaceSlug}/partners/$partnerId"
                    params={{ workspaceSlug, partnerId: row.partnerId }}
                    className="font-medium underline-offset-2 hover:underline"
                  >
                    {row.name}
                  </Link>
                  {row.lines.map((line) => (
                    <p key={line} className="text-xs text-muted-foreground">
                      {line}
                    </p>
                  ))}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">
              A paid sale refunded later comes off the partner's next payment.
              Nobody is asked to pay it back; a partner who leaves has it
              written off.
            </p>
          </SectionCard>
        )}

        <SectionCard title="Payment history">
          {payouts.length === 0 ? (
            <EmptyState
              title="No payments yet"
              description="Payments you record show here."
            />
          ) : (
            <ul className="divide-y divide-border">
              {payouts.map((payout) => (
                <li
                  key={payout.rowId}
                  className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <p className="font-medium">{payout.partnerName}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(payout.paidOn)}
                      {payout.method && <> · {payout.method}</>}
                      {payout.reference && (
                        <>
                          {" · "}
                          <span className="font-mono">{payout.reference}</span>
                        </>
                      )}
                      {statementUnsent(payout) && (
                        <span className="text-warning">
                          {" · "}Statement not sent
                        </span>
                      )}
                    </p>
                  </div>
                  {canManage && statementUnsent(payout) && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleSendStatement(payout)}
                      disabled={sendingStatement === payout.rowId}
                    >
                      <SendIcon />
                      {sendingStatement === payout.rowId
                        ? "Sending"
                        : "Send statement"}
                    </Button>
                  )}
                  <span
                    className={
                      payout.voidedAt
                        ? "tabular text-muted-foreground line-through"
                        : "tabular font-semibold"
                    }
                  >
                    {formatCurrency(payout.amount, payout.currency)}
                  </span>
                  {payout.voidedAt ? (
                    <StatusBadge status="void" label="Voided" />
                  ) : canManage ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setVoiding(payout)}
                    >
                      Void
                    </Button>
                  ) : (
                    <StatusBadge status="paid" label="Paid" />
                  )}
                </li>
              ))}
            </ul>
          )}
        </SectionCard>
      </div>

      <ConfirmDialog
        open={approveOpen}
        onOpenChange={setApproveOpen}
        title={`Approve ${pluralize(dueCount, "commission")} now?`}
        description={`${money(due.amount)} in commissions past the ${pluralize(program.holdDays, "day")} hold.${
          defaultRule?.levels
            ? " Amounts can rise as partners reach a new level."
            : ""
        } Approved commissions never change. Without this, they approve with the next daily run.`}
        confirmLabel="Approve"
        variant="default"
        closeOnConfirm={false}
        loading={busy}
        loadingLabel="Approving"
        onConfirm={handleApprove}
      />

      <RecordPaymentDialog
        key={paying?.partnerId ?? "none"}
        row={paying}
        onOpenChange={(open) => {
          if (!open) setPaying(null);
        }}
        workspaceSlug={workspaceSlug}
        currency={currency}
        minimumPayout={program.minimumPayout}
        approved={paying ? partnerApproved(paying.partnerId) : []}
        unmatched={paying ? partnerUnmatched(paying.partnerId) : "0.00"}
        onRecord={handleRecord}
      />

      <ConfirmDialog
        open={!!voiding}
        onOpenChange={(open) => {
          if (!open) setVoiding(null);
        }}
        title={`Void the ${voiding ? formatCurrency(voiding.amount, voiding.currency) : ""} payment to ${voiding?.partnerName ?? "this partner"}?`}
        description="Its commissions go back to approved, and the amount is owed again. This cannot be undone."
        confirmLabel="Void payment"
        closeOnConfirm={false}
        loading={busy}
        loadingLabel="Voiding"
        onConfirm={handleVoid}
      />
    </PageContainer>
  );
};

export const Route = createFileRoute(
  "/_app/@{$workspaceSlug}/partners/payouts",
)({
  staticData: { title: "Payouts" },
  component: PayoutsPage,
});
