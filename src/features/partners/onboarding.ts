import { formatDate } from "@/features/invoices/types/invoice";

/**
 * Where a partner's onboarding stands: the agreement signed (through Signet
 * or recorded by hand), a Signet request out for signing, or nothing sent
 */
export type OnboardingState =
  | { kind: "signed"; on: string }
  | { kind: "sent"; on: string }
  | { kind: "not_sent" };

export const onboardingState = ({
  agreementSignedOn,
  onboardingDocumentId,
  onboardingSentOn,
}: {
  agreementSignedOn?: string | null;
  onboardingDocumentId?: string | null;
  onboardingSentOn?: string | null;
}): OnboardingState => {
  if (agreementSignedOn) return { kind: "signed", on: agreementSignedOn };
  if (onboardingDocumentId && onboardingSentOn)
    return { kind: "sent", on: onboardingSentOn };

  return { kind: "not_sent" };
};

/** "Not sent", "Sent on <date>" or "Signed on <date>" */
export const onboardingLabel = (state: OnboardingState): string =>
  state.kind === "not_sent"
    ? "Not sent"
    : `${state.kind === "signed" ? "Signed" : "Sent"} on ${formatDate(state.on)}`;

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
}: {
  removed: boolean;
  email: string | null;
  hasAgreement: boolean;
}): string | null => {
  if (removed) return "Bring this partner back to send onboarding.";
  if (!email) return "Add an email to their contact to send onboarding.";
  if (!hasAgreement)
    return "Add an agreement in the program settings to send onboarding.";

  return null;
};

/** What the confirmation says will happen */
export const onboardingConfirmText = (name: string, email: string): string =>
  `Signet will email ${name} at ${email} the partner agreement and a W-9 to sign.`;
