import { Outlet, createFileRoute } from "@tanstack/react-router";

const CampaignsLayout = () => <Outlet />;

export const Route = createFileRoute("/_app/@{$workspaceSlug}/campaigns")({
  component: CampaignsLayout,
});
