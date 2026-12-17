import type { CustomFieldValues } from "@/features/customFields/types";

export interface Company {
  id: string;
  organizationId: string;
  name: string;
  website: string | null;
  industry: string | null;
  phone: string | null;
  email: string | null;
  addressLine1: string | null;
  addressLine2: string | null;
  city: string | null;
  state: string | null;
  postalCode: string | null;
  country: string | null;
  notes: string | null;
  customFields: CustomFieldValues;
  createdAt: string;
  updatedAt: string;
}

export interface Person {
  id: string;
  organizationId: string;
  firstName: string;
  /** Optional, shown with the full name on the contact's page and in agreements */
  middleName?: string | null;
  lastName: string;
  emails: string[];
  phone: string | null;
  avatarUrl: string | null;
  tags: string[] | null;
  internal: boolean;
  /** Agreed to receive marketing email; Herald audiences read from Mantle only include these people */
  emailConsent: boolean;
  notes: string | null;
  /** The contact who referred this one */
  referredById?: string | null;
  customFields: CustomFieldValues;
  createdAt: string;
  updatedAt: string;
}

export const COMMON_TAGS = [
  "employee",
  "client",
  "prospect",
  "active",
  "inactive",
  "design",
  "engineering",
  "research",
  "leadership",
  "contractor",
] as const;

/**
 * A person's display name. The last name is optional (people who go by one
 * name, shared inboxes such as a newsroom tips desk), so join only the parts
 * that are set
 */
export const personName = (person: {
  firstName?: string | null;
  lastName?: string | null;
}): string =>
  [person.firstName, person.lastName]
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(" ");

/**
 * A person's full name with their middle name, for their own page. Lists,
 * avatars, search and sorting use {@link personName}
 */
export const fullPersonName = (person: {
  firstName?: string | null;
  middleName?: string | null;
  lastName?: string | null;
}): string =>
  [person.firstName, person.middleName, person.lastName]
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(" ");
