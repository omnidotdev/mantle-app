import { Input } from "@omnidotdev/thornberry/input";
import { useEffect, useState } from "react";

import ConfirmDialog from "@/components/ui/confirm-dialog";
import CodePlace from "@/features/partners/components/CodePlace";
import { normalizeCode } from "@/features/partners/links";

import type { FormEvent } from "react";
import type { AlertChannel } from "@/features/partners/alerts";

interface ApproveApplicationDialogProps {
  /** The applicant's name; the dialog is open while one is given */
  applicantName: string | null;
  /** The code they asked for, filled in to keep or change */
  wantedCode?: string | null;
  /**
   * Where the new code must be created by hand (Etsy or Halo), or null when
   * it is live at once, as a referral link's code is
   */
  createIn: AlertChannel | null;
  busy: boolean;
  onOpenChange: (open: boolean) => void;
  /** Approve with the typed code, or null for one named after them */
  onApprove: (code: string | null) => void;
}

/**
 * Confirm approving an application, with an optional code. Approving adds
 * them as a partner and sends them nothing; their welcome and agreement go
 * out when the owner dispatches them from their partner page
 */
const ApproveApplicationDialog = ({
  applicantName,
  wantedCode,
  createIn,
  busy,
  onOpenChange,
  onApprove,
}: ApproveApplicationDialogProps) => {
  const [code, setCode] = useState("");

  // A fresh field for each applicant
  useEffect(() => {
    if (applicantName) setCode(wantedCode ?? "");
  }, [applicantName, wantedCode]);

  const typed = code.trim() ? normalizeCode(code) : null;
  const problem = typed?.error ?? null;

  const submit = () => {
    if (busy || problem) return;
    onApprove(typed?.code ?? null);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    submit();
  };

  return (
    <ConfirmDialog
      open={!!applicantName}
      onOpenChange={onOpenChange}
      title={`Approve ${applicantName ?? ""} as a partner?`}
      description="They join your program with their own code. Nothing is sent to them yet: when you are ready, dispatch them from their partner page to send their welcome email and agreement."
      confirmLabel="Approve"
      variant="default"
      closeOnConfirm={false}
      loading={busy}
      loadingLabel="Approving"
      confirmDisabled={!!problem}
      onConfirm={submit}
      className="max-w-md"
    >
      <form method="post" onSubmit={handleSubmit} className="space-y-1.5">
        <label
          htmlFor="approve-application-code"
          className="text-sm font-medium"
        >
          Code (optional)
        </label>
        <Input
          id="approve-application-code"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder="Leave empty to use a code named after them"
          autoComplete="off"
          aria-invalid={!!problem || undefined}
          disabled={busy}
          className="font-mono uppercase placeholder:font-sans placeholder:normal-case"
        />
        {problem ? (
          <p className="text-xs text-destructive">{problem}</p>
        ) : (
          createIn && (
            <p className="text-xs text-muted-foreground">
              Their code is then listed on the Partners page until you create it
              in <CodePlace channel={createIn} /> and mark it live.
            </p>
          )
        )}
      </form>
    </ConfirmDialog>
  );
};

export default ApproveApplicationDialog;
