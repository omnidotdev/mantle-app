import { Input } from "@omnidotdev/thornberry/input";
import { Label } from "@omnidotdev/thornberry/label";
import { OptionsSelect } from "@omnidotdev/thornberry/select";
import { useQueryClient } from "@tanstack/react-query";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  CirclePauseIcon,
  FileSignatureIcon,
  FileWarningIcon,
  PencilIcon,
  RotateCcwIcon,
  SearchXIcon,
  Trash2Icon,
  UserMinusIcon,
} from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";

import BackLink from "@/components/core/BackLink";
import EmptyState from "@/components/core/EmptyState";
import LoadingState from "@/components/core/LoadingState";
import MobileActionBar from "@/components/core/MobileActionBar";
import PageContainer from "@/components/core/PageContainer";
import PageHeader from "@/components/core/PageHeader";
import StatCard from "@/components/core/StatCard";
import { Button, buttonVariants } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import { pluralize } from "@/features/dashboard/lib/metrics";
import { formatCurrency, formatDate } from "@/features/invoices/types/invoice";
import { fillAgreement, withCustomRate } from "@/features/partners/agreement";
import AgreementCard from "@/features/partners/components/AgreementCard";
import DispatchCard from "@/features/partners/components/DispatchCard";
import DispatchDialog from "@/features/partners/components/DispatchDialog";
import EtsyCodeCard from "@/features/partners/components/EtsyCodeCard";
import {
  BetaBadge,
  PartnerStatusBadge,
} from "@/features/partners/components/Labels";
import Notice from "@/features/partners/components/Notice";
import OnboardingCard from "@/features/partners/components/OnboardingCard";
import {
  ConversionsTable,
  PayoutsTable,
} from "@/features/partners/components/PartnerActivity";
import PartnerCodes from "@/features/partners/components/PartnerCodes";
import PartnerForm from "@/features/partners/components/PartnerForm";
import {
  dispatchBlocker,
  dispatchItems,
  dispatchResultMessage,
  dispatchState,
  welcomeLabel,
} from "@/features/partners/dispatch";
import { formatRate, nextLevel } from "@/features/partners/levels";
import {
  onboardingBlocker,
  onboardingConfirmText,
  onboardingState,
  partnerEmail,
} from "@/features/partners/onboarding";
import {
  TAX_FORM_LABELS,
  agreementFields,
  dateInput,
  partnerBlocks,
  partnerDisplayName,
  partnerDraftFromRecord,
  partnerFields,
  percentToRate,
  removalEndDate,
  todayKey,
  usedCodeIds,
  validatePartnerDraft,
} from "@/features/partners/partner";
import { balanceAdjustments } from "@/features/partners/payouts";
import {
  partnerNodes,
  refreshPartnerLedger,
  useAllPartnerConversions,
  useAllPartnerPayouts,
  useAllPartners,
  useCanManagePartners,
  usePartnerProgram,
} from "@/features/partners/queries";
import {
  PartnerCommissionReversalReason,
  useCommissionRulesQuery,
  useCreateCommissionRuleMutation,
  useCreateReferralCodeMutation,
  useDeleteCommissionRuleMutation,
  useDeletePartnerMutation,
  useDeleteReferralCodeMutation,
  useDispatchPartnerMutation,
  usePartnerQuery,
  usePartnerStatementsQuery,
  usePartnersQuery,
  useReversePartnerCommissionMutation,
  useSendPartnerOnboardingMutation,
  useUpdateCommissionRuleMutation,
  useUpdatePartnerMutation,
  useUpdateReferralCodeMutation,
  useWorkspaceProfileQuery,
} from "@/generated/graphql";
import { partnerErrorMessage } from "@/lib/graphql/errors";

import type { ConversionRow } from "@/features/partners/components/PartnerActivity";
import type { PartnerDraft } from "@/features/partners/partner";

const EDIT_FORM_ID = "edit-partner-form";

const PartnerPage = () => {
  const { organizationId } = Route.useRouteContext();
  const { workspaceSlug, partnerId } = Route.useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const canManage = useCanManagePartners();

  const { data, isLoading } = usePartnerQuery({ rowId: partnerId });
  const partner = data?.partner ?? null;

  const {
    program,
    defaultRule,
    partnerRules,
    isLoading: programLoading,
  } = usePartnerProgram(organizationId ?? undefined);
  const customRule = partnerRules.get(partnerId) ?? null;

  const { data: partnersData } = useAllPartners(
    { organizationId: organizationId ?? "" },
    { enabled: !!organizationId },
  );
  const { data: statementsData } = usePartnerStatementsQuery(
    { organizationId: organizationId ?? "", programId: program?.rowId ?? "" },
    { enabled: !!organizationId && !!program },
  );
  const { data: conversionsData } = useAllPartnerConversions({ partnerId });
  const { data: payoutsData } = useAllPartnerPayouts({ partnerId });

  const [editing, setEditing] = useState<PartnerDraft | null>(null);
  const [saving, setSaving] = useState(false);
  const [removeOpen, setRemoveOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [onboardingOpen, setOnboardingOpen] = useState(false);
  const [dispatchOpen, setDispatchOpen] = useState(false);
  const [reversing, setReversing] = useState<ConversionRow | null>(null);
  const [reversal, setReversal] = useState({
    reason: PartnerCommissionReversalReason.Fraud,
    note: "",
  });

  const updatePartner = useUpdatePartnerMutation();
  const deletePartner = useDeletePartnerMutation();
  const createCode = useCreateReferralCodeMutation();
  const updateCode = useUpdateReferralCodeMutation();
  const deleteCode = useDeleteReferralCodeMutation();
  const createRule = useCreateCommissionRuleMutation();
  const updateRule = useUpdateCommissionRuleMutation();
  const deleteRule = useDeleteCommissionRuleMutation();
  const reverseCommission = useReversePartnerCommissionMutation();
  const sendOnboarding = useSendPartnerOnboardingMutation();
  const dispatchPartner = useDispatchPartnerMutation();

  // The welcome comes from the program's partner sender, else the workspace email
  const { data: profileData } = useWorkspaceProfileQuery(
    { organizationId: organizationId ?? "" },
    { enabled: !!organizationId && canManage, staleTime: 60_000 },
  );

  // Owners and admins reverse a commission by hand, or review a held order
  const renderActions = useCallback(
    (row: ConversionRow) => {
      if (!canManage) return null;
      if (row.state === "review")
        return (
          <Link
            to="/@{$workspaceSlug}/partners/import"
            params={{ workspaceSlug }}
            hash="review"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            Review
          </Link>
        );
      if (
        row.commission &&
        ["pending", "approved", "paid"].includes(row.commission.status)
      )
        return (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setReversal({
                reason: PartnerCommissionReversalReason.Fraud,
                note: "",
              });
              setReversing(row);
            }}
          >
            Reverse
          </Button>
        );

      return null;
    },
    [canManage, workspaceSlug],
  );

  const statement = statementsData?.partnerStatements.find(
    (s) => s.partnerId === partnerId,
  );

  const takenCodes = useMemo(
    () =>
      new Set(
        partnerNodes(partnersData).flatMap((p) =>
          p.referralCodes.nodes.flatMap((c) => (c ? [c.code] : [])),
        ),
      ),
    [partnersData],
  );

  const conversions = useMemo<ConversionRow[]>(
    () =>
      (conversionsData?.conversions?.nodes ?? []).flatMap((node) => {
        if (!node) return [];
        const commission = node.commissions.nodes.find(Boolean) ?? null;
        return [
          {
            rowId: node.rowId,
            externalOrderId: node.externalOrderId,
            occurredOn: node.occurredOn,
            baseAmount: node.baseAmount,
            currency: node.currency,
            state: node.state,
            reviewReason: node.reviewReason ?? null,
            commission,
          },
        ];
      }),
    [conversionsData],
  );

  const payouts = useMemo(
    () =>
      (payoutsData?.payouts?.nodes ?? []).flatMap((node) =>
        node ? [node] : [],
      ),
    [payoutsData],
  );

  const refresh = () => {
    const variables = { organizationId: organizationId ?? "" };
    return Promise.all([
      queryClient.invalidateQueries({
        queryKey: usePartnerQuery.getKey({ rowId: partnerId }),
      }),
      queryClient.invalidateQueries({
        queryKey: usePartnersQuery.getKey(variables),
      }),
      queryClient.invalidateQueries({
        queryKey: useCommissionRulesQuery.getKey(variables),
      }),
      queryClient.invalidateQueries({ queryKey: ["PartnerStatements"] }),
      queryClient.invalidateQueries({ queryKey: ["PartnerCodeAlerts"] }),
    ]);
  };

  if (isLoading || programLoading) {
    return (
      <PageContainer>
        <LoadingState label="Loading partner" />
      </PageContainer>
    );
  }

  const back = (
    <BackLink to="/@{$workspaceSlug}/partners" params={{ workspaceSlug }}>
      Partners
    </BackLink>
  );

  if (!partner || !organizationId) {
    return (
      <PageContainer>
        <PageHeader back={back} title="Partner not found" />
        <EmptyState
          icon={SearchXIcon}
          title="This partner does not exist"
          description="They may have been deleted."
        />
      </PageContainer>
    );
  }

  const name = partnerDisplayName(partner);
  const removed = partner.status === "removed";
  const codes = partner.referralCodes.nodes.flatMap((c) => (c ? [c] : []));
  const activeCode = codes.find((c) => c.active) ?? codes[0] ?? null;
  const currency = program?.currency ?? "USD";
  const money = (value: string | number | undefined) =>
    formatCurrency(String(value ?? 0), currency);

  const levels = customRule ? null : (defaultRule?.levels ?? null);
  const next = nextLevel(levels, Number(partner.levelSales));
  const rate = statement?.currentRate ?? customRule?.rate ?? defaultRule?.rate;

  // A custom deal's rate goes into the agreement in place of the program's
  const programRule = defaultRule?.levels
    ? { levels: defaultRule.levels }
    : defaultRule?.rate
      ? { rate: Number(defaultRule.rate) }
      : null;
  const customTerms =
    program?.terms && customRule?.rate && programRule
      ? withCustomRate(program.terms, {
          programRule,
          customRate: Number(customRule.rate),
        })
      : null;
  const terms = customTerms?.terms ?? program?.terms;

  const agreement = terms
    ? fillAgreement(terms, {
        partnerName: name,
        code: activeCode?.code,
        startDate: partner.startedOn,
        paymentMethod: partner.payoutMethod,
        discountPercent: program.buyerDiscountPercent,
      })
    : null;

  const customDealUnstated = !!customRule && !customTerms?.replaced;
  const email = partnerEmail(partner);
  const onboarding = onboardingState(partner);
  const onboardingBlocked = onboardingBlocker({
    removed,
    email,
    hasAgreement: !!agreement,
  });

  const pendingCode =
    codes.find((c) => c.active && c.etsyCouponPending)?.code ?? null;
  const dispatch = dispatchState(partner, pendingCode);
  const dispatchBlocked = dispatchBlocker({ status: partner.status, email });
  const welcomeSender =
    program?.partnerSenderEmail?.trim() ||
    profileData?.organizationSettings?.nodes[0]?.email?.trim() ||
    null;

  const canDelete = conversions.length === 0 && payouts.length === 0;
  const blocks = partnerBlocks(partner);
  const usedCodes = usedCodeIds(
    codes,
    (conversionsData?.conversions?.nodes ?? []).flatMap((node) =>
      node ? [node] : [],
    ),
  );
  const adjustments = statement ? balanceAdjustments(statement, currency) : [];

  const handleSaveEdit = async () => {
    if (!editing || saving) return;

    const problem = validatePartnerDraft(editing, { mode: "edit" });
    if (problem) {
      toast.error(problem);
      return;
    }

    setSaving(true);
    try {
      await updatePartner.mutateAsync({
        input: {
          rowId: partner.rowId,
          patch: {
            ...partnerFields(editing),
            ...agreementFields(editing, canManage),
            endedOn: editing.endedOn ? dateInput(editing.endedOn) : null,
            ...(removed ? {} : { status: editing.status }),
          },
        },
      });

      if (canManage && program) {
        const customRate = percentToRate(editing.customRatePercent);
        if (customRate && customRule) {
          if (Number(customRate) !== Number(customRule.rate)) {
            await updateRule.mutateAsync({
              input: {
                rowId: customRule.rowId,
                patch: { rate: customRate, levels: null },
              },
            });
          }
        } else if (customRate) {
          await createRule.mutateAsync({
            input: {
              commissionRule: {
                organizationId,
                programId: program.rowId,
                partnerId: partner.rowId,
                kind: "percent",
                rate: customRate,
              },
            },
          });
        } else if (customRule) {
          await deleteRule.mutateAsync({ input: { rowId: customRule.rowId } });
        }
      }

      toast.success("Partner saved");
      setEditing(null);
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not save the partner. Try again."),
      );
    } finally {
      await refresh();
      setSaving(false);
    }
  };

  const handleRemove = async () => {
    setBusy(true);
    try {
      await updatePartner.mutateAsync({
        input: {
          rowId: partner.rowId,
          patch: {
            status: "removed",
            endedOn: dateInput(removalEndDate(partner.startedOn, todayKey())),
          },
        },
      });
      toast.success(`${name} removed`);
      setRemoveOpen(false);
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not remove the partner. Try again."),
      );
    } finally {
      await refresh();
      setBusy(false);
    }
  };

  const handleBringBack = async () => {
    setBusy(true);
    try {
      await updatePartner.mutateAsync({
        input: {
          rowId: partner.rowId,
          patch: { status: "approved", endedOn: null },
        },
      });
      toast.success(`${name} is a partner again`);
    } catch (err) {
      toast.error(
        partnerErrorMessage(
          err,
          "Could not bring the partner back. Try again.",
        ),
      );
    } finally {
      await refresh();
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    setBusy(true);
    try {
      await deletePartner.mutateAsync({ input: { rowId: partner.rowId } });
      await queryClient.invalidateQueries({
        queryKey: usePartnersQuery.getKey({ organizationId }),
      });
      toast.success("Partner deleted");
      setDeleteOpen(false);
      navigate({
        to: "/@{$workspaceSlug}/partners",
        params: { workspaceSlug },
      });
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not delete the partner. Try again."),
      );
    } finally {
      setBusy(false);
    }
  };

  const handleSendOnboarding = async () => {
    if (!agreement || !email) return;
    setBusy(true);
    try {
      await sendOnboarding.mutateAsync({
        input: { partnerId: partner.rowId, agreement },
      });
      toast.success(`Onboarding sent to ${email}`);
      setOnboardingOpen(false);
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not send onboarding. Try again."),
      );
    } finally {
      await refresh();
      setBusy(false);
    }
  };

  const handleDispatch = async (code: string | null) => {
    if (!email) return;
    setBusy(true);
    try {
      const result = await dispatchPartner.mutateAsync({
        input: { partnerId: partner.rowId, ...(code ? { code } : {}) },
      });
      const sent = result.dispatchPartner?.dispatch;
      if (sent) {
        const message = dispatchResultMessage(sent, email);
        if (sent.status === "held") toast.info(message);
        else toast.success(message);
      }
      setDispatchOpen(false);
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not dispatch the partner. Try again."),
      );
    } finally {
      await refresh();
      setBusy(false);
    }
  };

  const handleReverse = async () => {
    const commissionId = reversing?.commission?.rowId;
    if (!commissionId) return;
    setBusy(true);
    try {
      await reverseCommission.mutateAsync({
        input: {
          commissionId,
          reason: reversal.reason,
          note: reversal.note.trim() || null,
        },
      });
      toast.success(
        `Commission on order ${reversing.externalOrderId} reversed`,
      );
      setReversing(null);
    } catch (err) {
      toast.error(
        partnerErrorMessage(
          err,
          "Could not reverse the commission. Try again.",
        ),
      );
    } finally {
      await refreshPartnerLedger(queryClient);
      setBusy(false);
    }
  };

  const codeError = (err: unknown, fallback: string) =>
    toast.error(partnerErrorMessage(err, fallback));

  const headerActions = editing ? (
    <>
      <Button variant="outline" onClick={() => setEditing(null)}>
        Cancel
      </Button>
      <Button type="submit" form={EDIT_FORM_ID} disabled={saving}>
        {saving ? "Saving" : "Save"}
      </Button>
    </>
  ) : (
    <>
      <Button
        variant="outline"
        onClick={() =>
          setEditing(partnerDraftFromRecord(partner, customRule?.rate))
        }
      >
        <PencilIcon />
        Edit
      </Button>
      {removed ? (
        <Button variant="outline" onClick={handleBringBack} disabled={busy}>
          <RotateCcwIcon />
          Bring back
        </Button>
      ) : (
        <Button variant="outline" onClick={() => setRemoveOpen(true)}>
          <UserMinusIcon />
          Remove
        </Button>
      )}
    </>
  );

  return (
    <PageContainer>
      <PageHeader
        back={back}
        title={name}
        badge={
          <>
            <PartnerStatusBadge status={partner.status} />
            <BetaBadge />
          </>
        }
        description={
          <>
            Partner since {formatDate(partner.startedOn)}
            {partner.endedOn && <> · Ended {formatDate(partner.endedOn)}</>}
            {partner.agreementSignedOn && (
              <> · Agreement signed {formatDate(partner.agreementSignedOn)}</>
            )}
            {rate != null && (
              <>
                {" · "}
                {formatRate(rate)}
                {customRule ? " (custom deal)" : ""}
              </>
            )}
          </>
        }
        actions={<div className="hidden gap-2 md:flex">{headerActions}</div>}
      />

      {editing ? (
        <div className="space-y-6">
          <PartnerForm
            formId={EDIT_FORM_ID}
            mode="edit"
            draft={editing}
            onDraftChange={setEditing}
            onSubmit={handleSaveEdit}
            organizationId={organizationId}
            etsyShop={program?.etsyShop}
            canManage={canManage}
            removed={removed}
          />
          {canDelete && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-destructive/30 p-4">
              <p className="text-sm text-muted-foreground">
                Added by mistake? A partner with no orders or payments can be
                deleted.
              </p>
              <Button variant="destructive" onClick={() => setDeleteOpen(true)}>
                <Trash2Icon />
                Delete partner
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {blocks.includes("agreement") && (
            <Notice
              icon={FileSignatureIcon}
              title="Agreement not signed: no emails and no payments until it is"
            >
              {onboarding.kind === "sent"
                ? "Onboarding was sent through Signet. Once they sign and it is countersigned, the date is recorded here."
                : onboarding.kind === "countersign"
                  ? "They signed through Signet. Once the agreement is countersigned, the date is recorded here."
                  : canManage
                    ? "Send onboarding below, or send the agreement yourself and record the date in Edit once they sign."
                    : "An owner or admin sends them the agreement and records the date once they sign."}
            </Notice>
          )}

          {blocks.includes("tax_form") && (
            <Notice
              icon={FileWarningIcon}
              title="Tax form needed before the first payment"
            >
              Tax form: {TAX_FORM_LABELS[partner.taxFormStatus]}. US partners
              send a W-9, others a W-8BEN.
            </Notice>
          )}

          <DispatchCard
            state={dispatch}
            welcome={welcomeLabel(partner, pendingCode)}
            canManage={canManage}
            blocker={dispatchBlocked}
            onDispatch={() => setDispatchOpen(true)}
          />

          <OnboardingCard
            state={onboarding}
            taxFormStatus={partner.taxFormStatus}
            taxFormReceivedOn={partner.taxFormReceivedOn ?? null}
            taxFormUrl={partner.taxFormUrl ?? null}
            signUrl={partner.onboardingSignUrl ?? null}
            canManage={canManage}
            blocker={onboardingBlocked}
            onSend={() => setOnboardingOpen(true)}
          />

          {partner.status === "paused" && (
            <Notice
              icon={CirclePauseIcon}
              tone="info"
              title={
                partner.pausedOn
                  ? `Paused since ${formatDate(partner.pausedOn)}`
                  : "Paused"
              }
            >
              Their orders from that day go to review instead of earning, and
              their Etsy coupon is listed to turn off. Orders before the pause
              still pay out.
            </Notice>
          )}

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard
              label="Sales so far"
              value={money(statement?.lifetimeSales)}
              sub={pluralize(statement?.conversionCount ?? 0, "counted order")}
            />
            <StatCard
              label="Current rate"
              value={rate != null ? formatRate(rate) : "Not set"}
              sub={
                next
                  ? `${formatRate(next.rate)} after ${money(next.remaining)} more in approved sales`
                  : customRule
                    ? "Custom deal"
                    : undefined
              }
            />
            <StatCard
              label="Earned"
              value={money(statement?.earned)}
              sub={`${money(statement?.paid)} paid`}
            />
            <StatCard
              label="Owed"
              value={money(statement?.owed)}
              sub={
                statement?.payNow
                  ? "Pay now"
                  : `${money(statement?.pendingAmount)} on hold`
              }
            />
          </div>

          {adjustments.length > 0 && (
            <ul className="space-y-1 text-sm text-muted-foreground">
              {adjustments.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          )}

          <div className="grid gap-6 lg:grid-cols-2">
            <PartnerCodes
              codes={codes}
              etsyShop={program?.etsyShop}
              takenCodes={takenCodes}
              usedCodeIds={usedCodes}
              onAdd={async (code) => {
                try {
                  await createCode.mutateAsync({
                    input: {
                      referralCode: {
                        organizationId,
                        partnerId: partner.rowId,
                        code,
                        channel: "etsy",
                      },
                    },
                  });
                  toast.success(`Code ${code} added`);
                } catch (err) {
                  codeError(err, "Could not add the code. Try again.");
                } finally {
                  await refresh();
                }
              }}
              onToggle={async (code, active) => {
                try {
                  await updateCode.mutateAsync({
                    input: { rowId: code.rowId, patch: { active } },
                  });
                } catch (err) {
                  codeError(err, "Could not change the code. Try again.");
                } finally {
                  await refresh();
                }
              }}
              onDelete={async (code) => {
                try {
                  await deleteCode.mutateAsync({
                    input: { rowId: code.rowId },
                  });
                  toast.success(`Code ${code.code} deleted`);
                } catch (err) {
                  codeError(err, "Could not delete the code. Try again.");
                } finally {
                  await refresh();
                }
              }}
            />

            <EtsyCodeCard
              code={activeCode?.code ?? "CODE"}
              discountPercent={program?.buyerDiscountPercent ?? 10}
            />
          </div>

          <ConversionsTable
            rows={conversions}
            renderActions={canManage ? renderActions : undefined}
          />
          <PayoutsTable rows={payouts} />
          <AgreementCard
            partnerName={name}
            current={agreement}
            sent={
              partner.agreementText
                ? {
                    text: partner.agreementText,
                    version: partner.agreementVersion,
                    sentAt: partner.agreementSentAt,
                  }
                : null
            }
            signedOn={partner.agreementSignedOn}
            note={
              customDealUnstated
                ? `This partner has a custom deal of ${formatRate(customRule.rate ?? 0)}. Check that the commission line says so before sending.`
                : undefined
            }
          />
        </div>
      )}

      <MobileActionBar>{headerActions}</MobileActionBar>

      <ConfirmDialog
        open={removeOpen}
        onOpenChange={setRemoveOpen}
        title={`Remove partner "${name}"?`}
        description="They stop earning from today: orders from today on are not credited, and their Etsy coupon is listed to turn off. Orders before today still pay out. If a paid sale is refunded after they leave, it is written off, never asked back."
        confirmLabel="Remove"
        closeOnConfirm={false}
        loading={busy}
        loadingLabel="Removing"
        onConfirm={handleRemove}
      />

      <ConfirmDialog
        open={!!reversing}
        onOpenChange={(open) => {
          if (!open) setReversing(null);
        }}
        title={`Reverse the commission on order ${reversing?.externalOrderId ?? ""}?`}
        description={`The sale stops counting toward ${name}'s earnings.${
          reversing?.commission?.status === "paid"
            ? " It was already paid, so it comes off their next payment."
            : ""
        } This cannot be undone.`}
        confirmLabel="Reverse"
        closeOnConfirm={false}
        loading={busy}
        loadingLabel="Reversing"
        onConfirm={handleReverse}
      >
        <div className="space-y-3">
          <div className="space-y-1">
            <Label htmlFor="reversal-reason">Reason</Label>
            <OptionsSelect
              id="reversal-reason"
              value={reversal.reason}
              onValueChange={(value) =>
                setReversal((r) => ({
                  ...r,
                  reason:
                    value === PartnerCommissionReversalReason.Other
                      ? PartnerCommissionReversalReason.Other
                      : PartnerCommissionReversalReason.Fraud,
                }))
              }
              options={[
                {
                  value: PartnerCommissionReversalReason.Fraud,
                  label: "Fraud",
                },
                {
                  value: PartnerCommissionReversalReason.Other,
                  label: "Other",
                },
              ]}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="reversal-note">Note</Label>
            <Input
              id="reversal-note"
              value={reversal.note}
              onChange={(e) =>
                setReversal((r) => ({ ...r, note: e.target.value }))
              }
              placeholder="Optional"
              autoComplete="off"
            />
          </div>
        </div>
      </ConfirmDialog>

      <ConfirmDialog
        open={onboardingOpen}
        onOpenChange={setOnboardingOpen}
        title={`Send onboarding to ${name}?`}
        description={onboardingConfirmText(name, email ?? "")}
        confirmLabel="Send"
        variant="default"
        closeOnConfirm={false}
        loading={busy}
        loadingLabel="Sending"
        confirmDisabled={!email || !agreement}
        onConfirm={handleSendOnboarding}
      >
        <p className="text-sm text-muted-foreground">
          They sign the agreement exactly as shown below, then fill in the W-9.
          Their tax ID stays in Signet.
        </p>
        {customDealUnstated && (
          <p className="text-sm text-warning">
            This partner has a custom deal. Check that the agreement's
            commission line says so before sending.
          </p>
        )}
      </ConfirmDialog>

      <DispatchDialog
        open={dispatchOpen}
        onOpenChange={setDispatchOpen}
        name={name}
        email={email ?? ""}
        items={dispatchItems({ partner, sender: welcomeSender })}
        needsCode={!codes.some((c) => c.active)}
        pendingCode={pendingCode}
        etsyProgram={!!program?.etsyShop}
        busy={busy}
        onDispatch={handleDispatch}
      />

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title={`Delete partner "${name}"?`}
        description="This deletes the partner and their codes. This cannot be undone."
        confirmLabel="Delete partner"
        closeOnConfirm={false}
        loading={busy}
        loadingLabel="Deleting"
        onConfirm={handleDelete}
      />
    </PageContainer>
  );
};

export const Route = createFileRoute(
  "/_app/@{$workspaceSlug}/partners/$partnerId",
)({
  staticData: { title: "Partner" },
  component: PartnerPage,
});
