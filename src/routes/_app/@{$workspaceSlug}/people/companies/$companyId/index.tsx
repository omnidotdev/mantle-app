import { createFileRoute, redirect } from "@tanstack/react-router";

/**
 * A company's own URL. The company page is its edit form, so a shared or
 * typed link to the company itself opens that instead of a missing page
 */
export const Route = createFileRoute(
  "/_app/@{$workspaceSlug}/people/companies/$companyId/",
)({
  beforeLoad: ({ params }) => {
    throw redirect({
      to: "/@{$workspaceSlug}/people/companies/$companyId/edit",
      params,
      replace: true,
    });
  },
});
