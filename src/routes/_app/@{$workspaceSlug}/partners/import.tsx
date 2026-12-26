import { useQueryClient } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { HandshakeIcon } from "lucide-react";
import { useMemo } from "react";
import { toast } from "sonner";

import BackLink from "@/components/core/BackLink";
import EmptyState from "@/components/core/EmptyState";
import LoadingState from "@/components/core/LoadingState";
import PageContainer from "@/components/core/PageContainer";
import PageHeader from "@/components/core/PageHeader";
import SectionCard from "@/components/core/SectionCard";
import { buttonVariants } from "@/components/ui/button";
import EtsyImport from "@/features/partners/components/EtsyImport";
import { AdminOnly, BetaBadge } from "@/features/partners/components/Labels";
import ReviewList from "@/features/partners/components/ReviewList";
import { partnerDisplayName } from "@/features/partners/partner";
import {
  partnerNodes,
  refreshPartnerLedger,
  useAllPartners,
  useAllReviewConversions,
  useCanManagePartners,
  usePartnerProgram,
} from "@/features/partners/queries";
import { reviewDecisionErrorMessage } from "@/features/partners/reviewBase";
import {
  PartnerConversionDecision,
  useResolvePartnerConversionMutation,
} from "@/generated/graphql";

import type { ReviewRow } from "@/features/partners/components/ReviewList";

const ImportPage = () => {
  const { organizationId } = Route.useRouteContext();
  const { workspaceSlug } = Route.useParams();
  const queryClient = useQueryClient();
  const canManage = useCanManagePartners();
  const variables = { organizationId: organizationId ?? "" };

  const { program, isLoading: programLoading } = usePartnerProgram(
    organizationId ?? undefined,
  );
  const { data: partnersData } = useAllPartners(variables, {
    enabled: !!organizationId,
  });
  const { data: reviewData, isLoading: reviewLoading } =
    useAllReviewConversions(variables, { enabled: !!organizationId });

  const resolve = useResolvePartnerConversionMutation();

  const reviewRows = useMemo<ReviewRow[]>(() => {
    const names = new Map(
      partnerNodes(partnersData).map((p) => [p.rowId, partnerDisplayName(p)]),
    );

    return (reviewData?.conversions?.nodes ?? []).flatMap((node) =>
      node
        ? [
            {
              ...node,
              partnerName: names.get(node.partnerId) ?? "Partner",
            },
          ]
        : [],
    );
  }, [partnersData, reviewData]);

  const decide = async (
    row: ReviewRow,
    decision: PartnerConversionDecision,
    baseAmount: string | null,
  ) => {
    try {
      await resolve.mutateAsync({
        input: {
          conversionId: row.rowId,
          decision,
          ...(baseAmount ? { baseAmount } : {}),
        },
      });
      toast.success(
        decision === PartnerConversionDecision.Count
          ? `Order ${row.externalOrderId} counted`
          : `Order ${row.externalOrderId} excluded`,
      );
    } catch (err) {
      toast.error(
        reviewDecisionErrorMessage(
          err,
          row,
          "Could not save the decision. Try again.",
        ),
      );
    } finally {
      await refreshPartnerLedger(queryClient);
    }
  };

  if (programLoading || reviewLoading) {
    return (
      <PageContainer>
        <LoadingState label="Loading" />
      </PageContainer>
    );
  }

  const back = (
    <BackLink to="/@{$workspaceSlug}/partners" params={{ workspaceSlug }}>
      Partners
    </BackLink>
  );

  const setupLink = (
    <Link
      to="/@{$workspaceSlug}/partners/program"
      params={{ workspaceSlug }}
      className="text-sm font-medium text-primary-600 underline-offset-2 hover:underline dark:text-primary-300"
    >
      Set the commission rate
    </Link>
  );

  if (!program || !organizationId) {
    return (
      <PageContainer width="narrow">
        <PageHeader back={back} title="Import orders" badge={<BetaBadge />} />
        <EmptyState
          icon={HandshakeIcon}
          title="Set up your partner program first"
          description="Orders are credited to partners in a program."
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
        back={back}
        title="Import orders"
        badge={<BetaBadge />}
        description="Credit partners with the Etsy orders that used their code."
      />

      <div className="space-y-6">
        {canManage ? (
          <EtsyImport
            organizationId={organizationId}
            programId={program.rowId}
            currency={program.currency}
            setupLink={setupLink}
          />
        ) : (
          <SectionCard title="Import" badge={<AdminOnly />}>
            <p className="text-sm text-muted-foreground">
              Only workspace owners and admins can import orders.
            </p>
          </SectionCard>
        )}

        <div id="review">
          <ReviewList
            rows={reviewRows}
            workspaceSlug={workspaceSlug}
            currency={program.currency}
            canManage={canManage}
            onCount={(row, baseAmount) =>
              decide(row, PartnerConversionDecision.Count, baseAmount)
            }
            onExclude={(row) =>
              decide(row, PartnerConversionDecision.Exclude, null)
            }
          />
        </div>
      </div>
    </PageContainer>
  );
};

export const Route = createFileRoute("/_app/@{$workspaceSlug}/partners/import")(
  {
    staticData: { title: "Import orders" },
    component: ImportPage,
  },
);
