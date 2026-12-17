import { Badge } from "@omnidotdev/thornberry/badge";

import StatusBadge from "@/components/core/StatusBadge";
import { PARTNER_STATUS_LABELS } from "@/features/partners/partner";

/** Partners is in beta; its page headers say so */
export const BetaBadge = () => (
  <Badge className="border-primary/20 bg-primary/10 text-xs text-primary-600 dark:text-primary-300">
    Beta
  </Badge>
);

/**
 * Marks a section or field only workspace owners and admins can use. It sits
 * beside the section title or field label, never beside a button
 */
export const AdminOnly = () => (
  <span className="rounded-md border border-border px-1.5 py-0.5 text-xs font-medium whitespace-nowrap text-muted-foreground">
    Admin only
  </span>
);

/** A partner's status, in the shared badge tones */
export const PartnerStatusBadge = ({ status }: { status: string }) => (
  <StatusBadge
    status={status}
    label={PARTNER_STATUS_LABELS[status] ?? status}
    tone={
      status === "approved"
        ? "success"
        : status === "removed"
          ? "void"
          : status === "paused"
            ? "warning"
            : "info"
    }
  />
);
