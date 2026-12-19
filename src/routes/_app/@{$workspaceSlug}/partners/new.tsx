import { useQueryClient } from "@tanstack/react-query";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { HandshakeIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import BackLink from "@/components/core/BackLink";
import EmptyState from "@/components/core/EmptyState";
import LoadingState from "@/components/core/LoadingState";
import MobileActionBar from "@/components/core/MobileActionBar";
import PageContainer from "@/components/core/PageContainer";
import PageHeader from "@/components/core/PageHeader";
import { Button, buttonVariants } from "@/components/ui/button";
import { BetaBadge } from "@/features/partners/components/Labels";
import PartnerForm from "@/features/partners/components/PartnerForm";
import { normalizeCode } from "@/features/partners/links";
import {
  agreementFields,
  dateInput,
  emptyPartnerDraft,
  partnerFields,
  percentToRate,
  validatePartnerDraft,
} from "@/features/partners/partner";
import {
  partnerNodes,
  useAllPartners,
  useCanManagePartners,
  usePartnerProgram,
} from "@/features/partners/queries";
import {
  useAllPeopleQuery,
  useCommissionRulesQuery,
  useCreatePartnerMutation,
  useCreatePersonMutation,
  useCreateReferralCodeMutation,
  usePartnersQuery,
  useSetCommissionRuleMutation,
} from "@/generated/graphql";
import { partnerErrorMessage } from "@/lib/graphql/errors";
import { todayKey } from "@/lib/util/dateKey";

import type { PartnerDraft } from "@/features/partners/partner";

const PARTNER_FORM_ID = "new-partner-form";

const NewPartnerPage = () => {
  const { organizationId } = Route.useRouteContext();
  const { workspaceSlug } = Route.useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const canManage = useCanManagePartners();

  const { program, isLoading: programLoading } = usePartnerProgram(
    organizationId ?? undefined,
  );
  const { data: partnersData, isLoading: partnersLoading } = useAllPartners(
    { organizationId: organizationId ?? "" },
    { enabled: !!organizationId },
  );

  const [draft, setDraft] = useState<PartnerDraft>(() =>
    emptyPartnerDraft(todayKey()),
  );
  const [saving, setSaving] = useState(false);

  const createPerson = useCreatePersonMutation();
  const createPartner = useCreatePartnerMutation();
  const createCode = useCreateReferralCodeMutation();
  const setRule = useSetCommissionRuleMutation();

  const { takenCodes, partnerPersonIds } = useMemo(() => {
    const partners = partnerNodes(partnersData);

    return {
      takenCodes: new Set(
        partners.flatMap((p) =>
          p.referralCodes.nodes.flatMap((c) => (c ? [c.code] : [])),
        ),
      ),
      partnerPersonIds: new Set(
        partners.flatMap((p) =>
          p.programId === program?.rowId && p.personId ? [p.personId] : [],
        ),
      ),
    };
  }, [partnersData, program]);

  const handleSave = async () => {
    if (saving || !organizationId || !program) return;

    const problem = validatePartnerDraft(draft, {
      mode: "create",
      takenCodes,
      partnerPersonIds,
    });
    if (problem) {
      toast.error(problem);
      return;
    }

    setSaving(true);
    const variables = { organizationId };
    let partnerId: string | undefined;

    try {
      let personId = draft.personId;

      if (draft.contactMode === "new") {
        const email = draft.email.trim();
        const result = await createPerson.mutateAsync({
          input: {
            person: {
              organizationId,
              firstName: draft.firstName.trim(),
              middleName: draft.middleName.trim() || null,
              lastName: draft.lastName.trim(),
              emails: email ? [email] : [],
            },
          },
        });
        personId = result.createPerson?.person?.rowId ?? "";
        queryClient.invalidateQueries({
          queryKey: useAllPeopleQuery.getKey(variables),
        });
      }

      const result = await createPartner.mutateAsync({
        input: {
          partner: {
            organizationId,
            programId: program.rowId,
            personId,
            ...partnerFields(draft),
            ...agreementFields(draft, canManage),
          },
        },
      });
      partnerId = result.createPartner?.partner?.rowId;
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not add the partner. Try again."),
      );
      setSaving(false);
      return;
    }

    // The partner is added; their code and custom deal follow, and either can
    // be fixed on their page if it fails
    const followUps: string[] = [];

    if (partnerId) {
      try {
        await createCode.mutateAsync({
          input: {
            referralCode: {
              organizationId,
              partnerId,
              code: normalizeCode(draft.code).code,
              channel: "etsy",
            },
          },
        });
      } catch {
        followUps.push("code");
      }

      const rate = percentToRate(draft.customRatePercent);
      if (rate && canManage) {
        try {
          // Their deal applies from their first day, as their agreement says
          await setRule.mutateAsync({
            input: {
              organizationId,
              programId: program.rowId,
              partnerId,
              rate,
              effectiveOn: dateInput(draft.startedOn),
            },
          });
        } catch {
          followUps.push("custom rate");
        }
      }
    }

    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: usePartnersQuery.getKey(variables),
      }),
      queryClient.invalidateQueries({
        queryKey: useCommissionRulesQuery.getKey(variables),
      }),
    ]);
    setSaving(false);

    if (followUps.length) {
      toast.error(
        `The partner was added, but their ${followUps.join(" and ")} could not be saved. Add it on their page.`,
      );
    } else {
      toast.success("Partner added");
    }

    if (partnerId) {
      navigate({
        to: "/@{$workspaceSlug}/partners/$partnerId",
        params: { workspaceSlug, partnerId },
      });
    } else {
      navigate({
        to: "/@{$workspaceSlug}/partners",
        params: { workspaceSlug },
      });
    }
  };

  if (programLoading || partnersLoading) {
    return (
      <PageContainer width="narrow">
        <LoadingState label="Loading" />
      </PageContainer>
    );
  }

  const cancelLinkProps = {
    to: "/@{$workspaceSlug}/partners",
    params: { workspaceSlug },
  } as const;

  if (!program || !organizationId) {
    return (
      <PageContainer width="narrow">
        <EmptyState
          icon={HandshakeIcon}
          title="Set up your partner program first"
          description="Partners join a program, which sets what they earn."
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

  return (
    <PageContainer width="narrow">
      <PageHeader
        back={<BackLink {...cancelLinkProps}>Partners</BackLink>}
        title="Add partner"
        badge={<BetaBadge />}
        actions={
          <div className="hidden md:flex md:flex-wrap md:gap-2">
            <Link
              {...cancelLinkProps}
              className={buttonVariants({ variant: "outline" })}
            >
              Cancel
            </Link>
            <Button type="submit" form={PARTNER_FORM_ID} disabled={saving}>
              {saving ? "Saving" : "Add partner"}
            </Button>
          </div>
        }
      />

      <PartnerForm
        formId={PARTNER_FORM_ID}
        mode="create"
        draft={draft}
        onDraftChange={setDraft}
        onSubmit={handleSave}
        organizationId={organizationId}
        etsyShop={program.etsyShop}
        canManage={canManage}
      />

      <MobileActionBar>
        <Link
          {...cancelLinkProps}
          className={buttonVariants({
            variant: "outline",
            className: "flex-1",
          })}
        >
          Cancel
        </Link>
        <Button
          type="submit"
          form={PARTNER_FORM_ID}
          disabled={saving}
          className="flex-1"
        >
          {saving ? "Saving" : "Add partner"}
        </Button>
      </MobileActionBar>
    </PageContainer>
  );
};

export const Route = createFileRoute("/_app/@{$workspaceSlug}/partners/new")({
  staticData: { title: "Add partner" },
  component: NewPartnerPage,
});
