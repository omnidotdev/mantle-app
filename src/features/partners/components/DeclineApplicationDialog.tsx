import { Textarea } from "@omnidotdev/thornberry/textarea";
import { useEffect, useState } from "react";

import ConfirmDialog from "@/components/ui/confirm-dialog";

/** Longest note the API keeps */
const NOTE_MAX = 1000;

interface DeclineApplicationDialogProps {
  /** The applicant's name; the dialog is open while one is given */
  applicantName: string | null;
  busy: boolean;
  onOpenChange: (open: boolean) => void;
  /** Decline, with the typed note or null for none */
  onDecline: (note: string | null) => void;
}

/** Confirm declining an application, with an optional note for the workspace */
const DeclineApplicationDialog = ({
  applicantName,
  busy,
  onOpenChange,
  onDecline,
}: DeclineApplicationDialogProps) => {
  const [note, setNote] = useState("");

  // A fresh field for each applicant
  useEffect(() => {
    if (applicantName) setNote("");
  }, [applicantName]);

  return (
    <ConfirmDialog
      open={!!applicantName}
      onOpenChange={onOpenChange}
      title={`Decline ${applicantName ?? ""}'s application?`}
      description="Nothing is sent to them. A declined application cannot be approved later; they would need to apply again."
      confirmLabel="Decline"
      closeOnConfirm={false}
      loading={busy}
      loadingLabel="Declining"
      onConfirm={() => {
        if (!busy) onDecline(note.trim() || null);
      }}
      className="max-w-md"
    >
      <div className="space-y-1.5">
        <label
          htmlFor="decline-application-note"
          className="text-sm font-medium"
        >
          Private note (optional)
        </label>
        <Textarea
          id="decline-application-note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={NOTE_MAX}
          rows={3}
          placeholder="Why you declined"
          aria-describedby="decline-application-note-hint"
          disabled={busy}
        />
        <p
          id="decline-application-note-hint"
          className="text-xs text-muted-foreground"
        >
          Only people in your workspace see this. It shows if they apply again.
        </p>
      </div>
    </ConfirmDialog>
  );
};

export default DeclineApplicationDialog;
