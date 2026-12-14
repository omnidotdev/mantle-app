import {
  SiDiscord as DiscordIcon,
  SiGithub as GithubIcon,
  SiX as XSocialIcon,
} from "@icons-pack/react-simple-icons";
import { safeReturnPath, useIdentitySync } from "@omnidotdev/providers/react";
import { AppFooter } from "@omnidotdev/thornberry/app-footer";
import { Badge } from "@omnidotdev/thornberry/badge";
import {
  Outlet,
  createFileRoute,
  useRouteContext,
  useRouter,
  useSearch,
} from "@tanstack/react-router";
import { MenuIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { FaLinkedin as LinkedInIcon } from "react-icons/fa6";

import MantleLogo from "@/components/core/MantleLogo";
import { Button, buttonVariants } from "@/components/ui/button";
import { DEMO_PATH } from "@/features/demo/config";
import { followSignOut, followSwitch } from "@/lib/auth/followIdentity";
import { isDeadSession } from "@/lib/auth/sessionRecovery";
import signIn from "@/lib/auth/signIn";
import signOut from "@/lib/auth/signOut";
import appConfig from "@/lib/config/app.config";
import { BASE_URL } from "@/lib/config/env.config";
import cn from "@/lib/utils";

export const Route = createFileRoute("/_public")({
  component: PublicLayout,
});

function PublicLayout() {
  const router = useRouter();
  const { session, authBaseUrl } = useRouteContext({ from: "__root__" });
  const search = useSearch({ strict: false }) as { redirect?: unknown };
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // A dead session looks signed in but can never reach a workspace, so sign in
  // again (without a prompt while the Omni session is live) and land in the
  // app. One tab does it and the others follow, and a sign-in that comes back
  // dead is not retried, so it never loops; the page then offers "Sign in"
  useIdentitySync({
    authBaseUrl,
    subject: session?.user?.identityProviderId,
    authStatus: session?.authStatus,
    idpSessionHash: session?.idpSessionHash,
    onSignedOut: followSignOut,
    onSwitched: followSwitch,
    recheck: () => router.invalidate(),
  });

  // Only treat the user as "signed in" if fully provisioned (has
  // identityProviderId). A session without it is a zombie session that will
  // be cleared on next navigation, and a dead one (the identity provider
  // stopped renewing it) can never reach a workspace, so offer "Sign in" for
  // both rather than "Sign out"
  const isAuthenticated =
    !!session?.user?.identityProviderId && !isDeadSession(session);

  const handleSignIn = async () => {
    try {
      await signIn({
        // return to the page asked for, when the landing carries one
        redirectUrl: safeReturnPath(search.redirect) ?? BASE_URL,
        providerId: "omni",
      });
    } catch (error) {
      console.error("[handleSignIn] OAuth sign-in failed:", error);
    }
  };

  return (
    <div
      className="flex min-h-dvh flex-col bg-canvas"
      style={{
        // One soft warm wash behind the header and hero
        backgroundImage:
          "radial-gradient(1200px 500px at 70% -10%, color-mix(in oklch, var(--primary-300) 22%, transparent), transparent 70%)",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Early access banner */}
      <div className="border-b border-primary/15 bg-primary/10 px-4 py-2 text-center text-sm">
        <span className="text-foreground/80">
          <strong className="font-semibold text-foreground">
            {appConfig.name} is in early access.
          </strong>{" "}
          Help shape it on{" "}
          <span className="whitespace-nowrap">
            <a
              href={appConfig.organization.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 align-bottom font-medium text-primary-600 underline-offset-2 hover:underline dark:text-primary-300"
            >
              <DiscordIcon className="size-3.5" aria-hidden />
              Discord
            </a>
            .
          </span>
        </span>
      </div>

      <header className="w-full">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
          <a
            href="/"
            className="flex items-center gap-2 text-lg font-bold tracking-tight"
          >
            <MantleLogo className="h-7 text-primary-500" />
            {appConfig.name}
            <Badge className="border-primary/20 bg-primary/10 text-xs text-primary-600 dark:text-primary-300">
              Early access
            </Badge>
          </a>

          {/* Desktop nav */}
          <nav
            aria-label="Main"
            className="ml-auto hidden items-center gap-2 md:flex"
          >
            <a
              href={DEMO_PATH}
              className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Demo
            </a>
            <a
              href="/pricing"
              className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Pricing
            </a>
            <a
              href={appConfig.links.docs}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Docs
            </a>
            <a
              href={appConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <GithubIcon className="size-4" />
            </a>

            {isAuthenticated ? (
              <>
                <a href="/" className={cn(buttonVariants(), "ml-2")}>
                  Open app
                </a>
                <Button variant="outline" onClick={signOut}>
                  Sign out
                </Button>
              </>
            ) : (
              <Button onClick={handleSignIn} className="ml-2">
                Sign in
              </Button>
            )}
          </nav>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="public-mobile-menu"
            className="ml-auto md:hidden"
          >
            {mobileMenuOpen ? (
              <XIcon className="size-5" />
            ) : (
              <MenuIcon className="size-5" />
            )}
          </Button>
        </div>

        {/* Mobile menu */}
        <nav
          id="public-mobile-menu"
          aria-label="Main"
          hidden={!mobileMenuOpen}
          className="px-4 pb-3 md:hidden"
        >
          <div className="space-y-1 rounded-2xl bg-card p-2 shadow-card dark:border dark:border-border/60 dark:shadow-none">
            <a
              href={DEMO_PATH}
              className="flex h-11 items-center rounded-xl px-3 text-sm font-medium transition-colors hover:bg-accent"
            >
              Demo
            </a>
            <a
              href="/pricing"
              className="flex h-11 items-center rounded-xl px-3 text-sm font-medium transition-colors hover:bg-accent"
            >
              Pricing
            </a>
            <a
              href={appConfig.links.docs}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 items-center rounded-xl px-3 text-sm font-medium transition-colors hover:bg-accent"
            >
              Docs
            </a>
            <a
              href={appConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 items-center gap-2.5 rounded-xl px-3 text-sm font-medium transition-colors hover:bg-accent"
            >
              <GithubIcon className="size-4" />
              GitHub
            </a>
            <div className="p-1 pt-2">
              {isAuthenticated ? (
                <div className="space-y-2">
                  <a href="/" className={cn(buttonVariants(), "w-full")}>
                    Open app
                  </a>
                  <Button
                    variant="outline"
                    onClick={signOut}
                    className="w-full"
                  >
                    Sign out
                  </Button>
                </div>
              ) : (
                <Button onClick={handleSignIn} className="w-full">
                  Sign in
                </Button>
              )}
            </div>
          </div>
        </nav>
      </header>

      <main className="flex-1 overflow-x-clip">
        <Outlet />
      </main>

      <AppFooter
        className="border-t border-border bg-card/60 py-8"
        appSymbol={appConfig.icon}
        docsUrl={appConfig.links.docs}
        orgUrl={appConfig.organization.url}
        socials={
          <>
            <a
              href={appConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded p-1.5 transition-colors hover:text-foreground"
            >
              <GithubIcon className="size-5" />
            </a>
            <a
              href={appConfig.organization.discord}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Discord"
              className="rounded p-1.5 transition-colors hover:text-foreground"
            >
              <DiscordIcon className="size-5" />
            </a>
            <a
              href={appConfig.organization.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="rounded p-1.5 transition-colors hover:text-foreground"
            >
              <XSocialIcon className="size-5" />
            </a>
            <a
              href={appConfig.organization.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded p-1.5 transition-colors hover:text-foreground"
            >
              <LinkedInIcon className="size-5" />
            </a>
          </>
        }
      />
    </div>
  );
}
