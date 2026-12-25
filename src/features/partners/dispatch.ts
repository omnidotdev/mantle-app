import { formatDate } from "@/features/invoices/types/invoice";
import { CHANNEL_COPY } from "@/features/partners/alerts";

import type { LinkedProduct } from "@/components/core/ProductLink";
import type { AlertChannel } from "@/features/partners/alerts";

/**
 * Dispatching a partner sends, in one step, their welcome email (their code
 * and link) and their onboarding (the agreement and a W-9 through Signet). On
 * an Etsy or Halo program a code not yet live there holds the dispatch:
 * nothing is sent until the owner creates it by hand and marks it live. A
 * referral link's code is live at once, so it never holds one
 */

interface DispatchFacts {
  status: string;
  welcomeSentOn?: string | null;
  dispatchHeldOn?: string | null;
  agreementSignedOn?: string | null;
  onboardingDocumentId?: string | null;
}

/** Their onboarding is out for signing, or signed */
export const onboardingStarted = (partner: DispatchFacts) =>
  !!(partner.agreementSignedOn || partner.onboardingDocumentId);

/** Both the welcome and the onboarding went out */
export const isDispatched = (partner: DispatchFacts) =>
  !!partner.welcomeSentOn && onboardingStarted(partner);

/**
 * Where a partner's dispatch stands: done, held for a code not yet live on
 * its channel, or not sent. A held dispatch whose code was marked live without
 * sending counts as not sent, so it can be dispatched again
 */
export type DispatchState =
  | { kind: "sent"; welcomeOn: string | null }
  | { kind: "held"; code: string }
  | { kind: "not_sent" };

export const dispatchState = (
  partner: DispatchFacts,
  /** Their code waiting to be created in Etsy or Halo, if any */
  pendingCode: string | null,
): DispatchState => {
  if (isDispatched(partner))
    return { kind: "sent", welcomeOn: partner.welcomeSentOn ?? null };
  if (partner.dispatchHeldOn && pendingCode)
    return { kind: "held", code: pendingCode };

  return { kind: "not_sent" };
};

/** The welcome's line on the partner page */
export const welcomeLabel = (
  partner: DispatchFacts,
  pendingCode: string | null,
  /** Where the pending code is created, or null when it is not created anywhere */
  channel: AlertChannel | null,
): string => {
  if (partner.welcomeSentOn)
    return `Welcome sent ${formatDate(partner.welcomeSentOn)}`;
  if (partner.dispatchHeldOn && pendingCode)
    return channel
      ? `Held: waiting for code ${pendingCode} in ${CHANNEL_COPY[channel].place}`
      : `Held: waiting for code ${pendingCode}`;

  return "Not sent";
};

/**
 * Why Dispatch cannot be used yet, or null when it can. The API checks the
 * same and more (a verified sender, a welcome it can fill)
 */
export const dispatchBlocker = ({
  status,
  email,
}: {
  status: string;
  email: string | null;
}): string | null => {
  if (status === "removed" || status === "paused")
    return "Bring this partner back to dispatch them.";
  if (!email) return "Add an email to their contact to dispatch them.";

  return null;
};

/**
 * One line of what a dispatch sends: its text, with each Omni product it
 * names as a `{ product }` part, so the confirmation links it
 */
export interface DispatchItem {
  key: "welcome" | "onboarding";
  parts: (string | { product: LinkedProduct })[];
}

/** What a dispatch sends, as the confirmation lists it */
export const dispatchItems = ({
  partner,
  sender,
}: {
  partner: DispatchFacts;
  /** The address the welcome comes from */
  sender: string | null;
}): DispatchItem[] => [
  ...(partner.welcomeSentOn
    ? []
    : [
        {
          key: "welcome" as const,
          parts: [
            `A welcome email with their code and link${sender ? `, from ${sender}` : ""}`,
          ],
        },
      ]),
  ...(onboardingStarted(partner)
    ? []
    : [
        {
          key: "onboarding" as const,
          parts: [
            "The partner agreement and a W-9 to sign through ",
            { product: "signet" as const },
            ". You countersign after they sign.",
          ],
        },
      ]),
];

/** The toast after a dispatch: what went out, or what it waits for */
export const dispatchResultMessage = (
  result: {
    status: string;
    code: string;
    welcomeSent: boolean;
    onboardingSent: boolean;
  },
  email: string,
  /** Where a held code is created, or null when it is not created anywhere */
  channel: AlertChannel | null,
): string => {
  if (result.status === "held")
    return channel
      ? `Create code ${result.code} in ${CHANNEL_COPY[channel].place}, then mark it live to send`
      : `Nothing was sent: code ${result.code} is not live yet`;
  if (result.welcomeSent && result.onboardingSent)
    return `Welcome email and agreement sent to ${email}`;
  if (result.welcomeSent) return `Welcome email sent to ${email}`;
  if (result.onboardingSent) return `Agreement sent to ${email}`;

  return `Everything was already sent to ${email}`;
};

/** The first word of a name, for short button labels */
export const firstName = (name: string) => name.trim().split(/\s+/)[0] ?? name;

/**
 * The Mark live confirmation for a code to create in Etsy (or, for a Halo
 * program, as a Halo discount code). When its partner's dispatch is held on
 * this code, it offers sending it in the same step, and names who it goes to
 */
export const markLiveCopy = (
  code: string,
  held: { name: string; email: string } | null,
  channel: AlertChannel = "etsy",
): {
  title: string;
  description: string;
  confirmLabel: string;
  /** Mark live without sending, offered beside sending */
  markOnlyLabel: string | null;
} => {
  const { place, noun } = CHANNEL_COPY[channel];
  const exists = `Only confirm once the ${noun} ${code} exists in ${place}, or buyers using it get no discount.`;

  if (!held)
    return {
      title: `Mark ${code} live in ${place}?`,
      description: `${exists} Mantle stops listing it once you confirm.`,
      confirmLabel: "Mark live",
      markOnlyLabel: null,
    };

  return {
    title: `Mark ${code} live in ${place}?`,
    description: `${exists} ${held.name}'s welcome email and partner agreement are waiting on this code. Mark live and send emails them to ${held.email} now; Mark live sends nothing.`,
    confirmLabel: `Mark live and send to ${firstName(held.name)} (${held.email})`,
    markOnlyLabel: "Mark live",
  };
};
