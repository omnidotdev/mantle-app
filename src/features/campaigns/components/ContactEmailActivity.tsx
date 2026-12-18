import { Link } from "@tanstack/react-router";

import SectionCard from "@/components/core/SectionCard";
import { RecipientStateBadge } from "@/features/campaigns/components/RecipientsTable";
import { heraldCopyStatus } from "@/features/campaigns/recipients";
import { formatDateTime } from "@/features/campaigns/types";
import HeraldLink from "@/features/herald/components/HeraldLink";
import {
  useEmailRecipientsByPersonQuery,
  useHeraldEmailActivityQuery,
} from "@/generated/graphql";

import type { ReactNode } from "react";

interface ContactEmailActivityProps {
  personId: string;
  organizationId: string;
  workspaceSlug: string;
}

/** One email to the contact, from a Herald broadcast or a Mantle campaign */
interface EmailRow {
  key: string;
  title: ReactNode;
  subject: string | null;
  email: string;
  status: string;
  error?: string | null;
  sentAt: string | null;
  openedAt: string | null;
  openCount: number;
  repliedAt: string | null;
}

/**
 * Email the contact was sent, newest first, with how each message did: Herald
 * broadcasts (read live from Herald, which owns sending) and campaigns sent
 * from Mantle before email moved to Herald
 */
const ContactEmailActivity = ({
  personId,
  organizationId,
  workspaceSlug,
}: ContactEmailActivityProps) => {
  const campaigns = useEmailRecipientsByPersonQuery(
    { personId },
    { enabled: !!personId },
  );
  const herald = useHeraldEmailActivityQuery(
    { organizationId, personId, first: 100 },
    { enabled: !!personId && !!organizationId },
  );

  const fromHerald: EmailRow[] = (
    herald.data?.heraldEmailActivity.copies ?? []
  ).map((copy) => ({
    key: `herald:${copy.messageId}`,
    title: copy.broadcastName ?? "Herald email",
    subject: copy.subject,
    email: copy.email,
    status: heraldCopyStatus(copy.state),
    sentAt: copy.sentAt,
    openedAt: copy.openedAt ?? null,
    openCount: copy.openCount,
    repliedAt: copy.repliedAt ?? null,
  }));
  const fromCampaigns: EmailRow[] = (
    campaigns.data?.emailRecipients?.nodes ?? []
  )
    .flatMap((node) => (node ? [node] : []))
    .map((row) => ({
      key: row.rowId,
      title: (
        <Link
          to="/@{$workspaceSlug}/campaigns/$campaignId"
          params={{ workspaceSlug, campaignId: row.campaignId }}
          className="hover:underline"
        >
          {row.campaign?.name ?? "Campaign"}
        </Link>
      ),
      subject: row.campaign?.subject ?? null,
      email: row.email,
      status: row.status,
      error: row.error,
      sentAt: row.sentAt ?? null,
      openedAt: row.openedAt ?? null,
      openCount: row.openCount,
      repliedAt: row.repliedAt ?? null,
    }));
  const rows = [...fromHerald, ...fromCampaigns].sort((a, b) =>
    (b.sentAt ?? "").localeCompare(a.sentAt ?? ""),
  );
  const isLoading = campaigns.isLoading || herald.isLoading;

  return (
    <SectionCard title="Email activity" flush>
      {!!herald.error && (
        <p className="px-4 pt-3 text-xs text-muted-foreground sm:px-5">
          Couldn't load email sent from <HeraldLink />. Refresh to try
          again.
        </p>
      )}
      {isLoading ? null : rows.length === 0 ? (
        <p className="px-4 py-6 text-sm text-muted-foreground sm:px-5">
          No email sent to this contact yet.
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {rows.map((row) => {
            const times = [
              row.sentAt && `Sent ${formatDateTime(row.sentAt)}`,
              row.openedAt &&
                `Opened ${formatDateTime(row.openedAt)}${row.openCount > 1 ? ` (${row.openCount}x)` : ""}`,
              row.repliedAt && `Replied ${formatDateTime(row.repliedAt)}`,
            ].filter(Boolean);

            return (
              <li
                key={row.key}
                className="flex items-start justify-between gap-3 px-4 py-3 sm:px-5"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{row.title}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {row.subject}
                    {row.subject && " · "}
                    {row.email}
                  </p>
                  {times.length > 0 && (
                    <p className="tabular mt-0.5 text-xs text-muted-foreground">
                      {times.join(" · ")}
                    </p>
                  )}
                </div>
                <RecipientStateBadge recipient={row} />
              </li>
            );
          })}
        </ul>
      )}
    </SectionCard>
  );
};

export default ContactEmailActivity;
