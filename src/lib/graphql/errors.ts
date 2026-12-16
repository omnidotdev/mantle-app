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
