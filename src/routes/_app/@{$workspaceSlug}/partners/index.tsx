import { Link, createFileRoute } from "@tanstack/react-router";
import {
  BanknoteIcon,
  HandshakeIcon,
  InboxIcon,
  PlusIcon,
  SettingsIcon,
  UploadIcon,
} from "lucide-react";
import { useMemo } from "react";

import EmptyState from "@/components/core/EmptyState";
import LoadingState from "@/components/core/LoadingState";
import PageContainer from "@/components/core/PageContainer";
import PageHeader from "@/components/core/PageHeader";
import SectionCard from "@/components/core/SectionCard";
import { buttonVariants } from "@/components/ui/button";
import { pluralize } from "@/features/dashboard/lib/metrics";
import { formatCurrency } from "@/features/invoices/types/invoice";
import { applicationNodes, countNew } from "@/features/partners/applications";
import CodeRequests from "@/features/partners/components/CodeRequests";
import InvitePartner from "@/features/partners/components/InvitePartner";
import InviteProspects from "@/features/partners/components/InviteProspects";
import { BetaBadge } from "@/features/partners/components/Labels";
import PartnerAlerts from "@/features/partners/components/PartnerAlerts";
import PartnerTable from "@/features/partners/components/PartnerTable";
import { partnerListRows } from "@/features/partners/list";
import {
  partnerNodes,
  useAllPartnerApplications,
  useAllPartners,
  useCanManagePartners,
  usePartnerProgram,
} from "@/features/partners/queries";
import { usePartnerStatementsQuery } from "@/generated/graphql";
import cn from "@/lib/utils";

const PartnersListPage = () => {
  const { organizationId } = Route.useRouteContext();
  const { workspaceSlug } = Route.useParams();
  const navigate = Route.useNavigate();
  const canManage = useCanManagePartners();

  const { program, isLoading: programLoading } = usePartnerProgram(
    organizationId ?? undefined,
  );

  const { data: partnersData, isLoading: partnersLoading } = useAllPartners(
    { organizationId: organizationId ?? "" },
    { enabled: !!organizationId },
  );

  const { data: applicationsData } = useAllPartnerApplications(
    { organizationId: organizationId ?? "" },
    { enabled: !!organizationId },
  );
  const newApplications = countNew(applicationNodes(applicationsData));

  const { data: statementsData, isLoading: statementsLoading } =
    usePartnerStatementsQuery(
      { organizationId: organizationId ?? "", programId: program?.rowId ?? "" },
      { enabled: !!organizationId && !!program },
    );

  const rows = useMemo(
    () =>
      program
        ? partnerListRows(
            partnerNodes(partnersData),
            statementsData?.partnerStatements ?? [],
            program.rowId,
            program.termsVersion,
          )
        : [],
    [program, partnersData, statementsData],
  );

  const totalOwed = rows.reduce((sum, row) => sum + Math.max(0, row.owed), 0);
  const current = rows.filter((row) => row.status !== "removed").length;

  if (programLoading || partnersLoading || (program && statementsLoading)) {
    return (
      <PageContainer>
        <LoadingState label="Loading partners" />
      </PageContainer>
    );
  }

  const programLink = (
    <Link
      to="/@{$workspaceSlug}/partners/program"
      params={{ workspaceSlug }}
      className={buttonVariants({ variant: "outline" })}
    >
      <SettingsIcon />
      Program
    </Link>
  );

  const addLink = (
    <Link
      to="/@{$workspaceSlug}/partners/new"
      params={{ workspaceSlug }}
      className={buttonVariants({ variant: "solid" })}
    >
      <PlusIcon />
      Add partner
    </Link>
  );

  if (!program) {
    return (
      <PageContainer>
        <PageHeader title="Partners" badge={<BetaBadge />} />
        <SectionCard>
          <EmptyState
            icon={HandshakeIcon}
            title="Set up your partner program"
            description={
              canManage
                ? "Choose what partners earn, the discount their code gives, and the agreement they sign. Then add your first partner."
                : "An owner or admin of this workspace can set up the partner program."
            }
            action={
              canManage ? (
                <Link
                  to="/@{$workspaceSlug}/partners/program"
                  params={{ workspaceSlug }}
                  className={buttonVariants({ variant: "solid" })}
                >
                  Set up the program
                </Link>
              ) : undefined
            }
          />
        </SectionCard>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeader
        title="Partners"
        badge={<BetaBadge />}
        description={
          <>
            <span className="tabular">{pluralize(current, "partner")}</span>
            {" · "}
            <span className="tabular">
              {formatCurrency(totalOwed.toFixed(2), program.currency)}
            </span>{" "}
            owed
          </>
        }
        actions={
          <>
            {canManage && organizationId && (
              <span className="inline-flex items-center gap-2">
                <InviteProspects
                  organizationId={organizationId}
                  workspaceSlug={workspaceSlug}
                />
              </span>
            )}
            {canManage && organizationId && program.dashboardUrl && (
              <InvitePartner
                organizationId={organizationId}
                programId={program.rowId}
                dashboardUrl={program.dashboardUrl}
              />
            )}
            {programLink}
            <Link
              to="/@{$workspaceSlug}/partners/applications"
              params={{ workspaceSlug }}
              className={buttonVariants({ variant: "outline" })}
            >
              <InboxIcon />
              Applications
              {newApplications > 0 && (
                <span className="tabular rounded-full bg-primary px-1.5 text-xs leading-5 font-semibold text-primary-foreground">
                  {newApplications}
                  <span className="sr-only"> new</span>
                </span>
              )}
            </Link>
            <Link
              to="/@{$workspaceSlug}/partners/import"
              params={{ workspaceSlug }}
              className={buttonVariants({ variant: "outline" })}
            >
              <UploadIcon />
              Import orders
            </Link>
            <Link
              to="/@{$workspaceSlug}/partners/payouts"
              params={{ workspaceSlug }}
              className={buttonVariants({ variant: "outline" })}
            >
              <BanknoteIcon />
              Payouts
            </Link>
            <Link
              to="/@{$workspaceSlug}/partners/new"
              params={{ workspaceSlug }}
              className={cn(
                buttonVariants({ variant: "solid" }),
                "max-md:hidden",
              )}
            >
              <PlusIcon />
              Add partner
            </Link>
          </>
        }
      />

      {organizationId && (
        <PartnerAlerts
          organizationId={organizationId}
          workspaceSlug={workspaceSlug}
          canManage={canManage}
        />
      )}

      {organizationId && (
        <div className="mb-6 empty:hidden">
          <CodeRequests
            organizationId={organizationId}
            canManage={canManage}
            partnerLink={(partnerId, name) => (
              <Link
                to="/@{$workspaceSlug}/partners/$partnerId"
                params={{ workspaceSlug, partnerId }}
                className="underline-offset-2 hover:underline"
              >
                {name}
              </Link>
            )}
          />
        </div>
      )}

      <SectionCard flush>
        {rows.length === 0 ? (
          <EmptyState
            icon={HandshakeIcon}
            title="No partners yet"
            description="Add a partner to give them a code and a link, then credit the sales they bring."
            action={addLink}
          />
        ) : (
          <PartnerTable
            rows={rows}
            onOpen={(partnerId) =>
              navigate({
                to: "/@{$workspaceSlug}/partners/$partnerId",
                params: { workspaceSlug, partnerId },
              })
            }
          />
        )}
      </SectionCard>

      {rows.length > 0 && <div className="mt-4 md:hidden">{addLink}</div>}
    </PageContainer>
  );
};

export const Route = createFileRoute("/_app/@{$workspaceSlug}/partners/")({
  staticData: { title: "Partners" },
  component: PartnersListPage,
});
