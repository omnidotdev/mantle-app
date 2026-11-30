import { describe, expect, test } from "bun:test";

import { buildNetwork, groupByOptions } from "@/features/people/network";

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
  test("offers company, tag, then each select field", () => {
    const text = { ...pitch, id: "beat", type: "text" } as CustomField;
    expect(groupByOptions([pitch, text]).map((o) => o.value)).toEqual([
      "company",
      "tag",
      "pitch",
    ]);
  });
});
