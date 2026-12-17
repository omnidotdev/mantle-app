import { CalendarClockIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import Notice from "@/features/partners/components/Notice";
import { scheduledChangeText } from "@/features/partners/rules";

import type { RuleView } from "@/features/partners/rules";

/**
 * A commission change scheduled for a later day, with a way to cancel it
 * for owners and admins. The page confirms the cancel
 */
const ScheduledRuleChange = ({
  scheduled,
  canManage,
  onCancel,
  children = "Orders made before that day keep the current rate.",
}: {
  scheduled: RuleView;
  canManage: boolean;
  onCancel: () => void;
  children?: string;
}) => (
  <Notice
    icon={CalendarClockIcon}
    tone="info"
    title={scheduledChangeText(scheduled)}
    action={
      canManage ? (
        <Button type="button" variant="outline" size="sm" onClick={onCancel}>
          Cancel change
        </Button>
      ) : undefined
    }
  >
    {children}
  </Notice>
);

export default ScheduledRuleChange;
