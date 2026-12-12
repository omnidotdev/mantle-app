import { MailIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  heraldOutreachUrl,
  startHeraldEmailError,
} from "@/features/herald/heraldLinks";
import {
  useEmailSendingQuery,
  useStartHeraldEmailMutation,
} from "@/generated/graphql";
import { graphqlErrorCode } from "@/lib/graphql/errors";

interface EmailInHeraldButtonProps {
  organizationId: string;
  workspaceSlug: string;
  /** The saved contact view to email, or null for every contact */
  viewId: string | null;
  /** Why it can't be used right now (shown as its hint), or null */
  blockedReason?: string | null;
  label?: string;
}

/**
 * Write an email to a saved view's contacts (or all of them) in Herald, which
 * owns composing and sending: Mantle gets the Herald audience that reads the
 * view and opens Herald's outreach editor on it. Shown once Herald is connected
 */
const EmailInHeraldButton = ({
  organizationId,
  workspaceSlug,
  viewId,
  blockedReason = null,
  label = "Email in Herald",
}: EmailInHeraldButtonProps) => {
  const sending = useEmailSendingQuery(
    { organizationId },
    { enabled: !!organizationId },
  );
  const start = useStartHeraldEmailMutation();

  if (!sending.data?.emailSending.connected) return null;

  const open = () => {
    // open the tab now, inside the click, so the browser doesn't block it
    const tab = window.open("", "_blank");
    start.mutate(
      { organizationId, savedViewId: viewId },
      {
        onSuccess: ({ startHeraldEmail }) => {
          const url = heraldOutreachUrl(
            workspaceSlug,
            startHeraldEmail.audienceId,
          );
          if (tab) {
            tab.opener = null;
            tab.location.href = url;
          } else window.location.assign(url);
        },
        onError: (err) => {
          tab?.close();
          toast.error(startHeraldEmailError(graphqlErrorCode(err)));
        },
      },
    );
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={open}
      disabled={start.isPending || !!blockedReason}
      title={blockedReason ?? "Write the email in Herald"}
    >
      <MailIcon />
      {start.isPending ? "Opening Herald..." : label}
    </Button>
  );
};

export default EmailInHeraldButton;
