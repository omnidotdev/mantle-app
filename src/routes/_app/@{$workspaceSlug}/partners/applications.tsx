import { useQueryClient } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { InboxIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

import BackLink from "@/components/core/BackLink";
import EmptyState from "@/components/core/EmptyState";
import LoadingState from "@/components/core/LoadingState";
import PageContainer from "@/components/core/PageContainer";
import PageHeader from "@/components/core/PageHeader";
import SectionCard from "@/components/core/SectionCard";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import { SegmentedControl } from "@/components/ui/segmented-control";
import {
  APPLICATION_FILTERS,
  APPLICATION_STATUS_LABELS,
  applicationCounts,
  applicationNodes,
  inviteLink,
  toApplicationFilter,
  visibleApplications,
} from "@/features/partners/applications";
import { manualCodeChannel } from "@/features/partners/codeChannel";
import ApplicationList from "@/features/partners/components/ApplicationList";
import ApproveApplicationDialog from "@/features/partners/components/ApproveApplicationDialog";
import InvitePartner, {
  DEFAULT_PAYOUT_METHOD,
} from "@/features/partners/components/InvitePartner";
import { AdminOnly, BetaBadge } from "@/features/partners/components/Labels";
import {
  refreshPartnerLedger,
  useAllPartnerApplications,
  useCanManagePartners,
  usePartnerProgram,
} from "@/features/partners/queries";
import {
  useApprovePartnerApplicationMutation,
  useDeclinePartnerApplicationMutation,
  useDeletePartnerApplicationMutation,
  useInvitePartnerMutation,
} from "@/generated/graphql";
import { partnerErrorMessage } from "@/lib/graphql/errors";

import type { ApplicationFilter } from "@/features/partners/applications";
import type { PartnerApplicationFieldsFragment } from "@/generated/graphql";

type Application = PartnerApplicationFieldsFragment;

const applicationsSearchSchema = z.object({
  status: fallback(z.string(), "new").default("new"),
});

const EMPTY_COPY: Record<ApplicationFilter, string> = {
  invited: "No open invites. Invite someone to get a link to send them.",
  new: "Nothing waits for review. New applications from your site show here.",
  approved: "No application has been approved yet.",
  declined: "No application has been declined.",
  all: "Applications from your site show here once people apply.",
};

const ApplicationsPage = () => {
  const { organizationId } = Route.useRouteContext();
  const { workspaceSlug } = Route.useParams();
  const filter = toApplicationFilter(Route.useSearch().status);
  const navigate = Route.useNavigate();
  const queryClient = useQueryClient();
  const canManage = useCanManagePartners();

  const { program, isLoading: programLoading } = usePartnerProgram(
    organizationId ?? undefined,
  );
  const { data, isLoading } = useAllPartnerApplications(
    { organizationId: organizationId ?? "" },
    { enabled: !!organizationId },
  );

  const approve = useApprovePartnerApplicationMutation();
  const decline = useDeclinePartnerApplicationMutation();
  const remove = useDeletePartnerApplicationMutation();

  const invite = useInvitePartnerMutation();

  const [approving, setApproving] = useState<Application | null>(null);
  const [declining, setDeclining] = useState<Application | null>(null);
  const [deleting, setDeleting] = useState<Application | null>(null);
  const [busy, setBusy] = useState(false);
  const cancelling = deleting?.status === "invited";

  const applications = applicationNodes(data);
  const counts = applicationCounts(applications);
  const shown = visibleApplications(applications, filter);

  const refresh = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: ["PartnerApplications"] }),
      queryClient.invalidateQueries({ queryKey: ["PartnerCodeAlerts"] }),
      refreshPartnerLedger(queryClient),
    ]);

  const openPartner = (partnerId: string) =>
    navigate({
      to: "/@{$workspaceSlug}/partners/$partnerId",
      params: { workspaceSlug, partnerId },
    });

  const handleApprove = async (code: string | null) => {
    if (!approving) return;
    const { name } = approving;
    setBusy(true);
    try {
      const result = await approve.mutateAsync({
        input: { applicationId: approving.rowId, ...(code ? { code } : {}) },
      });
      const approved = result.approvePartnerApplication;
      const partnerId = approved?.partner?.rowId;
      toast.success(
        `${name} is now a partner with the code ${approved?.code ?? ""}`.trim(),
        partnerId
          ? {
              description:
                "Nothing was sent to them. Dispatch them from their page when you are ready.",
              action: {
                label: "Open partner",
                onClick: () => openPartner(partnerId),
              },
            }
          : undefined,
      );
      setApproving(null);
    } catch (err) {
      toast.error(
        partnerErrorMessage(
          err,
          "Could not approve the application. Try again.",
        ),
      );
    } finally {
      await refresh();
      setBusy(false);
    }
  };

  const handleDecline = async () => {
    if (!declining) return;
    setBusy(true);
    try {
      await decline.mutateAsync({ input: { applicationId: declining.rowId } });
      toast.success(`${declining.name}'s application declined`);
      setDeclining(null);
    } catch (err) {
      toast.error(
        partnerErrorMessage(
          err,
          "Could not decline the application. Try again.",
        ),
      );
    } finally {
      await refresh();
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;
    setBusy(true);
    try {
      await remove.mutateAsync({ input: { rowId: deleting.rowId } });
      toast.success(
        cancelling
          ? `${deleting.name}'s invite cancelled`
          : `${deleting.name}'s application deleted`,
      );
      setDeleting(null);
    } catch (err) {
      toast.error(
        partnerErrorMessage(
          err,
          cancelling
            ? "Could not cancel the invite. Try again."
            : "Could not delete the application. Try again.",
        ),
      );
    } finally {
      await refresh();
      setBusy(false);
    }
  };

  const copyLink = async (inviteId: string, done = "Link copied") => {
    const link = inviteLink(program?.dashboardUrl, inviteId);
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      toast.success(done, { description: "Send it to them yourself." });
    } catch {
      toast.error("Could not copy the link. Use Copy link to try again.");
    }
  };

  /** Turn an application into an invite, or renew one that expired */
  const handleInvite = async (application: Application) => {
    if (!program || !organizationId || invite.isPending) return;
    try {
      const { invitePartner } = await invite.mutateAsync({
        input: {
          organizationId,
          programId: application.programId ?? program.rowId,
          name: application.name,
          email: application.email,
          payoutMethod: application.payoutMethod ?? DEFAULT_PAYOUT_METHOD,
        },
      });
      const inviteId = invitePartner?.partnerApplication?.rowId;
      if (inviteId) await copyLink(inviteId, "Invite ready, link copied");
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not make the invite. Try again."),
      );
    } finally {
      await refresh();
    }
  };

  const back = (
    <BackLink to="/@{$workspaceSlug}/partners" params={{ workspaceSlug }}>
      Partners
    </BackLink>
  );

  if (programLoading || isLoading) {
    return (
      <PageContainer>
        <LoadingState label="Loading applications" />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeader
        back={back}
        title="Applications"
        badge={<BetaBadge />}
        description={
          canManage
            ? "People you invited or who applied from your site. Approving adds them as a partner and sends them nothing."
            : "People who were invited or applied from your site. An owner or admin approves or declines them."
        }
        actions={
          canManage && organizationId && program?.dashboardUrl ? (
            <InvitePartner
              organizationId={organizationId}
              programId={program.rowId}
              dashboardUrl={program.dashboardUrl}
            />
          ) : undefined
        }
      />

      <SegmentedControl
        label="Show applications"
        value={filter}
        onValueChange={(status) =>
          navigate({ search: { status }, replace: true })
        }
        options={APPLICATION_FILTERS.map((value) => ({
          value,
          label: APPLICATION_STATUS_LABELS[value],
          count: counts[value],
        }))}
        className="mb-4 w-fit"
      />

      <SectionCard
        flush
        title="Applications"
        badge={canManage && shown.length > 0 ? <AdminOnly /> : undefined}
      >
        {shown.length === 0 ? (
          <EmptyState
            icon={InboxIcon}
            title={
              filter === "new"
                ? "No new applications"
                : `No ${filter === "all" ? "" : `${APPLICATION_STATUS_LABELS[filter].toLowerCase()} `}applications`
            }
            description={EMPTY_COPY[filter]}
          />
        ) : (
          <ApplicationList
            applications={shown}
            canManage={canManage}
            partnerLink={(partnerId) => (
              <Link
                to="/@{$workspaceSlug}/partners/$partnerId"
                params={{ workspaceSlug, partnerId }}
                className="font-medium text-foreground underline-offset-2 hover:underline"
              >
                Open partner
              </Link>
            )}
            onCopyLink={(application) => copyLink(application.rowId)}
            onInvite={program?.dashboardUrl ? handleInvite : null}
            onApprove={setApproving}
            onDecline={setDeclining}
            onDelete={setDeleting}
          />
        )}
      </SectionCard>

      <ApproveApplicationDialog
        applicantName={approving?.name ?? null}
        wantedCode={approving?.wantedCode}
        createIn={manualCodeChannel(program)}
        busy={busy}
        onOpenChange={(open) => {
          if (!open) setApproving(null);
        }}
        onApprove={handleApprove}
      />

      <ConfirmDialog
        open={!!declining}
        onOpenChange={(open) => {
          if (!open) setDeclining(null);
        }}
        title={`Decline ${declining?.name ?? ""}'s application?`}
        description="Nothing is sent to them. A declined application cannot be approved later; they would need to apply again."
        confirmLabel="Decline"
        closeOnConfirm={false}
        loading={busy}
        loadingLabel="Declining"
        onConfirm={handleDecline}
      />

      <ConfirmDialog
        open={!!deleting}
        onOpenChange={(open) => {
          if (!open) setDeleting(null);
        }}
        title={
          cancelling
            ? `Cancel ${deleting?.name ?? ""}'s invite?`
            : `Delete ${deleting?.name ?? ""}'s application?`
        }
        description={
          cancelling
            ? "Their link stops working and nothing is sent to them. You can invite them again later."
            : "Use this for spam. The application is removed and nothing is sent to them. This cannot be undone."
        }
        confirmLabel={cancelling ? "Cancel invite" : "Delete"}
        closeOnConfirm={false}
        loading={busy}
        loadingLabel={cancelling ? "Cancelling" : "Deleting"}
        onConfirm={handleDelete}
      />
    </PageContainer>
  );
};

export const Route = createFileRoute(
  "/_app/@{$workspaceSlug}/partners/applications",
)({
  staticData: { title: "Applications" },
  validateSearch: zodValidator(applicationsSearchSchema),
  component: ApplicationsPage,
});
