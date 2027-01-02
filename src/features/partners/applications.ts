import type {
  PartnerApplicationFieldsFragment,
  PartnerApplicationsQuery,
} from "@/generated/graphql";

/** An application's review state, as the API stores it */
export type ApplicationStatus = "invited" | "new" | "approved" | "declined";

/** The status filter on the Applications page */
export type ApplicationFilter = ApplicationStatus | "all";

export const APPLICATION_FILTERS: readonly ApplicationFilter[] = [
  "new",
  "invited",
  "approved",
  "declined",
  "all",
];

/** The filter a URL asks for, or New when it names none we know */
export const toApplicationFilter = (value: unknown): ApplicationFilter =>
  APPLICATION_FILTERS.find((filter) => filter === value) ?? "new";

export const APPLICATION_STATUS_LABELS: Record<ApplicationFilter, string> = {
  new: "New",
  invited: "Invited",
  approved: "Approved",
  declined: "Declined",
  all: "All",
};

/** The applications in a list, without the gaps a connection may hold */
export const applicationNodes = (
  data: PartnerApplicationsQuery | undefined,
): PartnerApplicationFieldsFragment[] =>
  (data?.partnerApplications?.nodes ?? []).flatMap((node) =>
    node ? [node] : [],
  );

/** How many applications wait for review */
export const countNew = (
  applications: readonly Pick<PartnerApplicationFieldsFragment, "status">[],
) => applications.filter((a) => a.status === "new").length;

/** How many applications each filter shows */
export const applicationCounts = (
  applications: readonly Pick<PartnerApplicationFieldsFragment, "status">[],
): Record<ApplicationFilter, number> => ({
  new: countNew(applications),
  invited: applications.filter((a) => a.status === "invited").length,
  approved: applications.filter((a) => a.status === "approved").length,
  declined: applications.filter((a) => a.status === "declined").length,
  all: applications.length,
});

/**
 * The applications a filter shows: new ones first, then newest first, so the
 * ones waiting for review always lead
 */
export const visibleApplications = <
  T extends Pick<PartnerApplicationFieldsFragment, "status" | "createdAt">,
>(
  applications: readonly T[],
  filter: ApplicationFilter,
): T[] =>
  applications
    .filter((a) => filter === "all" || a.status === filter)
    .sort((a, b) => {
      const waiting = Number(b.status === "new") - Number(a.status === "new");
      if (waiting) return waiting;

      return String(b.createdAt ?? "").localeCompare(String(a.createdAt ?? ""));
    });

/**
 * A channel an applicant gave, as a link to open: only web addresses, with
 * `https://` added when they left it off. Anything else (a handle, a script
 * URL) is shown as text, never linked
 */
export const channelLink = (
  channel: string,
): { href: string; label: string } | null => {
  const raw = channel.trim();
  if (!raw || /\s/.test(raw)) return null;

  const withScheme = /^[a-z][a-z\d+.-]*:/i.test(raw) ? raw : `https://${raw}`;

  let url: URL;
  try {
    url = new URL(withScheme);
  } catch {
    return null;
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  if (!url.hostname.includes(".")) return null;

  const path = url.pathname === "/" ? "" : url.pathname.replace(/\/$/, "");

  return {
    href: url.href,
    label: `${url.hostname.replace(/^www\./, "")}${path}`,
  };
};

/** A channel as it is compared: one page on one site, whatever the case */
const channelKey = (channel: string | null) => {
  const label = channel ? channelLink(channel)?.label : null;
  // A bare site, such as instagram.com, is nobody in particular
  return label?.includes("/") ? label.toLowerCase() : null;
};

/**
 * Applications the same person sent before this one, newest first: the same
 * email, or a channel in common when they used another
 */
export const earlierApplications = <
  T extends Pick<
    PartnerApplicationFieldsFragment,
    "rowId" | "status" | "email" | "channels" | "createdAt"
  >,
>(
  applications: readonly T[],
  application: T,
): T[] => {
  const applied = String(application.createdAt ?? "");
  const email = application.email.toLowerCase();
  const channels = new Set(application.channels.map(channelKey));
  channels.delete(null);

  return applications
    .filter(
      (a) =>
        a.rowId !== application.rowId &&
        a.status !== "invited" &&
        String(a.createdAt ?? "") < applied &&
        (a.email.toLowerCase() === email ||
          a.channels.some((channel) => channels.has(channelKey(channel)))),
    )
    .sort((a, b) =>
      String(b.createdAt ?? "").localeCompare(String(a.createdAt ?? "")),
    );
};

/** An invite's link, which its owner sends; null without a partner site */
export const inviteLink = (
  dashboardUrl: string | null | undefined,
  inviteId: string,
) => (dashboardUrl ? `${dashboardUrl}/join/${inviteId}` : null);

/** Whether an invite's link stopped working */
export const inviteExpired = (
  invite: Pick<PartnerApplicationFieldsFragment, "status" | "expiresAt">,
  now = Date.now(),
) =>
  invite.status === "invited" &&
  !!invite.expiresAt &&
  new Date(invite.expiresAt).getTime() <= now;

/** An application's date, e.g. "Dec 17, 2026" */
export const applicationDate = (iso: string | null | undefined) =>
  iso
    ? new Date(iso).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;
