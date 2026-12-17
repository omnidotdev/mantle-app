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
import { replaceCommission } from "@/features/partners/agreement";
import { AdminOnly, BetaBadge } from "@/features/partners/components/Labels";
import ProgramForm, {
  PROGRAM_FORM_ID,
} from "@/features/partners/components/ProgramForm";
import {
  defaultProgramDraft,
  draftAgreement,
  draftRule,
  programDraftFromRecord,
  programInput,
  ruleInput,
  unknownWelcomeBlanks,
  validateProgramDraft,
} from "@/features/partners/program";
import {
  useCanManagePartners,
  usePartnerProgram,
} from "@/features/partners/queries";
import { useWorkspaceProfile } from "@/features/settings/hooks/useWorkspaceProfile";
import {
  useCommissionRulesQuery,
  useCreateCommissionRuleMutation,
  useCreatePartnerProgramMutation,
  useDefaultPartnerWelcomeQuery,
  usePartnerProgramsQuery,
  useUpdateCommissionRuleMutation,
  useUpdatePartnerProgramMutation,
} from "@/generated/graphql";
import { partnerErrorMessage } from "@/lib/graphql/errors";

import type { ProgramDraft } from "@/features/partners/program";

const ProgramPage = () => {
  const { organizationId, workspaceSlug, session } = Route.useRouteContext();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const canManage = useCanManagePartners();

  const { program, defaultRule, isLoading } = usePartnerProgram(
    organizationId ?? undefined,
  );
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
  // A new program's agreement follows its settings until the terms are edited
  const [termsEdited, setTermsEdited] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (draft || isLoading || profileLoading) return;

    setDraft(
      program
        ? programDraftFromRecord(program, defaultRule)
        : defaultProgramDraft({ workspaceName, companyName }),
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
  const createRule = useCreateCommissionRuleMutation();
  const updateRule = useUpdateCommissionRuleMutation();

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
    if (termsChanged) setTermsEdited(true);

    if (!program && !termsEdited && !termsChanged) {
      setDraft({ ...next, terms: draftAgreement(next, companyName) });
      return;
    }

    // Keep the agreement's standard commission line in step with the rule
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
    setTermsEdited(false);
    setDraft({ ...draft, terms: draftAgreement(draft, companyName) });
  };

  const handleSave = async () => {
    if (!draft || saving || !organizationId) return;

    const unknownBlanks = welcomeDefault
      ? unknownWelcomeBlanks(
          `${draft.welcomeSubject}\n${draft.welcomeMessage}`,
          welcomeDefault.blanks,
        )
      : [];
    const problem =
      validateProgramDraft(draft) ??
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
      toast.error(
        partnerErrorMessage(err, "Could not save the program. Try again."),
      );
      setSaving(false);
      return;
    }

    let ruleSaved = false;
    try {
      if (defaultRule) {
        await updateRule.mutateAsync({
          input: { rowId: defaultRule.rowId, patch: ruleInput(draft) },
        });
      } else if (programId) {
        await createRule.mutateAsync({
          input: {
            commissionRule: {
              organizationId,
              programId,
              kind: "percent",
              ...ruleInput(draft),
            },
          },
        });
      }
      ruleSaved = true;
    } catch (err) {
      // The program is saved; the page now asks for the commission and the
      // next save creates it
      toast.error(
        partnerErrorMessage(
          err,
          "The program was saved but its commission was not. Save again to set it.",
        ),
      );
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
      toast.success("Partner program saved");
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
        badge={<BetaBadge />}
        description={
          program
            ? "How partners earn, when they are paid, the agreement they sign, and the emails they get"
            : "Partners earn a commission on the sales their code brings. Start from these settings and change any of them."
        }
        actions={
          canManage ? (
            <div className="hidden items-center gap-2 md:flex">
              <AdminOnly />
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
