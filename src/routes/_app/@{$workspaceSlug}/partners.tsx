import {
  Outlet,
  createFileRoute,
  redirect,
  useNavigate,
} from "@tanstack/react-router";
import { useEffect } from "react";
import { toast } from "sonner";

import LoadingState from "@/components/core/LoadingState";
import PageContainer from "@/components/core/PageContainer";
import { useWorkspaceModulesQuery } from "@/generated/graphql";
import app from "@/lib/config/app.config";

/**
 * Partners module layout. A build without Partners sends visitors to the
 * dashboard; a workspace that has not turned Partners on is sent to Settings,
 * where an owner or admin can turn it on
 */
const PartnersLayout = () => {
  const { organizationId, workspaceSlug } = Route.useRouteContext();
  const navigate = useNavigate();

  const { data, isLoading } = useWorkspaceModulesQuery(
    { organizationId: organizationId ?? "" },
    { enabled: !!organizationId, staleTime: 60_000 },
  );

  const partners = data?.workspaceModules.find((m) => m.id === "partners");
  // Only a confirmed "off" sends the visitor away; a failed read shows the
  // pages, whose writes the API still refuses while the module is off
  const turnedOff = !!partners && !partners.enabled;

  useEffect(() => {
    if (!turnedOff) return;

    toast.info(
      "Partners is turned off for this workspace. An owner or admin can turn it on in Settings.",
    );
    navigate({
      to: "/@{$workspaceSlug}/settings",
      params: { workspaceSlug },
      replace: true,
    });
  }, [turnedOff, navigate, workspaceSlug]);

  if (isLoading || turnedOff) {
    return (
      <PageContainer>
        <LoadingState label="Loading Partners" />
      </PageContainer>
    );
  }

  return <Outlet />;
};

export const Route = createFileRoute("/_app/@{$workspaceSlug}/partners")({
  beforeLoad: ({ params }) => {
    if (!app.modules.partners.enabled) {
      throw redirect({ to: "/@{$workspaceSlug}", params });
    }
  },
  component: PartnersLayout,
});
