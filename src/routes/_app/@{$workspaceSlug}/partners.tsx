import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";

import app from "@/lib/config/app.config";

/**
 * Partners module layout. Its screens are not built yet, so this build keeps
 * the module switched off and sends visitors back to the dashboard
 */
export const Route = createFileRoute("/_app/@{$workspaceSlug}/partners")({
  beforeLoad: ({ params }) => {
    if (!app.modules.partners.enabled) {
      throw redirect({ to: "/@{$workspaceSlug}", params });
    }
  },
  component: Outlet,
});
