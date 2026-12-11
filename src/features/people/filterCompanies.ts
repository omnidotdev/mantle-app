import { matchesFilters } from "@/features/customFields/values";
import { matchesColumns } from "@/features/people/columnMatch";
import { companyLocation } from "@/features/people/records";

import type { ColumnMatch } from "@/features/people/columnMatch";
import type { Company } from "@/features/people/types";

/**
 * The companies matching the companies list's filters. Search matches the
 * name, industry, email, phone, website, or location, ignoring case
 */
export const filterCompanies = (
  companies: Company[],
  search: string,
  fields: Record<string, string>,
  match: ColumnMatch,
): Company[] => {
  const term = search.trim().toLowerCase();

  return companies.filter(
    (c) =>
      (!term ||
        [
          c.name,
          c.industry,
          c.email,
          c.phone,
          c.website,
          companyLocation(c),
        ].some((field) => (field ?? "").toLowerCase().includes(term))) &&
      matchesColumns(
        {
          name: c.name,
          industry: c.industry,
          email: c.email,
          phone: c.phone,
          location: companyLocation(c),
        },
        match,
      ) &&
      matchesFilters(c.customFields, fields),
  );
};
