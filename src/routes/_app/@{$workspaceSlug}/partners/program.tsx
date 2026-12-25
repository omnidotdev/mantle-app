import { useQueryClient } from "@tanstack/react-query";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { HandshakeIcon, TriangleAlertIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import BackLink from "@/components/core/BackLink";
import EmptyState from "@/components/core/EmptyState";
import LoadingState from "@/components/core/LoadingState";
import MobileActionBar from "@/components/core/MobileActionBar";
import PageContainer from "@/components/core/PageContainer";
import PageHeader from "@/components/core/PageHeader";
import { Button, buttonVariants } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import { formatDate } from "@/features/invoices/types/invoice";
import {
  replaceCommission,
  standardAgreement,
} from "@/features/partners/agreement";
import { AdminOnly, BetaBadge } from "@/features/partners/components/Labels";
import ProgramForm, {
  PROGRAM_FORM_ID,
} from "@/features/partners/components/ProgramForm";
import ScheduledRuleChange from "@/features/partners/components/ScheduledRuleChange";
import { dateInput } from "@/features/partners/partner";
import {
  defaultProgramDraft,
  draftRule,
  programDraftFromRecord,
  programInput,
  ruleChanged,
  setRuleTerms,
  unknownWelcomeBlanks,
  validateProgramDraft,
} from "@/features/partners/program";
import {
  useCanManagePartners,
  usePartnerProgram,
} from "@/features/partners/queries";
import {
  effectiveDateProblem,
  noticeDate,
  ruleTermsLabel,
} from "@/features/partners/rules";
import { useWorkspaceProfile } from "@/features/settings/hooks/useWorkspaceProfile";
import {
  useCancelCommissionRuleChangeMutation,
  useCommissionRulesQuery,
  useCreatePartnerProgramMutation,
  useDefaultPartnerWelcomeQuery,
  usePartnerProgramsQuery,
  useSetCommissionRuleMutation,
  useUpdatePartnerProgramMutation,
} from "@/generated/graphql";
import { graphqlErrorCode, partnerErrorMessage } from "@/lib/graphql/errors";
import { todayKey } from "@/lib/util/dateKey";

import type { ProgramDraft } from "@/features/partners/program";

const ProgramPage = () => {
  const { organizationId, workspaceSlug, session } = Route.useRouteContext();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const canManage = useCanManagePartners();

  const { program, defaultRule, defaultScheduled, isLoading } =
    usePartnerProgram(organizationId ?? undefined);
  const { profile, isLoading: profileLoading } =
    useWorkspaceProfile(organizationId);
  const companyName = profile?.companyName ?? "";
  const workspaceName =
    session?.organizations?.find((org) => org.id === organizationId)?.name ??
    "";

  const { data: welcomeData } = useDefaultPartnerWelcomeQuery(undefined, {
    staleTime: Number.POSITIVE_INFINITY,
  });
  const welcomeDefault = welcomeData?.defaultPartnerWelcome ?? null;

  const [draft, setDraft] = useState<ProgramDraft | null>(null);
  const [saving, setSaving] = useState(false);
  // The day a change to the commission takes effect, the agreement's notice by default
  const [effectiveOn, setEffectiveOn] = useState(() => noticeDate(todayKey()));
  const [cancelOpen, setCancelOpen] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    if (draft || isLoading || profileLoading) return;

    setDraft(
      program
        ? programDraftFromRecord(program, defaultRule)
        : defaultProgramDraft({
            workspaceName,
            companyName,
            today: todayKey(),
          }),
    );
  }, [
    draft,
    isLoading,
    profileLoading,
    program,
    defaultRule,
    workspaceName,
    companyName,
  ]);

  const createProgram = useCreatePartnerProgramMutation();
  const updateProgram = useUpdatePartnerProgramMutation();
  const setRule = useSetCommissionRuleMutation();
  const cancelRuleChange = useCancelCommissionRuleChangeMutation();

  const variables = { organizationId: organizationId ?? "" };
  const refresh = () =>
    Promise.all([
      queryClient.invalidateQueries({
        queryKey: usePartnerProgramsQuery.getKey(variables),
      }),
      queryClient.invalidateQueries({
        queryKey: useCommissionRulesQuery.getKey(variables),
      }),
    ]);

  const handleDraftChange = (next: ProgramDraft) => {
    if (!draft) return;
    const termsChanged = next.terms !== draft.terms;

    // Keep an older agreement's written commission line in step with the
    // rule (the standard agreement states it through [RATE])
    setDraft(
      termsChanged
        ? next
        : {
            ...next,
            terms: replaceCommission(
              next.terms,
              draftRule(draft),
              draftRule(next),
            ).terms,
          },
    );
  };

  const handleResetTerms = () => {
    if (!draft) return;
    setDraft({ ...draft, terms: standardAgreement(draft).terms });
  };

  const handleSave = async () => {
    if (!draft || saving || !organizationId) return;

    const unknownBlanks = welcomeDefault
      ? unknownWelcomeBlanks(
          `${draft.welcomeSubject}\n${draft.welcomeMessage}`,
          welcomeDefault.blanks,
        )
      : [];
    const changingRule = ruleChanged(draft, defaultRule);
    const problem =
      validateProgramDraft(draft) ??
      (changingRule ? effectiveDateProblem(effectiveOn, todayKey()) : null) ??
      (unknownBlanks.length
        ? `The welcome email has blanks Mantle cannot fill: ${unknownBlanks.join(", ")}`
        : null);
    if (problem) {
      toast.error(problem);
      return;
    }

    setSaving(true);
    const isNew = !program;
    let programId: string | undefined = program?.rowId;

    try {
      if (programId) {
        await updateProgram.mutateAsync({
          input: { rowId: programId, patch: programInput(draft) },
        });
      } else {
        const result = await createProgram.mutateAsync({
          input: {
            partnerProgram: { organizationId, ...programInput(draft) },
          },
        });
        programId = result.createPartnerProgram?.partnerProgram?.rowId;
      }
    } catch (err) {
      // Partners hold the current version: offer the next one to save as
      if (
        graphqlErrorCode(err) === "TERMS_VERSION_REQUIRED" &&
        program &&
        Number(draft.termsVersion) <= program.termsVersion
      ) {
        setDraft({
          ...draft,
          termsVersion: String(program.termsVersion + 1),
          termsVersionDate: todayKey(),
        });
        toast.error(
          `${partnerErrorMessage(err, "Save the change as a new version.")} The version is now ${program.termsVersion + 1}: save again to confirm.`,
        );
      } else {
        toast.error(
          partnerErrorMessage(err, "Could not save the program. Try again."),
        );
      }
      setSaving(false);
      return;
    }

    // A rule is never edited in place: a change takes effect from a chosen
    // day, so orders before it keep the terms they were made under. The
    // first rule applies from today
    let ruleSaved = true;
    if (programId && (!defaultRule || changingRule)) {
      try {
        await setRule.mutateAsync({
          input: {
            organizationId,
            programId,
            ...setRuleTerms(draft),
            ...(defaultRule ? { effectiveOn: dateInput(effectiveOn) } : {}),
          },
        });
      } catch (err) {
        ruleSaved = false;
        // The program is saved; the page now asks for the commission and the
        // next save sets it
        toast.error(
          partnerErrorMessage(
            err,
            "The program was saved but its commission was not. Save again to set it.",
          ),
        );
      }
    }

    await refresh();
    setSaving(false);

    if (!ruleSaved) return;

    if (isNew) {
      toast.success("Partner program set up");
      navigate({
        to: "/@{$workspaceSlug}/partners",
        params: { workspaceSlug },
      });
    } else {
      toast.success(
        changingRule && effectiveOn > todayKey()
          ? `Partner program saved. The new rate takes effect on ${formatDate(effectiveOn)}`
          : "Partner program saved",
      );
      // Show the program as it now stands: the rule in force and any change
      // scheduled for it
      setDraft(null);
      setEffectiveOn(noticeDate(todayKey()));
    }
  };

  const handleCancelChange = async () => {
    if (!organizationId || !program) return;
    setCancelling(true);
    try {
      await cancelRuleChange.mutateAsync({
        input: { organizationId, programId: program.rowId },
      });
      toast.success("Scheduled change cancelled");
      setCancelOpen(false);
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not cancel the change. Try again."),
      );
    } finally {
      await refresh();
      setCancelling(false);
    }
  };

  if (isLoading || profileLoading || (!draft && (canManage || program))) {
    return (
      <PageContainer width="narrow">
        <LoadingState label="Loading the partner program" />
      </PageContainer>
    );
  }

  const back = (
    <BackLink to="/@{$workspaceSlug}/partners" params={{ workspaceSlug }}>
      Partners
    </BackLink>
  );

  if (!program && !canManage) {
    return (
      <PageContainer width="narrow">
        <PageHeader back={back} title="Partner program" badge={<BetaBadge />} />
        <EmptyState
          icon={HandshakeIcon}
          title="No partner program yet"
          description="An owner or admin of this workspace can set it up."
        />
      </PageContainer>
    );
  }

  if (!draft) return null;

  const missingRule = !!program && !defaultRule;
  const changingRule = ruleChanged(draft, defaultRule);
  const saveLabel = saving ? "Saving" : program ? "Save" : "Set up program";

  const saveButton = (
    <Button type="submit" form={PROGRAM_FORM_ID} disabled={saving}>
      {saveLabel}
    </Button>
  );

  return (
    <PageContainer width="narrow">
      <PageHeader
        back={back}
        title={program ? "Partner program" : "Set up your partner program"}
        badge={
          <span className="inline-flex items-center gap-2">
            <BetaBadge />
            {canManage && <AdminOnly />}
          </span>
        }
        description={
          program
            ? "How partners earn, when they are paid, the agreement they sign, and the emails they get"
            : "Partners earn a commission on the sales their code brings. Start from these settings and change any of them."
        }
        actions={
          canManage ? (
            <div className="hidden items-center gap-2 md:flex">
              <Link
                to="/@{$workspaceSlug}/partners"
                params={{ workspaceSlug }}
                className={buttonVariants({ variant: "outline" })}
              >
                Cancel
              </Link>
              {saveButton}
            </div>
          ) : undefined
        }
      />

      {!canManage && (
        <p className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
          <AdminOnly />
          Only workspace owners and admins can change the program.
        </p>
      )}

      {missingRule && canManage && (
        <div className="mb-6 flex gap-3 rounded-xl border border-warning/30 bg-warning/10 p-4 text-sm">
          <TriangleAlertIcon className="mt-0.5 size-4 shrink-0 text-warning" />
          <div>
            <p className="font-medium">Set your commission rate</p>
            <p className="text-muted-foreground">
              The program has no commission yet, so partners earn nothing until
              you save it.
            </p>
          </div>
        </div>
      )}

      <ProgramForm
        draft={draft}
        onDraftChange={handleDraftChange}
        onResetTerms={handleResetTerms}
        welcomeDefault={welcomeDefault}
        onSubmit={handleSave}
        readOnly={!canManage}
        commissionNotice={
          defaultScheduled ? (
            <ScheduledRuleChange
              scheduled={defaultScheduled}
              canManage={canManage}
              onCancel={() => setCancelOpen(true)}
            >
              Orders made before that day keep the current rate. Partners with a
              custom deal keep theirs.
            </ScheduledRuleChange>
          ) : null
        }
        effectiveOn={
          changingRule
            ? {
                value: effectiveOn,
                min: todayKey(),
                onChange: setEffectiveOn,
              }
            : null
        }
      />

      <ConfirmDialog
        open={cancelOpen}
        onOpenChange={setCancelOpen}
        title="Cancel the scheduled commission change?"
        description={
          defaultScheduled && defaultRule
            ? `The change to ${ruleTermsLabel(defaultScheduled)} on ${formatDate(defaultScheduled.effectiveOn)} is discarded, and partners keep earning ${ruleTermsLabel(defaultRule)}. This cannot be undone.`
            : "The scheduled change is discarded. This cannot be undone."
        }
        confirmLabel="Cancel change"
        closeOnConfirm={false}
        loading={cancelling}
        loadingLabel="Cancelling"
        onConfirm={handleCancelChange}
      />

      {canManage && (
        <MobileActionBar>
          <Button
            type="submit"
            form={PROGRAM_FORM_ID}
            disabled={saving}
            className="flex-1"
          >
            {saveLabel}
          </Button>
        </MobileActionBar>
      )}
    </PageContainer>
  );
};

export const Route = createFileRoute(
  "/_app/@{$workspaceSlug}/partners/program",
)({
  staticData: { title: "Partner program" },
  component: ProgramPage,
});
