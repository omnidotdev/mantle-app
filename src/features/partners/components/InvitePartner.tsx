import { Input } from "@omnidotdev/thornberry/input";
import { useQueryClient } from "@tanstack/react-query";
import { CopyIcon, LinkIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import { inviteLink } from "@/features/partners/applications";
import { AdminOnly } from "@/features/partners/components/Labels";
import { useInvitePartnerMutation } from "@/generated/graphql";
import { partnerErrorMessage } from "@/lib/graphql/errors";

import type { FormEvent } from "react";

/** How partners are paid unless the owner says otherwise */
export const DEFAULT_PAYOUT_METHOD = "Zelle";

const EMPTY = { name: "", email: "", payoutMethod: DEFAULT_PAYOUT_METHOD };

const FIELDS = [
  { key: "name", label: "Name", type: "text", maxLength: 200 },
  { key: "email", label: "Email", type: "email", maxLength: 254 },
  { key: "payoutMethod", label: "Paid by", type: "text", maxLength: 60 },
] as const;

/**
 * Invite one person to the program: makes a link for the owner to send
 * themselves. They sign in with it and send their own details, which then
 * wait in Applications. Nothing is sent from here
 */
const InvitePartner = ({
  organizationId,
  programId,
  dashboardUrl,
}: {
  organizationId: string;
  programId: string;
  /** The program's partner site, where the link opens */
  dashboardUrl: string;
}) => {
  const queryClient = useQueryClient();
  const invite = useInvitePartnerMutation();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(EMPTY);
  const [link, setLink] = useState<string | null>(null);

  const ready = Object.values(draft).every((value) => value.trim());

  const copy = async () => {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      toast.success("Link copied");
    } catch {
      toast.error("Could not copy the link");
    }
  };

  const submit = async () => {
    if (!ready || invite.isPending) return;
    try {
      const { invitePartner } = await invite.mutateAsync({
        input: { organizationId, programId, ...draft },
      });
      const inviteId = invitePartner?.partnerApplication?.rowId;
      if (inviteId) setLink(inviteLink(dashboardUrl, inviteId));
      await queryClient.invalidateQueries({
        queryKey: ["PartnerApplications"],
      });
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not make the invite. Try again."),
      );
    }
  };

  return (
    <>
      <Button
        variant="outline"
        onClick={() => {
          setDraft(EMPTY);
          setLink(null);
          setOpen(true);
        }}
      >
        <LinkIcon />
        Invite partner
      </Button>

      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title={link ? "Send them this link" : "Invite a partner"}
        badge={<AdminOnly />}
        description={
          link
            ? "It works for 14 days. Once they send their details, approve them in Applications."
            : "You get a link to send them. They sign in with an Omni account and fill in their own legal name and code. Nothing is sent from here."
        }
        confirmLabel={link ? "Copy link" : "Make link"}
        variant="default"
        closeOnConfirm={false}
        loading={invite.isPending}
        loadingLabel="Making link"
        confirmDisabled={!ready}
        onConfirm={link ? copy : submit}
        className="max-w-md"
      >
        {link ? (
          <div className="flex items-center gap-2 rounded-md bg-muted px-3 py-2">
            <CopyIcon className="size-4 shrink-0 text-muted-foreground" />
            <code className="min-w-0 font-mono text-xs break-all">{link}</code>
          </div>
        ) : (
          <form
            method="post"
            className="space-y-3"
            onSubmit={(e: FormEvent<HTMLFormElement>) => {
              e.preventDefault();
              submit();
            }}
          >
            {FIELDS.map(({ key, label, ...input }) => (
              <div key={key} className="space-y-1.5">
                <label
                  htmlFor={`invite-${key}`}
                  className="text-sm font-medium"
                >
                  {label}
                </label>
                <Input
                  id={`invite-${key}`}
                  value={draft[key]}
                  onChange={(e) =>
                    setDraft({ ...draft, [key]: e.target.value })
                  }
                  autoComplete="off"
                  disabled={invite.isPending}
                  {...input}
                />
              </div>
            ))}
            {/* Lets Enter submit; the dialog's own button is outside the form */}
            <button type="submit" hidden />
          </form>
        )}
      </ConfirmDialog>
    </>
  );
};

export default InvitePartner;
