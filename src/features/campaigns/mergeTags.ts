/**
 * Merge tags a campaign's subject and body can use. Each recipient gets their
 * own values when the campaign is added (see the API's `addEmailCampaignRecipients`)
 */
export const MERGE_TAGS = [
  "firstName",
  "lastName",
  "fullName",
  "company",
  "agency",
] as const;

export type MergeVariables = Record<string, string>;

/** Stand-in values for the preview before anyone is on the campaign */
export const SAMPLE_VARIABLES: MergeVariables = {
  firstName: "Alex",
  lastName: "Rivera",
  fullName: "Alex Rivera",
  company: "Example Co.",
  agency: "Example Co.",
};

/** A recipient's stored variables, keeping only string values */
export const toVariables = (raw: unknown): MergeVariables =>
  raw && typeof raw === "object" && !Array.isArray(raw)
    ? Object.fromEntries(
        Object.entries(raw).filter(
          (entry): entry is [string, string] => typeof entry[1] === "string",
        ),
      )
    : {};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/**
 * Fill `{{tag}}` placeholders from `variables`. Unknown tags stay as written,
 * so a typo shows in the preview. Pass `html` to escape the values for an
 * HTML body
 */
export const applyMergeTags = (
  template: string,
  variables: MergeVariables,
  { html = false }: { html?: boolean } = {},
): string =>
  template.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, name: string) => {
    const value = variables[name];
    if (value === undefined) return match;
    return html ? escapeHtml(value) : value;
  });

/** The domain part of a `Name <a@b.c>` or `a@b.c` address, lowercased */
export const addressDomain = (address: string): string | null => {
  const email = (/<([^>]+)>/.exec(address)?.[1] ?? address).trim();
  const at = email.lastIndexOf("@");
  return at > 0 ? email.slice(at + 1).toLowerCase() : null;
};
