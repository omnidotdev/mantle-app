import { Link } from "@tanstack/react-router";

import SectionCard from "@/components/core/SectionCard";
import { RecipientStateBadge } from "@/features/campaigns/components/RecipientsTable";
import { formatDateTime } from "@/features/campaigns/types";
import { useEmailRecipientsByPersonQuery } from "@/generated/graphql";

interface ContactEmailActivityProps {
  personId: string;
  workspaceSlug: string;
}

/** Campaigns a contact is on, newest first, with how each message did */
const ContactEmailActivity = ({
  personId,
  workspaceSlug,
}: ContactEmailActivityProps) => {
  const { data, isLoading } = useEmailRecipientsByPersonQuery(
    { personId },
    { enabled: !!personId },
  );

  const rows = (data?.emailRecipients?.nodes ?? [])
    .flatMap((node) => (node ? [node] : []))
    .sort((a, b) => (b.sentAt ?? "").localeCompare(a.sentAt ?? ""));

  return (
    <SectionCard title="Email activity" flush>
      {isLoading ? null : rows.length === 0 ? (
        <p className="px-4 py-6 text-sm text-muted-foreground sm:px-5">
          No campaigns include this contact yet.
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
                key={row.rowId}
                className="flex items-start justify-between gap-3 px-4 py-3 sm:px-5"
              >
                <div className="min-w-0">
                  <Link
                    to="/@{$workspaceSlug}/campaigns/$campaignId"
                    params={{ workspaceSlug, campaignId: row.campaignId }}
                    className="block truncate text-sm font-medium hover:underline"
                  >
                    {row.campaign?.name ?? "Campaign"}
                  </Link>
                  <p className="truncate text-xs text-muted-foreground">
                    {row.campaign?.subject}
                    {row.campaign?.subject && " · "}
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
