import { redactSessionToken } from "@omnidotdev/providers/auth";
import { getCookie } from "@tanstack/react-start/server";
import { betterAuth } from "better-auth";
import { customSession, genericOAuth } from "better-auth/plugins";
import { tanstackStartCookies } from "better-auth/tanstack-start";

import { authCache } from "@/lib/auth/authCache";
import {
  AUTH_BASE_URL,
  AUTH_CLIENT_ID,
  AUTH_CLIENT_SECRET,
  BASE_URL,
  TRUSTED_PROXIES,
} from "@/lib/config/env.config";

const { AUTH_SECRET } = process.env;

type OAuthConfig = Parameters<typeof genericOAuth>[0]["config"][number];

/**
 * Omni (Gatekeeper) sign-in provider. It forces no `prompt`, so a live Omni
 * session signs the user straight in. Switching accounts uses
 * `prompt=select_account`, and sign-out ends the Omni session too, so another
 * account can sign in afterwards
 */
export const omniOAuthConfig = ({
  clientId,
  clientSecret,
  authBaseUrl,
}: {
  clientId: string;
  clientSecret: string;
  authBaseUrl: string;
}): OAuthConfig => ({
  providerId: "omni",
  clientId,
  clientSecret,
  discoveryUrl: `${authBaseUrl}/.well-known/openid-configuration`,
  scopes: ["openid", "profile", "email", "offline_access", "organization"],
  accessType: "offline",
  pkce: true,
  mapProfileToUser: (profile) => ({
    name: profile.name,
    email: profile.email,
    // better-auth 1.7 types these OIDC claims as unknown; coerce to the
    // OAuthMappedUser shape (emailVerified?: boolean, image?: string)
    emailVerified: profile.email_verified === true,
    image: typeof profile.picture === "string" ? profile.picture : undefined,
  }),
});

// Build genericOAuth config array based on available credentials
const oauthConfigs: OAuthConfig[] = [];

// Omni/Gatekeeper OAuth
if (AUTH_CLIENT_ID && AUTH_CLIENT_SECRET && AUTH_BASE_URL) {
  oauthConfigs.push(
    omniOAuthConfig({
      clientId: AUTH_CLIENT_ID,
      clientSecret: AUTH_CLIENT_SECRET,
      authBaseUrl: AUTH_BASE_URL,
    }),
  );
}

// Build plugins array
const plugins = [];

if (oauthConfigs.length > 0) {
  plugins.push(genericOAuth({ config: oauthConfigs }));
}

plugins.push(
  // Keep the session token out of get-session responses, so page scripts
  // can never read it
  redactSessionToken(),
  customSession(async ({ user, session }) => {
    // Try to get cached auth data (identityProviderId)
    let identityProviderId: string | null = null;

    const cachedValue = getCookie(authCache.cookieName);
    if (cachedValue) {
      const cached = await authCache.decrypt(cachedValue);
      if (cached) {
        identityProviderId = cached.identityProviderId;
      }
    }

    // If cache miss, getAuth() will sync with the API and populate the cache

    return {
      user: {
        ...user,
        identityProviderId,
      },
      session,
    };
  }),
  // NB: must be the last plugin in the array
  tanstackStartCookies(),
);

/**
 * Auth server client.
 */
const auth = betterAuth({
  baseURL: BASE_URL,
  basePath: "/api/auth",
  secret: AUTH_SECRET,
  // Trust the app's own origin for auth requests
  trustedOrigins: BASE_URL ? [BASE_URL] : [],
  session: {
    // Extend session expiration to 30 days
    expiresIn: 60 * 60 * 24 * 30,
    // Refresh session if older than 1 day
    updateAge: 60 * 60 * 24,
    // Enable cookie caching for stateless session validation
    cookieCache: {
      enabled: true,
      // Match session expiration so OAuth tokens (stored in account_data cookie
      // with the same maxAge) don't expire before the session itself
      maxAge: 60 * 60 * 24 * 30,
      // Use encrypted JWE for security
      strategy: "jwe",
      // Auto-refresh cookie before expiry
      refreshCache: true,
    },
  },
  account: {
    // Store OAuth tokens in a signed cookie for stateless mode
    storeAccountCookie: true,
  },
  emailAndPassword: {
    enabled: false,
  },
  advanced: {
    // Resolve the real client IP so Better Auth rate-limit buckets are keyed
    // per client. Behind Cloudflare that is `cf-connecting-ip`; without it
    // (self-hosted, or a request that skipped Cloudflare) fall back to the
    // proxy's `x-forwarded-for`, then `x-real-ip`. A multi-hop forwarded chain
    // resolves only through TRUSTED_PROXIES (CIDRs of the proxies in front of
    // the app). An unresolved IP collapses every request into one shared
    // bucket, sharing the per-IP browser limits (e.g. /sign-in at 3/10s)
    // across all users
    ipAddress: {
      ipAddressHeaders: ["cf-connecting-ip", "x-forwarded-for", "x-real-ip"],
      ...(TRUSTED_PROXIES.length > 0 && { trustedProxies: TRUSTED_PROXIES }),
    },
    // Use custom cookie prefix to avoid collision with IDP cookies
    cookiePrefix: "mantle",
  },
  plugins,
});

export default auth;
