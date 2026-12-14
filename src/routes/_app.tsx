import {
  SessionRecoveryNotice,
  useIdentitySync,
} from "@omnidotdev/providers/react";
import {
  Outlet,
  createFileRoute,
  redirect,
  useRouter,
} from "@tanstack/react-router";

import { buttonVariants } from "@/components/ui/button";
import useIsDemo from "@/features/demo/useIsDemo";
import { followSignOut, followSwitch } from "@/lib/auth/followIdentity";

/**
 * Authenticated area gate. Workspace resolution and the app shell live one
 * level deeper, in the `@{$workspaceSlug}` handle layout, so the active
 * workspace is always carried in the URL rather than a global switcher.
 */
export const Route = createFileRoute("/_app")({
  beforeLoad: async ({ context: { session }, location }) => {
    // keep the page asked for (an email link, say) through sign-in
    if (!session?.user) {
      throw redirect({ to: "/", search: { redirect: location.href } });
    }
  },
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  const router = useRouter();
  const { session, authBaseUrl } = Route.useRouteContext();
  const isDemo = useIsDemo();

  // Stay signed in as the same account as Omni (follow a switch or sign-out
  // made in another app), and restore a sign-in Omni ended, once across every
  // tab so tabs never race each other's sign-in. The demo's sample session
  // never asks Gatekeeper
  const { recovery, signInAgain } = useIdentitySync({
    authBaseUrl: isDemo ? undefined : authBaseUrl,
    subject: isDemo ? undefined : session?.user?.identityProviderId,
    authStatus: isDemo ? undefined : session?.authStatus,
    idpSessionHash: isDemo ? undefined : session?.idpSessionHash,
    onSignedOut: followSignOut,
    onSwitched: followSwitch,
    recheck: () => router.invalidate(),
  });

  // A sign-in that ended shows a short wait while it is restored, or a "Sign
  // in again" prompt, never empty workspace pages
  if (recovery !== "idle") {
    return (
      <SessionRecoveryNotice
        recovery={recovery}
        onSignIn={signInAgain}
        className="container mx-auto flex flex-col items-center gap-3 px-4 py-24 text-center"
        titleClassName="text-xl font-semibold"
        textClassName="text-sm text-muted-foreground"
        buttonClassName={buttonVariants({ className: "mt-2" })}
      />
    );
  }

  return <Outlet />;
}
