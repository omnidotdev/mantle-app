import { describe, expect, test } from "bun:test";

import {
  buildNetwork,
  groupByOptions,
  revenueFrom,
} from "@/features/people/network";

import type { CustomField } from "@/features/customFields/types";
import type { Company, Person } from "@/features/people/types";

const person = (id: string, overrides: Partial<Person> = {}): Person => ({
  id,
  organizationId: "org",
  firstName: id,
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

const company = (id: string, name: string) =>
  ({ id, name }) as unknown as Company;

const pitch = {
  id: "pitch",
  type: "select",
  label: "Pitch angle",
  options: [
    { id: "safety", label: "Safety" },
    { id: "dating", label: "Dating" },
  ],
} as unknown as CustomField;

describe("buildNetwork", () => {
  test("links each contact to its companies, one hub per company", () => {
    const graph = buildNetwork({
      people: [person("a"), person("b"), person("c")],
      companies: [company("nyt", "NYT"), company("wapo", "WaPo")],
      memberships: [
        { personId: "a", companyId: "nyt" },
        { personId: "b", companyId: "nyt" },
        { personId: "b", companyId: "wapo" },
      ],
      fields: [],
      groupBy: "company",
    });

    const hubs = graph.nodes.filter((n) => n.kind === "hub");
    expect(hubs.map((h) => [h.name, h.kind === "hub" && h.count])).toEqual([
      ["NYT", 2],
      ["WaPo", 1],
    ]);
    expect(graph.links).toHaveLength(3);
    // c has no company, so it is counted, not drawn
    expect(graph.ungrouped).toBe(1);
    expect(graph.nodes.some((n) => n.id === "c")).toBe(false);
  });

  test("groups by tag", () => {
    const graph = buildNetwork({
      people: [
        person("a", { tags: ["Dating", "Tech"] }),
        person("b", { tags: ["Dating"] }),
      ],
      companies: [],
      memberships: [],
      fields: [],
      groupBy: "tag",
    });

    expect(graph.nodes.filter((n) => n.kind === "hub")).toHaveLength(2);
    expect(graph.links).toHaveLength(3);
  });

  test("groups by a select field's options", () => {
    const graph = buildNetwork({
      people: [
        person("a", { customFields: { pitch: "safety" } }),
        person("b", { customFields: { pitch: "safety" } }),
        person("c"),
      ],
      companies: [],
      memberships: [],
      fields: [pitch],
      groupBy: "pitch",
    });

    const hub = graph.nodes.find((n) => n.kind === "hub");
    expect(hub).toMatchObject({
      name: "Safety",
      count: 2,
      target: { type: "field", fieldId: "pitch", optionId: "safety" },
    });
    expect(graph.ungrouped).toBe(1);
  });

  test("keeps links linear in the number of contacts", () => {
    const people = Array.from({ length: 500 }, (_, i) =>
      person(`p${i}`, { tags: ["Business"] }),
    );
    const graph = buildNetwork({
      people,
      companies: [],
      memberships: [],
      fields: [],
      groupBy: "tag",
    });

    expect(graph.links).toHaveLength(500);
  });
});

describe("groupByOptions", () => {
  test("offers company, tag, referrer, then each select field", () => {
    const text = { ...pitch, id: "beat", type: "text" } as CustomField;
    expect(groupByOptions([pitch, text]).map((o) => o.value)).toEqual([
      "company",
      "tag",
      "referrer",
      "pitch",
    ]);
  });
});

describe("referrals", () => {
  const companies = [company("nyt", "NYT"), company("wapo", "WaPo")];
  const memberships = [
    { personId: "ada", companyId: "nyt" },
    { personId: "ben", companyId: "wapo" },
    { personId: "cal", companyId: "wapo" },
  ];
  const people = [
    person("ada"),
    person("ben", { referredById: "ada" }),
    person("cal", { referredById: "ben" }),
    person("dee", { referredById: "ada" }),
  ];

  test("draws referrals across groups only when asked, between contacts on the graph", () => {
    const base = {
      people,
      companies,
      memberships,
      fields: [],
      groupBy: "company",
    };
    expect(
      buildNetwork(base).links.filter((l) => l.kind === "referral"),
    ).toHaveLength(0);

    const referrals = buildNetwork({
      ...base,
      showReferrals: true,
    }).links.filter((l) => l.kind === "referral");
    // dee has no company, so is not on the graph and their referral is not drawn
    expect(referrals.map((l) => [l.source, l.target])).toEqual([
      ["ada", "ben"],
      ["ben", "cal"],
    ]);
  });

  test("grouping by referrer builds the referral tree", () => {
    const graph = buildNetwork({
      people: [...people, person("eve")],
      companies,
      memberships,
      fields: [],
      groupBy: "referrer",
    });

    const hubs = graph.nodes.filter((n) => n.kind === "hub");
    expect(hubs.map((h) => [h.id, h.kind === "hub" && h.count])).toEqual([
      ["ada", 2],
      ["ben", 1],
    ]);
    // ben is a hub (they referred cal) and still hangs off ada, so chains read as one branch
    expect(graph.links.map((l) => [l.source, l.target])).toEqual([
      ["ada", "ben"],
      ["ben", "cal"],
      ["ada", "dee"],
    ]);
    // eve neither referred nor was referred
    expect(graph.ungrouped).toBe(1);
    expect(
      graph.nodes.filter((n) => n.kind === "person").map((n) => n.id),
    ).toEqual(["cal", "dee"]);
  });
});

describe("revenue", () => {
  test("adds up paid invoices in the main currency and counts the rest as left out", () => {
    const revenue = revenueFrom([
      { companyId: "nyt", contactId: "ada", total: "100", currency: "USD" },
      { companyId: "nyt", contactId: null, total: "50.5", currency: "USD" },
      { companyId: "wapo", contactId: "ben", total: "900", currency: "EUR" },
    ]);

    expect(revenue.currency).toBe("USD");
    expect(revenue.excluded).toBe(1);
    expect(revenue.byCompany.get("nyt")).toBe(150.5);
    expect(revenue.byCompany.has("wapo")).toBe(false);
    expect(revenue.byPerson.get("ada")).toBe(100);
  });

  test("company hubs carry their own revenue, referrers the revenue of who they referred", () => {
    const revenue = revenueFrom([
      { companyId: "nyt", contactId: "ben", total: "300", currency: "USD" },
      { companyId: "wapo", contactId: "cal", total: "200", currency: "USD" },
    ]);
    const people = [
      person("ada"),
      person("ben", { referredById: "ada" }),
      person("cal", { referredById: "ada" }),
    ];
    const memberships = [
      { personId: "ben", companyId: "nyt" },
      { personId: "cal", companyId: "wapo" },
    ];
    const companies = [company("nyt", "NYT"), company("wapo", "WaPo")];

    const byCompany = buildNetwork({
      people,
      companies,
      memberships,
      fields: [],
      groupBy: "company",
      revenue,
    });
    expect(byCompany.nodes.find((n) => n.id === "company:nyt")).toMatchObject({
      revenue: 300,
    });

    const tree = buildNetwork({
      people,
      companies,
      memberships,
      fields: [],
      groupBy: "referrer",
      revenue,
    });
    expect(tree.nodes.find((n) => n.id === "ada")).toMatchObject({
      kind: "hub",
      count: 2,
      revenue: 500,
    });
  });

  test("no paid invoices means no currency", () => {
    expect(revenueFrom([]).currency).toBeNull();
  });
});
