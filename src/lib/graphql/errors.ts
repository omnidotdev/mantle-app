import { ClientError } from "graphql-request";

/** The first GraphQL error the API returned for a failed request, if any */
const firstGraphqlError = (err: unknown) =>
  err instanceof ClientError ? err.response.errors?.[0] : undefined;

/** The API's error code (e.g. FORBIDDEN, PLAN_LIMIT_REACHED), if any */
export const graphqlErrorCode = (err: unknown): string | undefined => {
  const code = firstGraphqlError(err)?.extensions?.code;

  return typeof code === "string" ? code : undefined;
};

/**
 * The user-facing explanation when a create was refused for the workspace's
 * plan limit (e.g. "Your plan includes up to 50 contacts..."), else null
 */
export const planLimitMessage = (err: unknown): string | null =>
  graphqlErrorCode(err) === "PLAN_LIMIT_REACHED"
    ? (firstGraphqlError(err)?.message ?? null)
    : null;

/**
 * The invoice a quote was already turned into, when a conversion was refused
 * because the quote has one (e.g. converted from another tab), else null
 */
export const alreadyConvertedInvoiceId = (err: unknown): string | null => {
  if (graphqlErrorCode(err) !== "QUOTE_ALREADY_CONVERTED") return null;
  const invoiceId = firstGraphqlError(err)?.extensions?.invoiceId;

  return typeof invoiceId === "string" ? invoiceId : null;
};

/** Toast-ready message for a workspace profile save the API refused */
export const profileSaveErrorMessage = (err: unknown): string =>
  graphqlErrorCode(err) === "FORBIDDEN"
    ? "Only workspace owners and admins can change the workspace profile"
    : "Could not save the workspace profile. Try again.";

/**
 * Toast-ready message for a module action the API refused (switching a module
 * on or off, or writing to a module that is off). Built from the error code
 * only, so the API's own wording never reaches the user
 */
export const moduleErrorMessage = (
  err: unknown,
  { label, enabled }: { label: string; enabled: boolean },
): string => {
  switch (graphqlErrorCode(err)) {
    case "MODULE_DISABLED":
      return `${label} is turned off for this workspace. An owner or admin can turn it on in Settings.`;
    case "MODULE_ALWAYS_ON":
      return `${label} is always on.`;
    case "MODULE_DEPENDENCY":
      return enabled
        ? `Turn on the modules ${label} needs first.`
        : `Turn off the modules that use ${label} first.`;
    case "PLAN_LIMIT_REACHED":
      return `${label} is not included in this workspace's plan. Upgrade to turn it on.`;
    case "FORBIDDEN":
      return "Only workspace owners and admins can turn modules on or off.";
    default:
      return `Could not turn ${label} ${enabled ? "on" : "off"}. Try again.`;
  }
};

/**
 * Partners refusals whose API message is written for the user (no database
 * text), so it is shown as is
 */
const PARTNER_PLAIN_CODES = new Set([
  "PLAN_LIMIT_REACHED",
  "INVALID_COMMISSION_RULE",
  "INVALID_FILE",
  "PAYLOAD_TOO_LARGE",
  "INVALID_AMOUNT",
  "SPLITS_COMMISSION",
  "INVALID_DATE",
  "INVALID_REASON",
  "DISCLOSURE_UNCHECKED",
  "NOTHING_OWED",
  "BELOW_MINIMUM",
  "AGREEMENT_UNSIGNED",
  "CODE_TAKEN",
  "CODE_IN_USE",
  "ONBOARDING_UNAVAILABLE",
  "ONBOARDING_OUTSTANDING",
  "ALREADY_SIGNED",
  "PARTNER_REMOVED",
  "PARTNER_NO_EMAIL",
  "NO_AGREEMENT",
  "AGREEMENT_INCOMPLETE",
  "AGREEMENT_TOO_LONG",
  "SIGNET_UNAVAILABLE",
  "SIGNET_FORBIDDEN",
  "SIGNET_REFUSED",
  "OWNER_NO_EMAIL",
  "PLAN_LIMIT",
  "INVALID_CODE",
  "INVALID_INVITE",
  "INVITE_OPEN",
  "ALREADY_PARTNER",
  "ALREADY_CONFIRMED",
  "NOT_ACCEPTING",
  "APPLICATION_DECLINED",
  "APPLICATION_APPROVED",
  "NO_PROGRAM",
  "PARTNER_INACTIVE",
  "ALREADY_DISPATCHED",
  "WELCOME_INCOMPLETE",
  "SENDER_UNAVAILABLE",
  "WELCOME_FAILED",
  "HERALD_NOT_CONNECTED",
  "HERALD_UNAVAILABLE",
  "RULE_CHANGE_BACKDATED",
  "PAUSE_REASON_REQUIRED",
  "STATEMENT_NOT_SENT",
  "TERMS_VERSION_REQUIRED",
  "RECURRING_MONTHS_REQUIRED",
  "DISPUTED",
]);

/**
 * Toast-ready message for a Partners action the API refused. Known codes get
 * their plain explanation; anything else (including database errors) gets
 * `fallback`
 */
export const partnerErrorMessage = (err: unknown, fallback: string): string => {
  const code = graphqlErrorCode(err);

  switch (code) {
    case "MODULE_DISABLED":
      return "Partners is turned off for this workspace. An owner or admin can turn it on in Settings.";
    case "FORBIDDEN":
      return "Only workspace owners and admins can change this.";
    case "NOT_FOUND":
      return "This record no longer exists. Reload the page.";
    // Partners are US taxpayers, so only a W-9 is asked for
    case "TAX_FORM_MISSING":
      return "Record their W-9 before paying";
  }

  if (code && PARTNER_PLAIN_CODES.has(code)) {
    return firstGraphqlError(err)?.message ?? fallback;
  }

  return fallback;
};

export const PARTNER_CONTACT_MESSAGE =
  "This contact is a partner. Remove them from Partners first";

/** Whether a delete was refused because a partner still refers to the record */
const isPartnerReference = (err: unknown) => {
  const message = firstGraphqlError(err)?.message ?? "";

  return /foreign key/i.test(message) && /"partner"/.test(message);
};

/**
 * Toast-ready message for a contact or company delete the API refused. A
 * partner's contact cannot be deleted; `isPartner` comes from checking after
 * the failure, since the API may hide the database's reason
 */
export const contactDeleteErrorMessage = (
  err: unknown,
  { isPartner = false, fallback }: { isPartner?: boolean; fallback: string },
): string =>
  isPartner || isPartnerReference(err) ? PARTNER_CONTACT_MESSAGE : fallback;
