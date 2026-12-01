import { describe, expect, it } from "bun:test";

import {
  companiesByPersonFrom,
  contactFiltersFromView,
  filterContacts,
} from "./filterContacts";

import type { Person } from "./types";

const person = (overrides: Partial<Person> & { id: string }): Person => ({
  organizationId: "org",
  firstName: "",
  lastName: "",
  emails: [],
  phone: null,
  avatarUrl: null,
  tags: null,
  internal: false,
  notes: null,
  customFields: {},
  createdAt: "",
  updatedAt: "",
  ...overrides,
});

const people = [
  person({
    id: "p1",
    firstName: "Priya",
    lastName: "Raman",
    emails: ["priya@northwind.com"],
    tags: ["press", "vip"],
    customFields: { stage: "customer" },
  }),
  person({
    id: "p2",
    firstName: "Daniel",
    lastName: "Brooks",
    phone: "+15125550100",
    tags: ["press"],
    notes: "Met at the trade show",
  }),
  person({
    id: "p3",
    firstName: "Mara",
    lastName: "Lindqvist",
    internal: true,
    customFields: { stage: "lead" },
  }),
];

const companiesByPerson = companiesByPersonFrom([
  { personId: "p1", companyId: "c1" },
  null,
  { personId: "p2", companyId: "c2" },
  { personId: "p2", companyId: "c1" },
]);

const none = contactFiltersFromView({});
const ids = (list: Person[]) => list.map((p) => p.id);

describe("filterContacts", () => {
  it("returns everyone with no filters", () => {
    expect(ids(filterContacts(people, none, companiesByPerson))).toEqual([
      "p1",
      "p2",
      "p3",
    ]);
  });

  it("searches names, emails, phone, tags, and notes", () => {
    const search = (term: string) =>
      ids(filterContacts(people, { ...none, search: term }, companiesByPerson));

    expect(search("RAMAN")).toEqual(["p1"]);
    expect(search("northwind.com")).toEqual(["p1"]);
    expect(search("5550100")).toEqual(["p2"]);
    expect(search("press")).toEqual(["p1", "p2"]);
    expect(search("trade show")).toEqual(["p2"]);
    expect(search("  ")).toEqual(["p1", "p2", "p3"]);
  });

  it("filters by type, company, tag, and custom fields together", () => {
    const run = (filters: Partial<typeof none>) =>
      ids(filterContacts(people, { ...none, ...filters }, companiesByPerson));

    expect(run({ type: "internal" })).toEqual(["p3"]);
    expect(run({ type: "external" })).toEqual(["p1", "p2"]);
    expect(run({ company: "c1" })).toEqual(["p1", "p2"]);
    expect(run({ company: "c1", tag: "vip" })).toEqual(["p1"]);
    expect(run({ fields: { stage: "lead" } })).toEqual(["p3"]);
  });
});

describe("contactFiltersFromView", () => {
  it("reads a saved view's stored filters", () => {
    expect(
      contactFiltersFromView({
        search: "press",
        type: "external",
        fields: "stage:customer",
        company: "c1",
        tag: "vip",
        consent: "yes",
        match: "name:ada;email:wapo.com",
        sortBy: "lastName",
      }),
    ).toEqual({
      search: "press",
      type: "external",
      fields: { stage: "customer" },
      company: "c1",
      tag: "vip",
      consent: "yes",
      match: { name: "ada", email: "wapo.com" },
    });
  });

  it("falls back to no filter for an unknown type", () => {
    expect(contactFiltersFromView({ type: "everyone" }).type).toBe("all");
  });

  it("applies a saved view to contacts", () => {
    const view = contactFiltersFromView({ tag: "press", company: "c2" });
    expect(ids(filterContacts(people, view, companiesByPerson))).toEqual([
      "p2",
    ]);
  });
});
