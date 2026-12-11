import { fallback } from "@tanstack/zod-adapter";
import { z } from "zod";

const peopleListSearchSchema = z.object({
  tab: fallback(
    z.enum(["companies", "contacts", "network"]),
    "companies",
  ).default("companies"),
  search: fallback(z.string(), "").default(""),
  type: fallback(z.enum(["all", "internal", "external"]), "all").default("all"),
  /** What the people map groups contacts by: `company`, `tag`, `referrer`, or a select field's id */
  group: fallback(z.string(), "company").default("company"),
  /** What the people map's dot colors show: `engagement`, or `campaign:<id>` for one campaign */
  color: fallback(z.string(), "engagement").default("engagement"),
  /** What the people map's dot sizes show */
  size: fallback(z.enum(["contacts", "revenue"]), "contacts").default(
    "contacts",
  ),
  /** Draw every referral as an arrow on the people map */
  referrals: fallback(z.enum(["off", "on"]), "off").default("off"),
  /** The open saved view's id, or "" for the unfiltered list */
  view: fallback(z.string(), "").default(""),
  /** Column "contains" filters, `column:text` pairs (see people/columnMatch) */
  match: fallback(z.string(), "").default(""),
  /** Column filters: a company's id, and a tag */
  company: fallback(z.string(), "").default(""),
  tag: fallback(z.string(), "").default(""),
  /** Email consent column filter: "yes", "no", or "" for anyone */
  consent: fallback(z.enum(["", "yes", "no"]), "").default(""),
  /** Custom field filters, `fieldId:optionId` pairs (see customFields/values) */
  fields: fallback(z.string(), "").default(""),
  sortBy: fallback(z.string().optional(), undefined).default(undefined),
  sortDir: fallback(z.enum(["asc", "desc"]).optional(), undefined).default(
    undefined,
  ),
});

export { peopleListSearchSchema };
