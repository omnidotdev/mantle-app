import { toValues } from "@/features/customFields/values";

import type { AllCompaniesQuery, AllPeopleQuery } from "@/generated/graphql";
import type { Company, Person } from "./types";

type PersonNode = NonNullable<
  NonNullable<AllPeopleQuery["people"]>["nodes"][number]
>;
type CompanyNode = NonNullable<
  NonNullable<AllCompaniesQuery["companies"]>["nodes"][number]
>;

/** A person from the people list query, in the shape every people surface uses */
export const toPerson = (node: PersonNode): Person => ({
  id: node.rowId,
  organizationId: node.organizationId,
  firstName: node.firstName,
  middleName: node.middleName ?? null,
  lastName: node.lastName,
  emails: (node.emails as string[]) ?? [],
  phone: node.phone ?? null,
  avatarUrl: node.avatarUrl ?? null,
  tags: (node.tags as string[]) ?? null,
  internal: node.internal ?? false,
  emailConsent: node.emailConsent ?? false,
  notes: node.notes ?? null,
  referredById: node.referredById ?? null,
  customFields: toValues(node.customFields),
  createdAt: node.createdAt ?? "",
  updatedAt: node.updatedAt ?? "",
});

/** A company from the companies list query */
export const toCompany = (node: CompanyNode): Company => ({
  id: node.rowId,
  organizationId: node.organizationId,
  name: node.name,
  website: node.website ?? null,
  industry: node.industry ?? null,
  phone: node.phone ?? null,
  email: node.email ?? null,
  addressLine1: node.addressLine1 ?? null,
  addressLine2: node.addressLine2 ?? null,
  city: node.city ?? null,
  state: node.state ?? null,
  postalCode: node.postalCode ?? null,
  country: node.country ?? null,
  notes: node.notes ?? null,
  customFields: toValues(node.customFields),
  createdAt: node.createdAt ?? "",
  updatedAt: node.updatedAt ?? "",
});

/** Every person in a people list query result */
export const peopleFrom = (data: AllPeopleQuery | undefined): Person[] =>
  (data?.people?.nodes ?? []).flatMap((node) => (node ? [toPerson(node)] : []));

/** Every company in a companies list query result */
export const companiesFrom = (data: AllCompaniesQuery | undefined): Company[] =>
  (data?.companies?.nodes ?? []).flatMap((node) =>
    node ? [toCompany(node)] : [],
  );

/** A website as a bare host for display ("https://www.pallas.archi/" reads "pallas.archi") */
export const websiteHost = (website: string | null | undefined): string => {
  if (!website) return "";
  try {
    const url = new URL(
      /^[a-z][a-z\d+.-]*:\/\//i.test(website) ? website : `https://${website}`,
    );
    return url.host.replace(/^www\./, "");
  } catch {
    return website.replace(/^https?:\/\//i, "").replace(/\/$/, "");
  }
};

/** A link-safe website URL, or null when the value is not one */
export const websiteUrl = (
  website: string | null | undefined,
): string | null => {
  if (!website) return null;
  try {
    const url = new URL(
      /^[a-z][a-z\d+.-]*:\/\//i.test(website) ? website : `https://${website}`,
    );
    return url.protocol === "https:" || url.protocol === "http:"
      ? url.href
      : null;
  } catch {
    return null;
  }
};

/** City and region on one line ("Portland, OR"), country only when there is nothing else */
export const companyLocation = (
  company: Pick<Company, "city" | "state" | "country">,
): string => {
  const local = [company.city, company.state].filter(Boolean).join(", ");
  return local || company.country || "";
};
