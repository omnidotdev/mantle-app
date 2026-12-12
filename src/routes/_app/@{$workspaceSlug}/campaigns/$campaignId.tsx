import { useQueryClient } from "@tanstack/react-query";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { MailCheckIcon, MailIcon, Trash2Icon } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";

import BackLink from "@/components/core/BackLink";
import EmptyState from "@/components/core/EmptyState";
import LoadingState from "@/components/core/LoadingState";
import PageContainer from "@/components/core/PageContainer";
import PageHeader from "@/components/core/PageHeader";
import SectionCard from "@/components/core/SectionCard";
import StatCard from "@/components/core/StatCard";
import StatusBadge from "@/components/core/StatusBadge";
import { Button, buttonVariants } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import CampaignEditor from "@/features/campaigns/components/CampaignEditor";
import RecipientsTable from "@/features/campaigns/components/RecipientsTable";
import { SAMPLE_VARIABLES } from "@/features/campaigns/mergeTags";
import {
  formatRate,
  rate,
  summarizeRecipients,
} from "@/features/campaigns/recipients";
import {
  EMPTY_CONTENT,
  formatSentDate,
  toRecipient,
} from "@/features/campaigns/types";
import {
  useCheckCampaignRepliesMutation,
  useDeleteEmailCampaignMutation,
  useEmailCampaignQuery,
  useEmailCampaignsQuery,
  useEmailSendingQuery,
  useUpdateEmailRecipientMutation,
} from "@/generated/graphql";

import type { CampaignContent, Recipient } from "@/features/campaigns/types";

/**
 * One campaign sent from Mantle, read-only: its message, who it went to, and
 * how they responded. Email is now written and sent in Herald, so a campaign
 * here is history. Replies to recent sends are still picked up from the reply
 * mailbox, and can be marked by hand
 */
const CampaignPage = () => {
  const { organizationId } = Route.useRouteContext();
  const { workspaceSlug, campaignId } = Route.useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const campaignKey = useMemo(
    () => useEmailCampaignQuery.getKey({ rowId: campaignId }),
    [campaignId],
  );
  const { data, isLoading } = useEmailCampaignQuery(
    { rowId: campaignId },
    { enabled: !!campaignId },
  );
  const { data: sendingData } = useEmailSendingQuery(
    { organizationId: organizationId ?? "" },
    { enabled: !!organizationId },
  );

  const campaign = data?.emailCampaign ?? null;
  // a campaign that never went out can no longer be sent
  const unsent =
    campaign?.status === "draft" || campaign?.status === "scheduled";
  const replyTracking = sendingData?.emailSending.replyTracking ?? false;
  const checkRepliesMutation = useCheckCampaignRepliesMutation();
  const checkReplies = async () => {
    try {
      const { checkCampaignReplies: found } =
        await checkRepliesMutation.mutateAsync({ campaignId });
      await queryClient.invalidateQueries({ queryKey: campaignKey });
      toast.success(
        found > 0
          ? `${found} new ${found === 1 ? "reply" : "replies"} found`
          : "No new replies",
      );
    } catch {
      toast.error("Could not check for replies right now");
    }
  };

  const content = useMemo<CampaignContent>(
    () =>
      campaign
        ? {
            name: campaign.name,
            fromAddress: campaign.fromAddress,
            replyTo: campaign.replyTo ?? "",
            subject: campaign.subject,
            html: campaign.html,
            text: campaign.text,
          }
        : EMPTY_CONTENT,
    [campaign],
  );

  const recipients = useMemo<Recipient[]>(
    () =>
      (campaign?.emailRecipientsByCampaignId.nodes ?? [])
        .flatMap((node) => (node ? [toRecipient(node)] : []))
        .sort((a, b) => a.createdAt.localeCompare(b.createdAt)),
    [campaign],
  );
  const summary = useMemo(() => summarizeRecipients(recipients), [recipients]);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [savingReplyId, setSavingReplyId] = useState<string | null>(null);

  const deleteMutation = useDeleteEmailCampaignMutation();
  const updateRecipientMutation = useUpdateEmailRecipientMutation();

  const refresh = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: campaignKey });
    queryClient.invalidateQueries({
      queryKey: useEmailCampaignsQuery.getKey({
        organizationId: organizationId ?? "",
      }),
    });
  }, [queryClient, campaignKey, organizationId]);

  const toggleReplied = useCallback(
    async (recipient: Recipient) => {
      setSavingReplyId(recipient.id);
      try {
        await updateRecipientMutation.mutateAsync({
          input: {
            rowId: recipient.id,
            patch: { repliedAt: recipient.repliedAt ? null : new Date() },
          },
        });
        refresh();
      } catch {
        toast.error("Could not update the reply. Try again.");
      } finally {
        setSavingReplyId(null);
      }
    },
    [updateRecipientMutation, refresh],
  );

  const deleteCampaign = async () => {
    try {
      await deleteMutation.mutateAsync({ input: { rowId: campaignId } });
      toast.success("Campaign deleted");
      setDeleteOpen(false);
      queryClient.invalidateQueries({
        queryKey: useEmailCampaignsQuery.getKey({
          organizationId: organizationId ?? "",
        }),
      });
      navigate({
        to: "/@{$workspaceSlug}/campaigns",
        params: { workspaceSlug },
      });
    } catch {
      toast.error("Could not delete the campaign. Try again.");
    }
  };

  const backLink = (
    <BackLink to="/@{$workspaceSlug}/campaigns" params={{ workspaceSlug }}>
      Campaigns
    </BackLink>
  );

  if (isLoading) {
    return (
      <PageContainer>
        <LoadingState label="Loading campaign" />
      </PageContainer>
    );
  }

  if (!campaign) {
    return (
      <PageContainer>
        <PageHeader back={backLink} title="Campaign" />
        <EmptyState
          icon={MailIcon}
          title="Campaign not found"
          description="It may have been deleted, or the link is out of date."
          action={
            <Link
              to="/@{$workspaceSlug}/campaigns"
              params={{ workspaceSlug }}
              className={buttonVariants({ variant: "outline" })}
            >
              Back to campaigns
            </Link>
          }
        />
      </PageContainer>
    );
  }

  const stats = [
    { label: "Recipients", value: summary.total },
    { label: "Sent", value: summary.sent },
    {
      label: "Delivered",
      value: summary.delivered,
      sub: formatRate(rate(summary.delivered, summary.sent)),
    },
    {
      label: "Opened",
      value: summary.opened,
      sub: formatRate(rate(summary.opened, summary.delivered)),
    },
    {
      label: "Replied",
      value: summary.replied,
      sub: formatRate(rate(summary.replied, summary.delivered)),
    },
    {
      label: "Bounced",
      value: summary.bounced,
      sub: formatRate(rate(summary.bounced, summary.sent)),
    },
  ];

  return (
    <PageContainer width="wide">
      <PageHeader
        back={backLink}
        title={campaign.name}
        badge={<StatusBadge status={campaign.status} />}
        description={
          campaign.sentAt
            ? `Sent ${formatSentDate(campaign.sentAt)}`
            : "Never sent"
        }
        actions={
          <div className="flex flex-wrap gap-2">
            {unsent && (
              <Button
                variant="ghost"
                onClick={() => setDeleteOpen(true)}
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2Icon />
                Delete
              </Button>
            )}
            {!unsent && replyTracking && (
              <Button
                variant="outline"
                onClick={() => void checkReplies()}
                disabled={checkRepliesMutation.isPending}
              >
                <MailCheckIcon />
                {checkRepliesMutation.isPending
                  ? "Checking..."
                  : "Check replies"}
              </Button>
            )}
          </div>
        }
      />

      <div className="space-y-4 md:space-y-6">
        {unsent && (
          <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm">
            Email is now written and sent in Herald, so this campaign can no
            longer be sent. To email these contacts, open a saved view in{" "}
            <Link
              to="/@{$workspaceSlug}/people"
              params={{ workspaceSlug }}
              className="font-medium underline underline-offset-2"
            >
              People
            </Link>{" "}
            and select <strong>Email this view</strong>.
          </p>
        )}

        {summary.total > 0 && (
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {stats.map((stat) => (
                <StatCard
                  key={stat.label}
                  label={stat.label}
                  value={stat.value}
                  sub={stat.sub}
                />
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Delivered and bounced come from the receiving mail server. Opened
              counts when the email's images load, so it is approximate: some
              mail apps load images on their own and others block them.{" "}
              {replyTracking
                ? "Replies to the last 60 days of sends are picked up from your connected mailbox every 10 minutes."
                : "Mark replies by hand."}{" "}
              Location and device are not tracked.
            </p>
          </div>
        )}

        <CampaignEditor
          value={content}
          onChange={() => {}}
          onSubmit={() => {}}
          disabled
          domains={[]}
          previewVariables={recipients[0]?.variables ?? SAMPLE_VARIABLES}
          previewLabel={
            recipients[0]
              ? `the first recipient (${recipients[0].variables.fullName || recipients[0].email})`
              : "sample values"
          }
        />

        <SectionCard
          title={
            <>
              Recipients{" "}
              <span className="tabular font-normal text-muted-foreground">
                {summary.total}
              </span>
            </>
          }
          flush
        >
          {recipients.length === 0 ? (
            <EmptyState
              icon={MailIcon}
              title="No recipients"
              description="This campaign was never sent to anyone."
            />
          ) : (
            <RecipientsTable
              recipients={recipients}
              workspaceSlug={workspaceSlug}
              editable={false}
              savingReplyId={savingReplyId}
              onToggleReplied={toggleReplied}
              onRemove={() => {}}
            />
          )}
        </SectionCard>
      </div>

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title={`Delete campaign "${campaign.name}"?`}
        description="This permanently deletes the unsent campaign and its recipient list. This action cannot be undone."
        confirmLabel="Delete campaign"
        closeOnConfirm={false}
        loading={deleteMutation.isPending}
        loadingLabel="Deleting..."
        onConfirm={() => void deleteCampaign()}
      />
    </PageContainer>
  );
};

export const Route = createFileRoute(
  "/_app/@{$workspaceSlug}/campaigns/$campaignId",
)({
  staticData: { title: "Campaign" },
  component: CampaignPage,
});
