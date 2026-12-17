import type { OrganizationClaim } from "@omnidotdev/providers/auth";

/**
 * A new workspace profile starts from the workspace's Omni identity: its name
 * as the company name, its logo, and its first public link as the website.
 * Prefill only: the business identity on quotes and invoices is its own, so a
 * saved profile is never changed by the workspace (plan
 * `2026-12-17-follow-omni-identity.md`)
 */
export interface WorkspacePrefill {
  companyName: string;
  logoUrl: string | null;
  website: string | null;
}

/** The prefill for a workspace that has no saved profile yet */
export const workspacePrefill = (
  workspace: Pick<OrganizationClaim, "name" | "logo" | "links"> | undefined,
): WorkspacePrefill | null => {
  if (!workspace) return null;

  // Claims carry public links first-class; a members-only link is never a
  // public website
  const website =
    workspace.links?.find((link) => link.visibility !== "members")?.url ?? null;

  return {
    companyName: workspace.name.trim(),
    logoUrl: workspace.logo?.trim() || null,
    website,
  };
};
