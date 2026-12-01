import { useQueryClient } from "@tanstack/react-query";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { MailIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import BackLink from "@/components/core/BackLink";
import EmptyState from "@/components/core/EmptyState";
import MobileActionBar from "@/components/core/MobileActionBar";
import PageContainer from "@/components/core/PageContainer";
import PageHeader from "@/components/core/PageHeader";
import { Button, buttonVariants } from "@/components/ui/button";
import CampaignEditor, {
  CAMPAIGN_FORM_ID,
} from "@/features/campaigns/components/CampaignEditor";
import { SAMPLE_VARIABLES } from "@/features/campaigns/mergeTags";
import { EMPTY_CONTENT } from "@/features/campaigns/types";
import {
  useCreateEmailCampaignMutation,
  useEmailCampaignsQuery,
  useEmailSendingQuery,
} from "@/generated/graphql";

import type { CampaignContent } from "@/features/campaigns/types";

const NewCampaignPage = () => {
  const { organizationId } = Route.useRouteContext();
  const { workspaceSlug } = Route.useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [content, setContent] = useState<CampaignContent>(EMPTY_CONTENT);
  const createMutation = useCreateEmailCampaignMutation();

  const { data: sendingData } = useEmailSendingQuery(
    { organizationId: organizationId ?? "" },
    { enabled: !!organizationId },
  );

  const canSave =
    !!content.name.trim() &&
    !!content.fromAddress.trim() &&
    !!content.subject.trim() &&
    !createMutation.isPending;

  const handleSave = async () => {
    if (!canSave || !organizationId) return;

    try {
      const result = await createMutation.mutateAsync({
        input: {
          emailCampaign: {
            organizationId,
            name: content.name.trim(),
            fromAddress: content.fromAddress.trim(),
            replyTo: content.replyTo.trim() || null,
            subject: content.subject.trim(),
            html: content.html,
            text: content.text,
          },
        },
      });
      queryClient.invalidateQueries({
        queryKey: useEmailCampaignsQuery.getKey({ organizationId }),
      });
      toast.success("Campaign saved");

      const campaignId = result.createEmailCampaign?.emailCampaign?.rowId;
      if (campaignId) {
        navigate({
          to: "/@{$workspaceSlug}/campaigns/$campaignId",
          params: { workspaceSlug, campaignId },
        });
      }
    } catch {
      toast.error("Could not save the campaign. Try again.");
    }
  };

  if (!organizationId) {
    return (
      <PageContainer>
        <EmptyState
          icon={MailIcon}
          title="No workspace selected"
          description="Select a workspace to create campaigns."
        />
      </PageContainer>
    );
  }

  const cancelLinkProps = {
    to: "/@{$workspaceSlug}/campaigns",
    params: { workspaceSlug },
  } as const;
  const saveLabel = createMutation.isPending ? "Saving..." : "Save draft";

  return (
    <PageContainer width="wide">
      <PageHeader
        back={<BackLink {...cancelLinkProps}>Campaigns</BackLink>}
        title="New campaign"
        description="Write the message, save it as a draft, then add recipients"
        actions={
          <div className="hidden md:flex md:flex-wrap md:gap-2">
            <Link
              {...cancelLinkProps}
              className={buttonVariants({ variant: "outline" })}
            >
              Cancel
            </Link>
            <Button type="submit" form={CAMPAIGN_FORM_ID} disabled={!canSave}>
              {saveLabel}
            </Button>
          </div>
        }
      />

      <CampaignEditor
        value={content}
        onChange={setContent}
        onSubmit={handleSave}
        domains={sendingData?.emailSending.domains ?? []}
        previewVariables={SAMPLE_VARIABLES}
        previewLabel="sample values"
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
          form={CAMPAIGN_FORM_ID}
          disabled={!canSave}
          className="flex-1"
        >
          {saveLabel}
        </Button>
      </MobileActionBar>
    </PageContainer>
  );
};

export const Route = createFileRoute("/_app/@{$workspaceSlug}/campaigns/new")({
  staticData: { title: "New campaign" },
  component: NewCampaignPage,
});
