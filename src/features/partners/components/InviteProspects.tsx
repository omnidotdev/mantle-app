import { UserPlusIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import HeraldLink from "@/features/herald/components/HeraldLink";
import { heraldOutreachUrl } from "@/features/herald/heraldLinks";
import { AdminOnly } from "@/features/partners/components/Labels";
import { PROSPECT_TAG } from "@/features/partners/prospects";
import {
  useEmailSendingQuery,
  usePreparePartnerInviteMutation,
} from "@/generated/graphql";
import { partnerErrorMessage } from "@/lib/graphql/errors";

/**
 * Invite partner prospects through Herald: Mantle readies the "Partner
 * prospects" view (contacts tagged partner prospect), its Herald audience and
 * a "Partner invite" template, then opens Herald on that audience. The owner
 * writes and sends the campaign in Herald; nothing is sent from here
 */
const InviteProspects = ({
  organizationId,
  workspaceSlug,
}: {
  organizationId: string;
  workspaceSlug: string;
}) => {
  const [open, setOpen] = useState(false);
  const prepare = usePreparePartnerInviteMutation();
  const { data: sendingData } = useEmailSendingQuery(
    { organizationId },
    { enabled: open },
  );
  const notConnected = sendingData
    ? !sendingData.emailSending.connected
    : false;

  const handleConfirm = () => {
    // Open the tab inside the click, so the browser does not block it
    const tab = window.open("", "_blank");
    prepare.mutate(
      { organizationId },
      {
        onSuccess: ({ preparePartnerInvite }) => {
          const url = heraldOutreachUrl(
            workspaceSlug,
            preparePartnerInvite.audienceId,
          );
          if (tab) {
            tab.opener = null;
            tab.location.href = url;
          } else window.location.assign(url);
          if (preparePartnerInvite.templateCreated)
            toast.success("The Partner invite template is ready in Herald");
          setOpen(false);
        },
        onError: (err) => {
          tab?.close();
          toast.error(
            partnerErrorMessage(err, "Could not open Herald. Try again."),
          );
        },
      },
    );
  };

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        <UserPlusIcon />
        Invite prospects
      </Button>

      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Invite partner prospects from Herald?"
        badge={<AdminOnly />}
        description={`Tag the contacts you want to invite "${PROSPECT_TAG}" on People. This readies a Partner prospects audience and a Partner invite template in Herald, then opens Herald.`}
        confirmLabel="Open Herald"
        variant="default"
        closeOnConfirm={false}
        loading={prepare.isPending}
        loadingLabel="Opening Herald"
        confirmDisabled={notConnected}
        onConfirm={handleConfirm}
        className="max-w-md"
      >
        <p className="text-sm text-muted-foreground">
          {notConnected ? (
            <>
              Connect <HeraldLink page="settings" /> in Settings first.
            </>
          ) : (
            <>
              Nothing is sent from Mantle: you write and send the campaign in{" "}
              <HeraldLink page="broadcasts" />.
            </>
          )}
        </p>
      </ConfirmDialog>
    </>
  );
};

export default InviteProspects;
