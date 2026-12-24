import { SendIcon } from "lucide-react";

import SectionCard from "@/components/core/SectionCard";
import { Button } from "@/components/ui/button";
import CodePlace from "@/features/partners/components/CodePlace";
import { AdminOnly } from "@/features/partners/components/Labels";

import type { AlertChannel } from "@/features/partners/alerts";
import type { DispatchState } from "@/features/partners/dispatch";

/**
 * Where a partner's dispatch stands (their welcome email and onboarding, sent
 * together), with Dispatch for owners and admins until both went out
 */
const DispatchCard = ({
  state,
  welcome,
  channel,
  canManage,
  blocker,
  onDispatch,
}: {
  state: DispatchState;
  /** The welcome's line, e.g. "Welcome sent December 10, 2026" */
  welcome: string;
  /** Where a held dispatch's code is created, or null when it is not created anywhere */
  channel: AlertChannel | null;
  canManage: boolean;
  /** Why it cannot be dispatched yet */
  blocker: string | null;
  /** Open the confirmation */
  onDispatch: () => void;
}) => {
  // A held dispatch goes out from the Partners page once its code is live
  const canDispatch = canManage && state.kind === "not_sent";

  return (
    <SectionCard
      title="Welcome"
      badge={canDispatch && <AdminOnly />}
      action={
        canDispatch && (
          <Button size="sm" onClick={onDispatch} disabled={!!blocker}>
            <SendIcon />
            Dispatch
          </Button>
        )
      }
    >
      <div className="space-y-1.5 text-sm">
        <p className="font-medium">{welcome}</p>
        <p className="text-muted-foreground">
          {state.kind === "sent" ? (
            "Their welcome email and agreement went out."
          ) : state.kind === "held" ? (
            channel ? (
              <>
                Nothing was sent yet. Create the code in{" "}
                <CodePlace channel={channel} />, then mark it live on the
                Partners page to send their welcome email and agreement.
              </>
            ) : (
              "Nothing was sent yet. Their welcome email and agreement go out once their code is live."
            )
          ) : canManage ? (
            (blocker ??
            "Dispatch sends their welcome email (their code and link) and their agreement and W-9 in one step. Nothing is sent until you confirm.")
          ) : (
            "An owner or admin sends their welcome email and agreement."
          )}
        </p>
      </div>
    </SectionCard>
  );
};

export default DispatchCard;
