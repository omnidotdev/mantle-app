import { ExternalLinkIcon, FileSignatureIcon, SendIcon } from "lucide-react";

import ProductLink from "@/components/core/ProductLink";
import SectionCard from "@/components/core/SectionCard";
import { Button, buttonVariants } from "@/components/ui/button";
import { formatDate } from "@/features/invoices/types/invoice";
import { onboardingLabel } from "@/features/partners/onboarding";
import { TAX_FORM_LABELS } from "@/features/partners/partner";

import type { OnboardingState } from "@/features/partners/onboarding";

/**
 * Where a partner's onboarding stands (the agreement and a W-9, sent through
 * Signet in one signing request that the sender countersigns once the
 * partner has signed), with Send onboarding for owners and admins until it is
 * signed, and a link to countersign in Signet while it waits for that
 */
const OnboardingCard = ({
  state,
  taxFormStatus,
  taxFormReceivedOn,
  taxFormUrl,
  signUrl,
  canManage,
  blocker,
  onSend,
}: {
  state: OnboardingState;
  taxFormStatus: string;
  taxFormReceivedOn: string | null;
  /** The signed form in Signet, for workspace members */
  taxFormUrl: string | null;
  /** Where the sender countersigns in Signet, while it waits for them */
  signUrl: string | null;
  canManage: boolean;
  /** Why it cannot be sent yet */
  blocker: string | null;
  /** Open the confirmation */
  onSend: () => void;
}) => {
  const canSend = canManage && state.kind === "not_sent";

  return (
    <SectionCard
      title="Onboarding"
      action={
        canSend ? (
          <Button size="sm" onClick={onSend} disabled={!!blocker}>
            <SendIcon />
            Send onboarding
          </Button>
        ) : (
          state.kind === "countersign" &&
          signUrl && (
            <a
              href={signUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ size: "sm" })}
            >
              <FileSignatureIcon />
              Countersign in Signet
            </a>
          )
        )
      }
      flush
    >
      <dl className="grid gap-2.5 px-4 pt-4 text-sm sm:px-5">
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Agreement and W-9</dt>
          <dd className="text-right">{onboardingLabel(state)}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Tax form</dt>
          <dd className="text-right">
            {taxFormReceivedOn ? (
              <>
                On file since {formatDate(taxFormReceivedOn)}
                {taxFormUrl && (
                  <>
                    {" · "}
                    <a
                      href={taxFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-primary underline-offset-2 hover:underline"
                    >
                      View in Signet
                      <ExternalLinkIcon className="size-3.5" />
                    </a>
                  </>
                )}
              </>
            ) : (
              (TAX_FORM_LABELS[taxFormStatus] ?? taxFormStatus)
            )}
          </dd>
        </div>
      </dl>
      <p className="px-4 pt-3 pb-4 text-sm text-muted-foreground sm:px-5">
        {state.kind === "sent" ? (
          <>
            Waiting for their signature. Once they sign,{" "}
            <ProductLink product="signet" /> emails the sender to countersign
            the agreement.
          </>
        ) : state.kind === "countersign" ? (
          <>
            They signed the agreement and the W-9 on {formatDate(state.on)}.
            Once the sender countersigns the agreement in{" "}
            <ProductLink product="signet" />, it is recorded as signed and the
            W-9 as on file.
          </>
        ) : state.kind === "signed" ? (
          <>
            Their tax ID stays in <ProductLink product="signet" /> and is never
            stored in Mantle.
          </>
        ) : canManage ? (
          (blocker ?? (
            <>
              Send onboarding emails them the agreement below and a W-9 to sign
              in one request, through <ProductLink product="signet" />. Nothing
              is sent until you confirm.
            </>
          ))
        ) : (
          <>
            An owner or admin can send them the agreement and a W-9 to sign
            through <ProductLink product="signet" />.
          </>
        )}
      </p>
    </SectionCard>
  );
};

export default OnboardingCard;
