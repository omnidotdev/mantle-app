import {
  DialogBackdrop,
  DialogContent,
  DialogDescription,
  DialogPortal,
  DialogPositioner,
  DialogRoot,
  DialogTitle,
} from "@omnidotdev/thornberry/dialog";

import { Button } from "@/components/ui/button";
import cn from "@/lib/utils";

import type { ReactNode } from "react";

interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  /** Beside the title, e.g. an "Admin only" label */
  badge?: ReactNode;
  /** Text, or copy with links in it (e.g. a linked product name) */
  description: ReactNode;
  onConfirm: () => void;
  confirmLabel?: string;
  variant?: "danger" | "default";
  /**
   * Keep the dialog open after confirming so the caller can close it once an
   * async action settles. Defaults to closing immediately on confirm
   */
  closeOnConfirm?: boolean;
  /**
   * Action in flight: disables both buttons and blocks dismissal until it
   * settles
   */
  loading?: boolean;
  /** Label shown on the confirm button while `loading` is true */
  loadingLabel?: string;
  /** Keep the confirm button off until the caller's conditions are met */
  confirmDisabled?: boolean;
  /** Fields or notes shown between the description and the buttons */
  children?: ReactNode;
  /** Widen the dialog for fields, e.g. `max-w-md` */
  className?: string;
  /**
   * A second, explicit way to confirm (e.g. "Mark live" beside "Mark live
   * and send"), shown as an outline button before the main one
   */
  secondaryAction?: { label: string; onClick: () => void };
}

/**
 * Confirmation for destructive or irreversible actions. Built on the shared
 * thornberry dialog parts with Mantle's buttons, so its actions match the pill
 * buttons used everywhere else in the app
 */
const ConfirmDialog = ({
  open,
  onOpenChange,
  title,
  badge,
  description,
  onConfirm,
  confirmLabel = "Delete",
  variant = "danger",
  closeOnConfirm = true,
  loading = false,
  loadingLabel,
  confirmDisabled = false,
  children,
  className,
  secondaryAction,
}: ConfirmDialogProps) => (
  <DialogRoot
    open={open}
    onOpenChange={(details) => {
      // Hold the dialog open while the action is in flight
      if (loading) return;
      onOpenChange(details.open);
    }}
    role="alertdialog"
    // Alert dialogs ignore outside clicks by default, so opt back in: Escape
    // and the backdrop cancel like every other dialog, except mid-action
    closeOnEscape={!loading}
    closeOnInteractOutside={!loading}
    lazyMount
    unmountOnExit
  >
    <DialogPortal>
      <DialogBackdrop />
      <DialogPositioner>
        <DialogContent className={cn("max-w-sm", className)}>
          <div className="flex flex-col gap-1.5">
            {badge ? (
              <div className="flex flex-wrap items-center gap-2">
                <DialogTitle>{title}</DialogTitle>
                {badge}
              </div>
            ) : (
              <DialogTitle>{title}</DialogTitle>
            )}
            <DialogDescription>{description}</DialogDescription>
          </div>
          {children}
          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            {secondaryAction && (
              <Button
                variant="outline"
                onClick={() => {
                  secondaryAction.onClick();
                  if (closeOnConfirm) onOpenChange(false);
                }}
                disabled={loading}
              >
                {secondaryAction.label}
              </Button>
            )}
            <Button
              variant={variant === "danger" ? "destructive" : "solid"}
              onClick={() => {
                onConfirm();
                if (closeOnConfirm) onOpenChange(false);
              }}
              disabled={loading || confirmDisabled}
            >
              {loading ? (loadingLabel ?? confirmLabel) : confirmLabel}
            </Button>
          </div>
        </DialogContent>
      </DialogPositioner>
    </DialogPortal>
  </DialogRoot>
);

export default ConfirmDialog;
