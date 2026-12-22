/** A contact's activity, as the contact page shows where they came from */
export interface PersonActivityItem {
  /** `keystone.form`, `keystone.newsletter` or `blink.signup` */
  source: string;
  formName?: string | null;
  /** The site's name, read live from Keystone with the message */
  siteName?: string | null;
}

/** A form name as people read it: `rsvp` reads RSVP, `contact` Contact */
const formLabel = (formName: string | null | undefined): string => {
  const name = (formName ?? "").replace(/[-_]+/g, " ").trim();
  if (!name) return "Form";
  if (name.length <= 4 && !name.includes(" ")) return name.toUpperCase();
  return `${name.charAt(0).toUpperCase()}${name.slice(1)}`;
};

/**
 * Where an activity says the contact came from, e.g. "Contact form on Ada's
 * Bakery" or "Newsletter sign-up". A Blink signup reads "Email signup", and
 * the contact page adds a link to Blink after it
 */
export const activityTitle = (activity: PersonActivityItem): string => {
  if (activity.source === "keystone.newsletter") return "Newsletter sign-up";
  if (activity.source === "blink.signup") return "Email signup";

  const form = `${formLabel(activity.formName)} form`;
  return activity.siteName ? `${form} on ${activity.siteName}` : form;
};

/** The day an activity happened, e.g. "Dec 16, 2026" */
export const activityDate = (iso: string): string => {
  const date = new Date(iso);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
};

/**
 * Why some people from Keystone are missing, naming the tier that lifts the
 * limit; empty when none were skipped
 */
export const skippedNotice = (skipped: number): string => {
  if (skipped <= 0) return "";

  const who = skipped === 1 ? "1 person wasn't" : `${skipped} people weren't`;
  return `${who} added because your plan's contact limit is reached. Pro and Team have no contact limit.`;
};
