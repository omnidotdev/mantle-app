/** The tag that marks a contact as a partner prospect, as the API reads it */
export const PROSPECT_TAG = "partner prospect";

/**
 * Tag suggestions for a contact, with the partner prospect tag offered first
 * while Partners is on and the workspace does not use it yet. A workspace
 * with no tags of its own keeps the starter tags instead
 */
export const withProspectTag = (
  suggestions: string[],
  partnersOn: boolean,
): string[] =>
  partnersOn && suggestions.length > 0 && !suggestions.includes(PROSPECT_TAG)
    ? [PROSPECT_TAG, ...suggestions]
    : suggestions;
