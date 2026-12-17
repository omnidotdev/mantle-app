import { CheckIcon, Trash2Icon, XIcon } from "lucide-react";

import StatusBadge from "@/components/core/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  APPLICATION_STATUS_LABELS,
  applicationDate,
  channelLink,
} from "@/features/partners/applications";
import { AdminOnly } from "@/features/partners/components/Labels";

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
  onApprove: (application: Application) => void;
  onDecline: (application: Application) => void;
  onDelete: (application: Application) => void;
}

const STATUS_TONES = {
  new: "info",
  approved: "success",
  declined: "neutral",
} as const satisfies Record<ApplicationStatus, string>;

const ApplicationStatusBadge = ({ status }: { status: string }) => (
  <StatusBadge
    status={status}
    label={APPLICATION_STATUS_LABELS[status as ApplicationStatus] ?? "Unknown"}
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
  onApprove,
  onDecline,
  onDelete,
}: ApplicationListProps) => (
  <ul className="divide-y divide-border">
    {applications.map((application) => {
      const date = applicationDate(application.createdAt);
      const isNew = application.status === "new";
      const details = [
        application.audienceSize?.trim()
          ? `Audience: ${application.audienceSize.trim()}`
          : null,
        application.source?.trim() ? `Via ${application.source.trim()}` : null,
        date ? `Applied ${date}` : null,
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
                <ApplicationStatusBadge status={application.status} />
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
                <AdminOnly />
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
                    aria-label={`Delete the application from ${application.name}`}
                    onClick={() => onDelete(application)}
                  >
                    <Trash2Icon />
                  </Button>
                )}
              </div>
            )}
          </div>

          <Channels channels={application.channels} />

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
