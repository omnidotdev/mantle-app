import cn from "@/lib/utils";

import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

const TONES = {
  warning: {
    box: "border-warning/30 bg-warning/10",
    icon: "text-warning",
  },
  info: {
    box: "border-info/30 bg-info/10",
    icon: "text-info",
  },
} as const;

/** A callout on a Partners page: something to do, or something blocked */
const Notice = ({
  icon: Icon,
  title,
  tone = "warning",
  action,
  children,
}: {
  icon: LucideIcon;
  title: ReactNode;
  tone?: keyof typeof TONES;
  /** A link or button on the right */
  action?: ReactNode;
  children?: ReactNode;
}) => (
  <div
    className={cn(
      "flex flex-wrap items-start gap-3 rounded-xl border p-4 text-sm",
      TONES[tone].box,
    )}
  >
    <Icon className={cn("mt-0.5 size-4 shrink-0", TONES[tone].icon)} />
    <div className="min-w-0 flex-1 space-y-1">
      <p className="font-medium">{title}</p>
      {children && <div className="text-muted-foreground">{children}</div>}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

export default Notice;
