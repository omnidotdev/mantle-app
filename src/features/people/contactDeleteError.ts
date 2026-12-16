import { ContactPartnersDocument } from "@/generated/graphql";
import { contactDeleteErrorMessage } from "@/lib/graphql/errors";
import { graphqlFetch } from "@/lib/graphql/graphqlFetch";

import type {
  ContactPartnersQuery,
  ContactPartnersQueryVariables,
} from "@/generated/graphql";

/**
 * Toast-ready message for a refused contact delete. A partner's contact cannot
 * be deleted, and the API may not say why, so this checks whether the contact
 * is a partner before explaining
 */
export const contactDeleteFailure = async (
  err: unknown,
  personId: string,
): Promise<string> => {
  let isPartner = false;

  try {
    const data = await graphqlFetch<
      ContactPartnersQuery,
      ContactPartnersQueryVariables
    >(ContactPartnersDocument.toString(), { personId })();
    isPartner = (data.partners?.nodes.length ?? 0) > 0;
  } catch {
    // Unknown; fall back to the general message
  }

  return contactDeleteErrorMessage(err, {
    isPartner,
    fallback: "Failed to delete contact",
  });
};
