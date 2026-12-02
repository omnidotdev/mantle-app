import { createFileRoute, redirect } from "@tanstack/react-router";

/**
 * A contact's own URL. The contact page is its edit form, so a shared or
 * typed link to the contact itself opens that instead of a missing page
 */
export const Route = createFileRoute(
  "/_app/@{$workspaceSlug}/people/contacts/$contactId/",
)({
  beforeLoad: ({ params }) => {
    throw redirect({
      to: "/@{$workspaceSlug}/people/contacts/$contactId/edit",
      params,
      replace: true,
    });
  },
});
