import type { ClientSession } from "@/lib/auth/clientSession";

/**
 * Whether a signed-in session can no longer act as its user: the identity
 * provider stopped renewing its tokens (the Omni session behind them ended or
 * was revoked), so it carries no access token and no workspaces. This app's own
 * session outlives that, so without recovery the user looks signed in but can
 * never reach a workspace
 */
export const isDeadSession = (
  session: Pick<ClientSession, "user" | "accessToken" | "organizations"> | null,
): boolean =>
  !!session?.user?.identityProviderId &&
  !session.accessToken &&
  (session.organizations ?? []).length === 0;
