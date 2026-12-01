import {
  DialogBackdrop,
  DialogContent,
  DialogDescription,
  DialogPortal,
  DialogPositioner,
  DialogRoot,
  DialogTitle,
} from "@omnidotdev/thornberry/dialog";
import { Input } from "@omnidotdev/thornberry/input";
import { Label } from "@omnidotdev/thornberry/label";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

interface SendTestDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Address filled in when the dialog opens (the signed-in user's) */
  defaultEmail: string;
  sending: boolean;
  onSend: (email: string) => void;
}

const FORM_ID = "send-test-form";

/**
 * Ask where to send one preview copy of a campaign. The copy uses the first
 * recipient's merge values and is not recorded on the campaign
 */
const SendTestDialog = ({
  open,
  onOpenChange,
  defaultEmail,
  sending,
  onSend,
}: SendTestDialogProps) => {
  const [email, setEmail] = useState(defaultEmail);

  // Start from the default address each time the dialog opens
  useEffect(() => {
    if (open) setEmail(defaultEmail);
  }, [open, defaultEmail]);

  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  return (
    <DialogRoot
      open={open}
      onOpenChange={(details) => {
        if (sending) return;
        onOpenChange(details.open);
      }}
      lazyMount
      unmountOnExit
    >
      <DialogPortal>
        <DialogBackdrop />
        <DialogPositioner>
          <DialogContent className="max-w-sm">
            <div className="flex flex-col gap-1.5">
              <DialogTitle>Send a test</DialogTitle>
              <DialogDescription>
                Sends one copy, filled in with the first recipient's details.
                Nobody on the campaign receives it, and it is not counted on
                this campaign; find it in your Herald message log.
              </DialogDescription>
            </div>
            <form
              id={FORM_ID}
              method="post"
              className="space-y-1.5"
              onSubmit={(e) => {
                e.preventDefault();
                if (valid && !sending) onSend(email.trim());
              }}
            >
              <Label htmlFor="test-email">Send to</Label>
              <Input
                id="test-email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </form>
            <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
              <Button
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={sending}
              >
                Cancel
              </Button>
              <Button type="submit" form={FORM_ID} disabled={!valid || sending}>
                {sending ? "Sending..." : "Send test"}
              </Button>
            </div>
          </DialogContent>
        </DialogPositioner>
      </DialogPortal>
    </DialogRoot>
  );
};

export default SendTestDialog;
