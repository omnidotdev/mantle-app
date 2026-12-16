import { Badge } from "@omnidotdev/thornberry/badge";

/** Partners is in beta; its page headers say so */
export const BetaBadge = () => (
  <Badge className="border-primary/20 bg-primary/10 text-xs text-primary-600 dark:text-primary-300">
    Beta
  </Badge>
);

/** Marks a control only workspace owners and admins can use */
export const AdminOnly = () => (
  <span className="rounded-md border border-border px-1.5 py-0.5 text-[0.6875rem] font-medium whitespace-nowrap text-muted-foreground">
    Admin only
  </span>
);
