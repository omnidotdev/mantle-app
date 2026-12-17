import { Input } from "@omnidotdev/thornberry/input";
import { useEffect, useState } from "react";

import ConfirmDialog from "@/components/ui/confirm-dialog";
import { firstName } from "@/features/partners/dispatch";
import { normalizeCode } from "@/features/partners/links";

import type { FormEvent } from "react";

interface DispatchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  name: string;
  email: string;
  /** What goes out, one line each (`dispatchItems`) */
  items: string[];
  /** They have no code yet, so one is made now */
  needsCode: boolean;
  /** Their code exists but is not live in Etsy yet */
  pendingCode: string | null;
  /** The program sells on Etsy */
  etsyProgram: boolean;
  busy: boolean;
  /** Dispatch with the typed code, or null for one named after them */
  onDispatch: (code: string | null) => void;
}

/**
 * Confirm dispatching a partner: who it goes to, exactly what is sent, an
 * optional code when they have none, and that on Etsy nothing is sent until
 * their code is live there
 */
const DispatchDialog = ({
  open,
  onOpenChange,
  name,
  email,
  items,
  needsCode,
  pendingCode,
  etsyProgram,
  busy,
  onDispatch,
}: DispatchDialogProps) => {
  const [code, setCode] = useState("");

  // A fresh field each time it opens
  useEffect(() => {
    if (open) setCode("");
  }, [open]);

  const typed = needsCode && code.trim() ? normalizeCode(code) : null;
  const problem = typed?.error ?? null;

  const submit = () => {
    if (busy || problem) return;
    onDispatch(typed?.code ?? null);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    submit();
  };

  const etsyNote = pendingCode
    ? `Their code ${pendingCode} is not live in Etsy yet, so nothing is sent now. Once you create it in Etsy and mark it live on the Partners page, you can send it all from there.`
    : etsyProgram
      ? "On Etsy, nothing is sent until their code is live in Etsy. A new code is listed on the Partners page to create there first."
      : null;

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title={`Send ${name} (${email}) their welcome email and partner agreement?`}
      description="This sends:"
      confirmLabel={`Send to ${firstName(name)}`}
      variant="default"
      closeOnConfirm={false}
      loading={busy}
      loadingLabel="Sending"
      confirmDisabled={!!problem}
      onConfirm={submit}
      className="max-w-md"
    >
      <ul className="list-disc space-y-1 pl-5 text-sm">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {needsCode && (
        <form method="post" onSubmit={handleSubmit} className="space-y-1.5">
          <label htmlFor="dispatch-code" className="text-sm font-medium">
            Code (optional)
          </label>
          <Input
            id="dispatch-code"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="Leave empty to use a code named after them"
            autoComplete="off"
            aria-invalid={!!problem || undefined}
            disabled={busy}
            className="font-mono uppercase placeholder:font-sans placeholder:normal-case"
          />
          {problem && <p className="text-xs text-destructive">{problem}</p>}
        </form>
      )}

      {etsyNote && <p className="text-sm text-muted-foreground">{etsyNote}</p>}
    </ConfirmDialog>
  );
};

export default DispatchDialog;
