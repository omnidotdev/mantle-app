import { HERALD_APP_URL } from "@/lib/config/env.config";

/**
 * Herald's editor for a new outreach email to a Herald audience. Herald owns
 * composing, approval, and sending, so Mantle links here instead of writing
 * the email itself
 */
export const heraldOutreachUrl = (
  workspaceSlug: string,
  audienceId: string,
  base: string = HERALD_APP_URL,
): string => {
  const params = new URLSearchParams({
    new: "1",
    audience: audienceId,
    kind: "outreach",
  });
  return `${base.replace(/\/+$/, "")}/@${encodeURIComponent(workspaceSlug)}/broadcasts?${params.toString()}`;
};

/** Toast copy for a refused or failed "Email in Herald" */
export const startHeraldEmailError = (code: string | undefined): string => {
  if (code === "HERALD_NOT_CONNECTED")
    return "Connect Herald in Settings to email your contacts.";
  if (code === "NOT_FOUND")
    return "That view no longer exists. Refresh the page and try again.";
  return "Couldn't open Herald. Check the Herald connection in Settings, then try again.";
};

/** Herald's list of a workspace's broadcasts, where each send's results live */
export const heraldBroadcastsUrl = (
  workspaceSlug: string,
  base: string = HERALD_APP_URL,
): string =>
  `${base.replace(/\/+$/, "")}/@${encodeURIComponent(workspaceSlug)}/broadcasts`;

/** Herald pages a Mantle link can open, within the same workspace */
export type HeraldPage =
  | "home"
  | "audiences"
  | "broadcasts"
  | "domains"
  | "settings";

const HERALD_PATHS: Record<HeraldPage, string> = {
  home: "",
  audiences: "/audiences",
  broadcasts: "/broadcasts",
  domains: "/~/domains",
  settings: "/~/settings",
};

/**
 * A page in Herald for the workspace (the same Omni workspace, so the same
 * slug), or Herald's home without one
 */
export const heraldUrl = (
  workspaceSlug: string | null,
  page: HeraldPage = "home",
  base: string = HERALD_APP_URL,
): string => {
  const root = base.replace(/\/+$/, "");
  return workspaceSlug
    ? `${root}/@${encodeURIComponent(workspaceSlug)}${HERALD_PATHS[page]}`
    : root;
};
