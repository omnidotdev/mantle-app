import {
  matchesFilters,
  parseFieldFilters,
} from "@/features/customFields/values";
import {
  matchesColumns,
  parseColumnMatch,
} from "@/features/people/columnMatch";
import { personName } from "@/features/people/types";

import type { ColumnMatch } from "@/features/people/columnMatch";
import type { Person } from "@/features/people/types";
import type { ViewFilters } from "@/features/savedViews/filters";

export type ContactTypeFilter = "all" | "internal" | "external";

/** Email consent: "yes", "no", or "" for anyone */
export type ConsentFilter = "" | "yes" | "no";

/**
 * The filters the contacts list applies: free-text search, internal or
 * external, custom field filters, and the company and tag column filters
 */
export interface ContactFilters {
  search: string;
  type: ContactTypeFilter;
  /** Custom field filters, field id to option id */
  fields: Record<string, string>;
  /** A company's id, or "" for any company */
  company: string;
  /** A tag, or "" for any tag */
  tag: string;
  /** Email consent, or "" for anyone */
  consent: ConsentFilter;
  /** Column "contains" filters: name, email, phone */
  match: ColumnMatch;
}

/** The contact filters a saved view stores, so it applies outside the list */
export const contactFiltersFromView = (
  filters: ViewFilters,
): ContactFilters => ({
  search: filters.search ?? "",
  type:
    filters.type === "internal" || filters.type === "external"
      ? filters.type
      : "all",
  fields: parseFieldFilters(filters.fields ?? ""),
  company: filters.company ?? "",
  tag: filters.tag ?? "",
  consent:
    filters.consent === "yes" || filters.consent === "no"
      ? filters.consent
      : "",
  match: parseColumnMatch(filters.match ?? ""),
});

/** Which companies each contact belongs to, from company membership rows */
export const companiesByPersonFrom = (
  members: ({ personId: string; companyId: string } | null)[],
): Map<string, string[]> => {
  const map = new Map<string, string[]>();
  for (const member of members) {
    if (!member) continue;
    const list = map.get(member.personId) ?? [];
    list.push(member.companyId);
    map.set(member.personId, list);
  }
  return map;
};

/**
 * The contacts matching every filter. Search matches the name, any email,
 * the phone, any tag, or the notes, ignoring case
 */
export const filterContacts = (
  people: Person[],
  filters: ContactFilters,
  companiesByPerson: Map<string, string[]>,
): Person[] => {
  const term = filters.search.trim().toLowerCase();

  return people.filter((p) => {
    const matchesSearch =
      !term ||
      personName(p).toLowerCase().includes(term) ||
      p.emails.some((e) => e.toLowerCase().includes(term)) ||
      (p.phone ?? "").toLowerCase().includes(term) ||
      (p.tags ?? []).some((t) => t.toLowerCase().includes(term)) ||
      (p.notes ?? "").toLowerCase().includes(term);

    const matchesType =
      filters.type === "all" ||
      (filters.type === "internal" && p.internal) ||
      (filters.type === "external" && !p.internal);

    return (
      matchesSearch &&
      matchesType &&
      (!filters.company ||
        (companiesByPerson.get(p.id) ?? []).includes(filters.company)) &&
      (!filters.tag || (p.tags ?? []).includes(filters.tag)) &&
      (!filters.consent || p.emailConsent === (filters.consent === "yes")) &&
      matchesColumns(
        { name: personName(p), email: p.emails, phone: p.phone },
        filters.match,
      ) &&
      matchesFilters(p.customFields, filters.fields)
    );
  });
};
