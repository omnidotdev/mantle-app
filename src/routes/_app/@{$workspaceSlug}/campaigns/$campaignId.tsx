import { useQueryClient } from "@tanstack/react-query";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  FlaskConicalIcon,
  MailCheckIcon,
  MailIcon,
  SendIcon,
  Trash2Icon,
  UserPlusIcon,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import BackLink from "@/components/core/BackLink";
import EmptyState from "@/components/core/EmptyState";
import LoadingState from "@/components/core/LoadingState";
import MobileActionBar from "@/components/core/MobileActionBar";
import PageContainer from "@/components/core/PageContainer";
import PageHeader from "@/components/core/PageHeader";
import SectionCard from "@/components/core/SectionCard";
import StatCard from "@/components/core/StatCard";
import StatusBadge from "@/components/core/StatusBadge";
import { Button, buttonVariants } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import AddRecipientsDialog from "@/features/campaigns/components/AddRecipientsDialog";
import CampaignEditor, {
  CAMPAIGN_FORM_ID,
} from "@/features/campaigns/components/CampaignEditor";
import RecipientsTable from "@/features/campaigns/components/RecipientsTable";
import SendCampaignDialog from "@/features/campaigns/components/SendCampaignDialog";
import SendTestDialog from "@/features/campaigns/components/SendTestDialog";
import { SAMPLE_VARIABLES } from "@/features/campaigns/mergeTags";
import {
  formatRate,
  rate,
  summarizeRecipients,
} from "@/features/campaigns/recipients";
import {
  EMPTY_CONTENT,
  formatSendTime,
  formatSentDate,
  toRecipient,
} from "@/features/campaigns/types";
import {
  useCancelScheduledEmailCampaignMutation,
  useCheckCampaignRepliesMutation,
  useDeleteEmailCampaignMutation,
  useDeleteEmailRecipientMutation,
  useEmailCampaignQuery,
  useEmailCampaignsQuery,
  useEmailSendingQuery,
  useSendEmailCampaignMutation,
  useUpdateEmailCampaignMutation,
  useUpdateEmailRecipientMutation,
} from "@/generated/graphql";

import type { CampaignContent, Recipient } from "@/features/campaigns/types";

const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`;

const sameContent = (a: CampaignContent, b: CampaignContent) =>
  (Object.keys(a) as (keyof CampaignContent)[]).every(
    (key) => a[key] === b[key],
  );

const CampaignPage = () => {
  const { organizationId, session } = Route.useRouteContext();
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
  // A scheduled campaign has not gone out, so it stays editable like a draft
  const isScheduled = campaign?.status === "scheduled";
  const isDraft = campaign?.status === "draft" || isScheduled;
  const connected = sendingData?.emailSending.connected ?? false;
  const domains = sendingData?.emailSending.domains ?? [];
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

  const saved = useMemo<CampaignContent>(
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

  const [content, setContent] = useState<CampaignContent>(EMPTY_CONTENT);
  const [loadedId, setLoadedId] = useState<string | null>(null);

  // Load the stored message once per campaign, so a refetch never wipes edits
  useEffect(() => {
    if (campaign && loadedId !== campaign.rowId) {
      setContent(saved);
      setLoadedId(campaign.rowId);
    }
  }, [campaign, saved, loadedId]);

  const recipients = useMemo<Recipient[]>(
    () =>
      (campaign?.emailRecipientsByCampaignId.nodes ?? [])
        .flatMap((node) => (node ? [toRecipient(node)] : []))
        .sort((a, b) => a.createdAt.localeCompare(b.createdAt)),
    [campaign],
  );
  const summary = useMemo(() => summarizeRecipients(recipients), [recipients]);
  const existingPersonIds = useMemo(
    () => new Set(recipients.flatMap((r) => (r.personId ? [r.personId] : []))),
    [recipients],
  );

  const [addOpen, setAddOpen] = useState(false);
  const [testOpen, setTestOpen] = useState(false);
  const [sendOpen, setSendOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [removing, setRemoving] = useState<Recipient | null>(null);
  const [savingReplyId, setSavingReplyId] = useState<string | null>(null);

  const updateMutation = useUpdateEmailCampaignMutation();
  const deleteMutation = useDeleteEmailCampaignMutation();
  const sendMutation = useSendEmailCampaignMutation();
  const updateRecipientMutation = useUpdateEmailRecipientMutation();
  const deleteRecipientMutation = useDeleteEmailRecipientMutation();

  const refresh = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: campaignKey });
    queryClient.invalidateQueries({
      queryKey: useEmailCampaignsQuery.getKey({
        organizationId: organizationId ?? "",
      }),
    });
  }, [queryClient, campaignKey, organizationId]);

  const dirty = !!campaign && !sameContent(content, saved);
  const valid =
    !!content.name.trim() &&
    !!content.fromAddress.trim() &&
    !!content.subject.trim();

  /** Save the edited message; false when it could not be saved */
  const save = async (): Promise<boolean> => {
    if (!dirty) return true;
    if (!valid) {
      toast.error("Add a name, a from address, and a subject first");
      return false;
    }

    try {
      await updateMutation.mutateAsync({
        input: {
          rowId: campaignId,
          patch: {
            name: content.name.trim(),
            fromAddress: content.fromAddress.trim(),
            replyTo: content.replyTo.trim() || null,
            subject: content.subject.trim(),
            html: content.html,
            text: content.text,
          },
        },
      });
      await queryClient.invalidateQueries({ queryKey: campaignKey });
      return true;
    } catch {
      toast.error("Could not save the campaign. Try again.");
      return false;
    }
  };

  const handleSave = async () => {
    if (await save()) toast.success("Campaign saved");
  };

  // Tests and sends use the stored message, so save edits first
  const sendTest = async (email: string) => {
    if (!(await save())) return;

    try {
      const result = await sendMutation.mutateAsync({
        input: { campaignId, testEmail: email },
      });
      if (result.sendEmailCampaign.sent > 0) {
        toast.success(`Test sent to ${email}`);
        setTestOpen(false);
      } else {
        toast.error("The test could not be sent. Check the address.");
      }
    } catch {
      toast.error(
        "Could not send the test. Check the from address and try again.",
      );
    }
  };

  const cancelScheduleMutation = useCancelScheduledEmailCampaignMutation();
  const cancelSchedule = async () => {
    try {
      await cancelScheduleMutation.mutateAsync({ campaignId });
      toast.success("Schedule cancelled; the campaign is a draft again");
    } catch {
      toast.error("Could not cancel the schedule. Try again.");
    } finally {
      refresh();
    }
  };

  const sendCampaign = async (sendAt: string | null) => {
    if (!(await save())) {
      setSendOpen(false);
      return;
    }

    try {
      const result = await sendMutation.mutateAsync({
        input: { campaignId, sendAt: sendAt ? new Date(sendAt) : null },
      });
      const { sent, failed, scheduledAt } = result.sendEmailCampaign;
      if (scheduledAt) {
        toast.success(`Scheduled for ${formatSendTime(scheduledAt)}`);
      } else if (failed > 0) {
        toast.warning(
          `Sent to ${plural(sent, "recipient", "recipients")}, ${failed} could not be sent`,
        );
      } else {
        toast.success(`Sent to ${plural(sent, "recipient", "recipients")}`);
      }
    } catch {
      toast.error("Could not send the campaign. Try again.");
    } finally {
      setSendOpen(false);
      refresh();
    }
  };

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

  const removeRecipient = async () => {
    if (!removing) return;

    try {
      await deleteRecipientMutation.mutateAsync({
        input: { rowId: removing.id },
      });
      refresh();
      setRemoving(null);
    } catch {
      toast.error("Could not remove the recipient. Try again.");
    }
  };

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

  const busy = sendMutation.isPending || updateMutation.isPending;
  const canSend = connected && summary.pending > 0 && !busy;
  const previewRecipient = recipients[0];
  const sendLabel = `Send to ${plural(summary.pending, "recipient", "recipients")}`;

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
            : isScheduled && campaign.scheduledAt
              ? `Scheduled for ${formatSendTime(campaign.scheduledAt)}. Edits are saved into the scheduled send.`
              : "Draft: edit the message and recipients, then send"
        }
        actions={
          <div className="hidden md:flex md:flex-wrap md:gap-2">
            {isDraft && (
              <Button
                variant="ghost"
                onClick={() => setDeleteOpen(true)}
                disabled={busy}
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2Icon />
                Delete
              </Button>
            )}
            {isDraft && (
              <Button
                type="submit"
                form={CAMPAIGN_FORM_ID}
                variant="outline"
                disabled={!dirty || busy}
              >
                {updateMutation.isPending ? "Saving..." : "Save"}
              </Button>
            )}
            {!isDraft && replyTracking && (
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
            <Button
              variant="outline"
              onClick={() => setTestOpen(true)}
              disabled={!connected || busy}
            >
              <FlaskConicalIcon />
              Send test
            </Button>
            {isScheduled && (
              <Button
                variant="outline"
                onClick={() => void cancelSchedule()}
                disabled={cancelScheduleMutation.isPending}
              >
                Cancel schedule
              </Button>
            )}
            {isDraft && (
              <Button onClick={() => setSendOpen(true)} disabled={!canSend}>
                <SendIcon />
                {isScheduled ? "Reschedule or send" : sendLabel}
              </Button>
            )}
          </div>
        }
      />

      <div className="space-y-4 md:space-y-6">
        {!connected && sendingData && (
          <p className="rounded-xl border border-warning/30 bg-warning/10 px-4 py-3 text-sm">
            Email sending is not connected for this workspace yet. An owner or
            admin can connect it in{" "}
            <Link
              to="/@{$workspaceSlug}/settings"
              params={{ workspaceSlug }}
              className="font-medium underline underline-offset-2"
            >
              Settings
            </Link>
            .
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
                ? "Replies are picked up from your connected mailbox every 10 minutes."
                : "Connect a reply mailbox in Settings to mark replies automatically, or mark them by hand."}{" "}
              Location and device are not tracked, and test sends are not
              counted here.
            </p>
          </div>
        )}

        <CampaignEditor
          value={content}
          onChange={setContent}
          onSubmit={handleSave}
          disabled={!isDraft}
          domains={domains}
          previewVariables={previewRecipient?.variables ?? SAMPLE_VARIABLES}
          previewLabel={
            previewRecipient
              ? `the first recipient (${previewRecipient.variables.fullName || previewRecipient.email})`
              : "sample values until recipients are added"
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
          action={
            isDraft ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setAddOpen(true)}
              >
                <UserPlusIcon />
                Add contacts
              </Button>
            ) : undefined
          }
          flush
        >
          {recipients.length === 0 ? (
            <EmptyState
              icon={UserPlusIcon}
              title="No recipients yet"
              description="Add everyone in a saved view of contacts, such as a press list."
              action={
                isDraft ? (
                  <Button onClick={() => setAddOpen(true)}>
                    <UserPlusIcon />
                    Add contacts
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <RecipientsTable
              recipients={recipients}
              workspaceSlug={workspaceSlug}
              editable={isDraft}
              savingReplyId={savingReplyId}
              onToggleReplied={toggleReplied}
              onRemove={setRemoving}
            />
          )}
        </SectionCard>
      </div>

      <MobileActionBar>
        <Button
          variant="outline"
          onClick={() => setTestOpen(true)}
          disabled={!connected || busy}
        >
          Send test
        </Button>
        {isDraft && dirty ? (
          <Button
            type="submit"
            form={CAMPAIGN_FORM_ID}
            className="flex-1"
            disabled={busy}
          >
            {updateMutation.isPending ? "Saving..." : "Save"}
          </Button>
        ) : isDraft ? (
          <Button
            className="flex-1"
            onClick={() => setSendOpen(true)}
            disabled={!canSend}
          >
            {sendLabel}
          </Button>
        ) : null}
      </MobileActionBar>

      {organizationId && (
        <AddRecipientsDialog
          open={addOpen}
          onOpenChange={setAddOpen}
          organizationId={organizationId}
          campaignId={campaignId}
          existingPersonIds={existingPersonIds}
          onAdded={refresh}
        />
      )}

      <SendTestDialog
        open={testOpen}
        onOpenChange={setTestOpen}
        defaultEmail={session?.user.email ?? ""}
        sending={busy}
        onSend={(email) => void sendTest(email)}
      />

      <SendCampaignDialog
        open={sendOpen}
        onOpenChange={setSendOpen}
        campaignName={campaign.name}
        count={summary.pending}
        scheduledAt={campaign.scheduledAt ?? null}
        sending={busy}
        onSend={(sendAt) => void sendCampaign(sendAt)}
      />

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title={`Delete campaign "${campaign.name}"?`}
        description="This permanently deletes the draft and its recipient list. This action cannot be undone."
        confirmLabel="Delete campaign"
        closeOnConfirm={false}
        loading={deleteMutation.isPending}
        loadingLabel="Deleting..."
        onConfirm={() => void deleteCampaign()}
      />

      <ConfirmDialog
        open={!!removing}
        onOpenChange={(open) => {
          if (!open) setRemoving(null);
        }}
        title={`Remove ${removing?.variables.fullName || removing?.email || "recipient"}?`}
        description="They will not receive this campaign. You can add them again before sending."
        confirmLabel="Remove"
        closeOnConfirm={false}
        loading={deleteRecipientMutation.isPending}
        loadingLabel="Removing..."
        onConfirm={() => void removeRecipient()}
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
