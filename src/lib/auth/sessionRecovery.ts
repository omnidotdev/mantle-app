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

/** Session storage key holding when automatic recovery last ran */
const RECOVERY_KEY = "mantle:sessionRecoveryAt";

/** Minimum gap between automatic recoveries, so a failing one never loops */
export const RECOVERY_COOLDOWN_MS = 5 * 60 * 1000;

/**
 * Claim the right to recover a dead session automatically, at most once per
 * cooldown. A recovery that comes back to a dead session again waits out the
 * cooldown, leaving the page signed out with a sign-in button instead of
 * redirecting in a loop
 */
export const claimRecovery = (
  storage: Pick<Storage, "getItem" | "setItem">,
  now: number,
): boolean => {
  const lastAttemptAt = Number(storage.getItem(RECOVERY_KEY));

  if (lastAttemptAt > 0 && now - lastAttemptAt < RECOVERY_COOLDOWN_MS) {
    return false;
  }

  storage.setItem(RECOVERY_KEY, String(now));

  return true;
};
