/**
 * Environment configuration.
 * Public vars use the VITE_ prefix; server-only vars (auth secrets) do not.
 */
declare global {
  interface Window {
    /** Public runtime config injected by the root route (see server/functions/env) */
    __ENV__?: Record<string, string>;
  }
}

// The runtime environment wins over values inlined at build time, so one image
// serves any deployment (a self-hosted instance included). On the server that
// is the live `process.env`; on the client it is `window.__ENV__`, which the
// root route injects from the same server env, so hydrated values match
const env =
  typeof window === "undefined"
    ? { ...import.meta.env, ...process.env }
    : { ...import.meta.env, ...(window.__ENV__ ?? {}) };

export const API_URL = env.VITE_API_URL ?? "https://localhost:4000";
export const API_GRAPHQL_URL = `${API_URL}/graphql`;

// Auth config
const PORT = env.VITE_PORT ?? 3000;
/**
 * Public URL of this app. On the server a plain `BASE_URL` is read from
 * `process.env` directly: Vite's own `import.meta.env.BASE_URL` (the asset
 * base path, "/", which `bun test` also sets since Bun 1.5) would stand in for
 * it in the merged env when it is unset. The browser keeps the merged value
 * ("/" unless `VITE_BASE_URL` is set), which sign-in redirects use as a
 * relative path
 */
export const BASE_URL =
  env.VITE_BASE_URL ||
  (typeof window === "undefined" ? process.env.BASE_URL : env.BASE_URL) ||
  `https://localhost:${PORT}`;
export const AUTH_BASE_URL = env.AUTH_BASE_URL || env.VITE_AUTH_BASE_URL;
export const AUTH_CLIENT_ID = env.AUTH_CLIENT_ID;

/** Omni account hub, where workspaces are created and managed */
export const ACCOUNT_URL = env.VITE_ACCOUNT_URL;

/** Herald's dashboard, where email to contacts is written and sent */
export const HERALD_APP_URL =
  env.VITE_HERALD_APP_URL || "https://herald.omni.dev";

/** Signet, where partner agreements and tax forms are signed and kept */
export const SIGNET_APP_URL =
  env.VITE_SIGNET_APP_URL || "https://signet.omni.dev";

/** Keystone, where the workspace's sites are built and published */
export const KEYSTONE_APP_URL =
  env.VITE_KEYSTONE_APP_URL || "https://keystone.omni.dev";
export const AUTH_CLIENT_SECRET = env.AUTH_CLIENT_SECRET;

// Internal auth URL for server-to-server communication (Docker service name)
// Falls back to AUTH_BASE_URL for non-Docker environments
export const AUTH_INTERNAL_URL =
  typeof window === "undefined"
    ? process.env.AUTH_INTERNAL_URL || AUTH_BASE_URL
    : AUTH_BASE_URL;

/**
 * Self-host with an OpenID Connect provider other than Omni Gatekeeper: give a
 * signed-in user without workspace claims a personal workspace. Server-only;
 * mantle-api needs the same setting
 */
export const PERSONAL_WORKSPACE_FALLBACK =
  typeof window === "undefined" &&
  process.env.PERSONAL_WORKSPACE_FALLBACK === "true";

/**
 * CIDRs of the reverse proxies in front of the app, comma-separated
 * (server-only). Lets sign-in rate limiting resolve the client IP from a
 * multi-hop `x-forwarded-for` when no Cloudflare header is present
 */
export const TRUSTED_PROXIES: string[] =
  typeof window === "undefined"
    ? (process.env.TRUSTED_PROXIES ?? "")
        .split(",")
        .map((cidr) => cidr.trim())
        .filter(Boolean)
    : [];
