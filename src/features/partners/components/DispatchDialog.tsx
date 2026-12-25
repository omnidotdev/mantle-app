import { Input } from "@omnidotdev/thornberry/input";
import { useEffect, useState } from "react";

import ProductLink from "@/components/core/ProductLink";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import CodePlace from "@/features/partners/components/CodePlace";
import { firstName } from "@/features/partners/dispatch";
import { normalizeCode } from "@/features/partners/links";

import type { FormEvent } from "react";
import type { AlertChannel } from "@/features/partners/alerts";
import type { DispatchItem } from "@/features/partners/dispatch";

interface DispatchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  name: string;
  email: string;
  /** What goes out, one line each (`dispatchItems`) */
  items: DispatchItem[];
  /** They have no code yet, so one is made now */
  needsCode: boolean;
  /** Their code exists but is not live on its channel yet */
  pendingCode: string | null;
  /**
   * Where their code is created by hand before it works (Etsy or Halo), or
   * null when it is live at once, as a referral link's code is
   */
  createIn: AlertChannel | null;
  busy: boolean;
  /** Dispatch with the typed code, or null for one named after them */
  onDispatch: (code: string | null) => void;
}

/**
 * Confirm dispatching a partner: who it goes to, exactly what is sent, an
 * optional code when they have none, and that on Etsy or Halo nothing is sent
 * until their code is live there
 */
const DispatchDialog = ({
  open,
  onOpenChange,
  name,
  email,
  items,
  needsCode,
  pendingCode,
  createIn,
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

  // What a code still to create by hand holds back, if anything
  const holdNote = pendingCode ? (
    createIn ? (
      <>
        Their code {pendingCode} is not live in <CodePlace channel={createIn} />{" "}
        yet, so nothing is sent now. Create it there, then mark it live on the
        Partners page to send it all.
      </>
    ) : (
      `Their code ${pendingCode} is not live yet, so nothing is sent now.`
    )
  ) : needsCode && createIn ? (
    <>
      Nothing is sent until their new code is live in{" "}
      <CodePlace channel={createIn} />. It is listed on the Partners page to
      create there first.
    </>
  ) : null;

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
          <li key={item.key}>
            {item.parts.map((part) =>
              typeof part === "string" ? (
                part
              ) : (
                <ProductLink key={part.product} product={part.product} />
              ),
            )}
          </li>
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

      {holdNote && <p className="text-sm text-muted-foreground">{holdNote}</p>}
    </ConfirmDialog>
  );
};

export default DispatchDialog;
