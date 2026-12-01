import { toVariables } from "@/features/campaigns/mergeTags";

import type { MergeVariables } from "@/features/campaigns/mergeTags";
import type { EmailCampaignQuery } from "@/generated/graphql";

/** A campaign's lifecycle; every status but `draft` is set by the API */
export type CampaignStatus = "draft" | "scheduled" | "sending" | "sent";

export interface CampaignContent {
  name: string;
  fromAddress: string;
  replyTo: string;
  subject: string;
  html: string;
  text: string;
}

export interface Recipient {
  id: string;
  personId: string | null;
  email: string;
  variables: MergeVariables;
  status: string;
  error: string | null;
  sentAt: string | null;
  deliveredAt: string | null;
  openedAt: string | null;
  openCount: number;
  repliedAt: string | null;
  createdAt: string;
}

type RecipientNode = NonNullable<
  NonNullable<
    EmailCampaignQuery["emailCampaign"]
  >["emailRecipientsByCampaignId"]["nodes"][number]
>;

export const toRecipient = (node: RecipientNode): Recipient => ({
  id: node.rowId,
  personId: node.personId,
  email: node.email,
  variables: toVariables(node.variables),
  status: node.status,
  error: node.error,
  sentAt: node.sentAt,
  deliveredAt: node.deliveredAt,
  openedAt: node.openedAt,
  openCount: node.openCount,
  repliedAt: node.repliedAt,
  createdAt: node.createdAt ?? "",
});

export const EMPTY_CONTENT: CampaignContent = {
  name: "",
  fromAddress: "",
  replyTo: "",
  subject: "",
  html: "",
  text: "",
};

/** A timestamp as a short date and time (e.g. "Nov 24, 4:00 PM") */
export const formatDateTime = (iso: string): string =>
  new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

/** A timestamp as a date (e.g. "Nov 24, 2026") */
export const formatSentDate = (iso: string): string =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

/** A send time with the viewer's time zone, e.g. "Tue, Dec 1, 1:11 PM CST" */
export const formatSendTime = (iso: string): string =>
  new Date(iso).toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });
