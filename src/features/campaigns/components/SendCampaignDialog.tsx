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
import { SegmentedControl } from "@/components/ui/segmented-control";
import { formatSendTime } from "@/features/campaigns/types";

interface SendCampaignDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  campaignName: string;
  /** Recipients the send reaches */
  count: number;
  /** The current scheduled time, to prefill a reschedule */
  scheduledAt: string | null;
  sending: boolean;
  /** Send now (null) or at an ISO time */
  onSend: (sendAt: string | null) => void;
}

type When = "now" | "later";

/** `YYYY-MM-DDTHH:mm` in the viewer's time zone, for a datetime-local input */
const toLocalInput = (date: Date) => {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

/** The viewer's time zone abbreviation, e.g. "CST" */
const zoneName = () =>
  new Intl.DateTimeFormat("en-US", { timeZoneName: "short" })
    .formatToParts(new Date())
    .find((part) => part.type === "timeZoneName")?.value ?? "";

/**
 * Confirm a campaign send: right away, or at a chosen time in the viewer's
 * time zone. Sending can't be undone; a schedule can be cancelled until then
 */
const SendCampaignDialog = ({
  open,
  onOpenChange,
  campaignName,
  count,
  scheduledAt,
  sending,
  onSend,
}: SendCampaignDialogProps) => {
  const [when, setWhen] = useState<When>(scheduledAt ? "later" : "now");
  const [local, setLocal] = useState("");

  useEffect(() => {
    if (!open) return;
    setWhen(scheduledAt ? "later" : "now");
    const start = scheduledAt
      ? new Date(scheduledAt)
      : new Date(Date.now() + 60 * 60 * 1000);
    setLocal(toLocalInput(start));
  }, [open, scheduledAt]);

  const chosen = local ? new Date(local) : null;
  const inFuture = !!chosen && chosen.getTime() > Date.now() + 60_000;
  const people = `${count} ${count === 1 ? "person" : "people"}`;
  const canConfirm = !sending && (when === "now" || inFuture);

  return (
    <DialogRoot
      open={open}
      onOpenChange={(details) => {
        if (sending) return;
        onOpenChange(details.open);
      }}
      role="alertdialog"
      lazyMount
      unmountOnExit
    >
      <DialogPortal>
        <DialogBackdrop />
        <DialogPositioner>
          <DialogContent className="max-w-md">
            <form
              method="post"
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (!canConfirm) return;
                onSend(when === "now" || !chosen ? null : chosen.toISOString());
              }}
            >
              <div className="flex flex-col gap-1.5">
                <DialogTitle>Send "{campaignName}"</DialogTitle>
                <DialogDescription>
                  This emails {people}. Once it goes out it can't be undone; a
                  scheduled send can be cancelled until then.
                </DialogDescription>
              </div>

              <SegmentedControl<When>
                label="When to send"
                value={when}
                onValueChange={setWhen}
                options={[
                  { value: "now", label: "Send now" },
                  { value: "later", label: "Schedule" },
                ]}
                className="w-full [&>button]:flex-1 [&>button]:justify-center"
              />

              {when === "later" && (
                <div className="space-y-1.5">
                  <Label htmlFor="campaign-send-at">
                    Send at ({zoneName()})
                  </Label>
                  <Input
                    id="campaign-send-at"
                    type="datetime-local"
                    value={local}
                    onChange={(e) => setLocal(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    {chosen && inFuture
                      ? `Goes out ${formatSendTime(chosen.toISOString())}`
                      : "Choose a time at least a minute from now"}
                  </p>
                </div>
              )}

              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                  disabled={sending}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={!canConfirm}>
                  {sending
                    ? "Working..."
                    : when === "now"
                      ? `Send to ${people}`
                      : "Schedule send"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </DialogPositioner>
      </DialogPortal>
    </DialogRoot>
  );
};

export default SendCampaignDialog;
