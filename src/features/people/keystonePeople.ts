/** A contact's activity, as the contact page shows where they came from */
export interface PersonActivityItem {
  kind: string;
  sourceName?: string | null;
  formName?: string | null;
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
 * Bakery" or "Newsletter sign-up"
 */
export const activityTitle = (activity: PersonActivityItem): string => {
  if (activity.kind === "keystone_newsletter") return "Newsletter sign-up";

  const form = `${formLabel(activity.formName)} form`;
  return activity.sourceName ? `${form} on ${activity.sourceName}` : form;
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
