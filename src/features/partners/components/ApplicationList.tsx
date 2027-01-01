import { CheckIcon, CopyIcon, LinkIcon, Trash2Icon, XIcon } from "lucide-react";

import StatusBadge from "@/components/core/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  APPLICATION_STATUS_LABELS,
  applicationDate,
  channelLink,
  inviteExpired,
} from "@/features/partners/applications";

import type { ReactNode } from "react";
import type { ApplicationStatus } from "@/features/partners/applications";
import type { PartnerApplicationFieldsFragment } from "@/generated/graphql";

type Application = PartnerApplicationFieldsFragment;

interface ApplicationListProps {
  applications: Application[];
  /** Owners and admins approve, decline, and delete; members only read */
  canManage: boolean;
  /** A link to the partner an approved application became */
  partnerLink: (partnerId: string) => ReactNode;
  /** Copy an open invite's link */
  onCopyLink: (application: Application) => void;
  /**
   * Invite an applicant, or renew an invite. Null when the program has no
   * partner site for a link to open
   */
  onInvite: ((application: Application) => void) | null;
  onApprove: (application: Application) => void;
  onDecline: (application: Application) => void;
  onDelete: (application: Application) => void;
}

const STATUS_TONES = {
  invited: "neutral",
  new: "info",
  approved: "success",
  declined: "neutral",
} as const satisfies Record<ApplicationStatus, string>;

const ApplicationStatusBadge = ({
  status,
  expired,
}: {
  status: string;
  expired: boolean;
}) => (
  <StatusBadge
    status={status}
    label={
      expired
        ? "Invite expired"
        : (APPLICATION_STATUS_LABELS[status as ApplicationStatus] ?? "Unknown")
    }
    tone={STATUS_TONES[status as ApplicationStatus] ?? "neutral"}
  />
);

/** Where an applicant posts: web addresses as links, anything else as text */
const Channels = ({ channels }: { channels: (string | null)[] }) => {
  const list = channels.flatMap((c) => (c?.trim() ? [c.trim()] : []));
  if (!list.length) return null;

  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
      {list.map((channel) => {
        const link = channelLink(channel);

        return (
          <li key={channel} className="max-w-full min-w-0 truncate">
            {link ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-primary-600 underline-offset-2 hover:underline dark:text-primary-300"
              >
                {link.label}
              </a>
            ) : (
              <span className="text-muted-foreground">{channel}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
};

/**
 * Applications from people who want to join the partner program, each with
 * what they told you. New ones can be approved or declined by owners and
 * admins; any that is not approved can be deleted as spam
 */
const ApplicationList = ({
  applications,
  canManage,
  partnerLink,
  onCopyLink,
  onInvite,
  onApprove,
  onDecline,
  onDelete,
}: ApplicationListProps) => (
  <ul className="divide-y divide-border">
    {applications.map((application) => {
      const date = applicationDate(application.createdAt);
      const isNew = application.status === "new";
      const isInvite = application.status === "invited";
      const expired = inviteExpired(application);
      const expires = applicationDate(application.expiresAt);
      const details = [
        application.audienceSize?.trim()
          ? `Audience: ${application.audienceSize.trim()}`
          : null,
        application.source?.trim() ? `Via ${application.source.trim()}` : null,
        date
          ? `${isInvite || application.confirmedAt ? "Invited" : "Applied"} ${date}`
          : null,
        isInvite && !expired && expires ? `Link works until ${expires}` : null,
      ].filter(Boolean);

      return (
        <li
          key={application.rowId}
          className="space-y-3 px-4 py-4 sm:px-5"
          aria-label={`Application from ${application.name}`}
        >
          <div className="flex flex-wrap items-start gap-x-4 gap-y-2">
            <div className="min-w-0 flex-1 space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold">{application.name}</p>
                <ApplicationStatusBadge
                  status={application.status}
                  expired={expired}
                />
              </div>
              <p className="truncate text-sm text-muted-foreground">
                <a
                  href={`mailto:${application.email}`}
                  className="underline-offset-2 hover:underline"
                >
                  {application.email}
                </a>
              </p>
            </div>

            {canManage && (
              <div className="flex flex-wrap items-center gap-2">
                {isInvite && !expired && onInvite && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onCopyLink(application)}
                  >
                    <CopyIcon />
                    Copy link
                  </Button>
                )}
                {onInvite &&
                  (expired || (isNew && !application.confirmedAt)) && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onInvite(application)}
                    >
                      <LinkIcon />
                      {expired ? "Renew link" : "Invite"}
                    </Button>
                  )}
                {isNew && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onDecline(application)}
                    >
                      <XIcon />
                      Decline
                    </Button>
                    <Button
                      variant="solid"
                      size="sm"
                      onClick={() => onApprove(application)}
                    >
                      <CheckIcon />
                      Approve
                    </Button>
                  </>
                )}
                {application.status !== "approved" && (
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={
                      isInvite
                        ? `Cancel the invite to ${application.name}`
                        : `Delete the application from ${application.name}`
                    }
                    onClick={() => onDelete(application)}
                  >
                    <Trash2Icon />
                  </Button>
                )}
              </div>
            )}
          </div>

          <Channels channels={application.channels} />

          {application.confirmedAt && (
            <div className="space-y-1 text-sm">
              {application.invitedEmail && (
                <p className="font-medium text-destructive">
                  You invited {application.invitedEmail}, but they signed in as{" "}
                  {application.email}. Check it's the same person.
                </p>
              )}
              <p>
                Wants the code{" "}
                <span className="font-mono font-semibold">
                  {application.wantedCode}
                </span>
                {application.payoutMethod &&
                  ` and can be paid by ${application.payoutMethod}`}
                .
              </p>
              <p className="text-muted-foreground">
                Signed in with this email, and says they are 18 or older and a
                US taxpayer.
              </p>
            </div>
          )}

          {application.message?.trim() && (
            <p className="text-sm whitespace-pre-line">
              {application.message.trim()}
            </p>
          )}

          {(details.length > 0 ||
            (application.status === "approved" && application.partnerId)) && (
            <p className="text-xs text-muted-foreground">
              {details.join(" · ")}
              {application.status === "approved" && application.partnerId && (
                <>
                  {details.length > 0 && " · "}
                  {partnerLink(application.partnerId)}
                </>
              )}
            </p>
          )}
        </li>
      );
    })}
  </ul>
);

export default ApplicationList;
