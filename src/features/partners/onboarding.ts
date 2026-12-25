import { formatDate } from "@/features/invoices/types/invoice";

import type { CopyPart } from "@/components/core/LinkedCopy";

/**
 * Where a partner's onboarding stands: the agreement signed (through Signet,
 * countersigned, or recorded by hand), signed by the partner and waiting for
 * the owner's countersignature, a Signet request out for the partner to sign,
 * or nothing sent
 */
export type OnboardingState =
  | { kind: "signed"; on: string }
  | { kind: "countersign"; on: string }
  | { kind: "sent"; on: string }
  | { kind: "not_sent" };

export const onboardingState = ({
  agreementSignedOn,
  onboardingDocumentId,
  onboardingSentOn,
  onboardingPartnerSignedOn,
}: {
  agreementSignedOn?: string | null;
  onboardingDocumentId?: string | null;
  onboardingSentOn?: string | null;
  onboardingPartnerSignedOn?: string | null;
}): OnboardingState => {
  if (agreementSignedOn) return { kind: "signed", on: agreementSignedOn };
  if (onboardingDocumentId && onboardingPartnerSignedOn)
    return { kind: "countersign", on: onboardingPartnerSignedOn };
  if (onboardingDocumentId && onboardingSentOn)
    return { kind: "sent", on: onboardingSentOn };

  return { kind: "not_sent" };
};

/**
 * "Not sent", "Sent on <date>", "Waiting for your countersignature" or
 * "Signed on <date>"
 */
export const onboardingLabel = (state: OnboardingState): string => {
  switch (state.kind) {
    case "not_sent":
      return "Not sent";
    case "sent":
      return `Sent on ${formatDate(state.on)}`;
    case "countersign":
      return "Waiting for your countersignature";
    case "signed":
      return `Signed on ${formatDate(state.on)}`;
  }
};

/** The address Signet emails: the contact's first email, else the company's */
export const partnerEmail = ({
  person,
  company,
}: {
  person?: { emails?: (string | null)[] | null } | null;
  company?: { email?: string | null } | null;
}): string | null =>
  person?.emails?.map((email) => email?.trim()).find(Boolean) ||
  company?.email?.trim() ||
  null;

/**
 * Why Send onboarding cannot be used yet, or null when it can. Not offered
 * at all once signed or while a request is out
 */
export const onboardingBlocker = ({
  removed,
  email,
  hasAgreement,
  blanks = [],
}: {
  removed: boolean;
  email: string | null;
  hasAgreement: boolean;
  /** Blanks in the agreement with nothing to fill them */
  blanks?: readonly string[];
}): string | null => {
  if (removed) return "Bring this partner back to send onboarding.";
  if (!email) return "Add an email to their contact to send onboarding.";
  if (!hasAgreement)
    return "Add an agreement in the program settings to send onboarding.";
  if (blanks.length)
    return `The agreement has blanks with nothing to fill them (${blanks.join(", ")}). Fill them in from Settings, the program or this partner to send onboarding.`;

  return null;
};

/** What the confirmation says will happen, with Signet linked */
export const onboardingConfirmText = (
  name: string,
  email: string,
): CopyPart[] => [
  { product: "signet" },
  ` will email ${name} at ${email} the partner agreement and a W-9 to sign. Once they sign, Signet emails you to countersign the agreement.`,
];
