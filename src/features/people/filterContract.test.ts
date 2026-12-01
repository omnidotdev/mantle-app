import { describe, expect, it } from "bun:test";

import contract from "./__fixtures__/peopleFilterCases.json";
import {
  companiesByPersonFrom,
  contactFiltersFromView,
  filterContacts,
} from "./filterContacts";

import type { Person } from "./types";

/**
 * The shared people-filter contract. mantle-api runs the same file against its
 * server-side resolver, so the app's instant filtering and the API (which
 * other products read saved views through) can never disagree. Copy the file
 * from mantle-api (`src/__tests__/fixtures/peopleFilterCases.json`) when it
 * changes
 */
const people: Person[] = contract.people.map((p) => ({
  id: p.id,
  organizationId: "org",
  firstName: p.firstName,
  lastName: p.lastName,
  emails: p.emails,
  phone: p.phone ?? null,
  avatarUrl: null,
  tags: p.tags ?? null,
  internal: p.internal,
  emailConsent: p.emailConsent,
  notes: p.notes ?? null,
  customFields: p.customFields as Person["customFields"],
  createdAt: "",
  updatedAt: "",
}));

const companiesByPerson = companiesByPersonFrom(contract.companyMembers);

describe("people filter contract", () => {
  for (const testCase of contract.cases) {
    it(testCase.name, () => {
      const filters = contactFiltersFromView(
        testCase.filters as Record<string, string>,
      );
      const ids = filterContacts(people, filters, companiesByPerson)
        .map((p) => p.id)
        .sort();
      expect(ids).toEqual(testCase.expected);
    });
  }
});
