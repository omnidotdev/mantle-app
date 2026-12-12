import { describe, expect, test } from "bun:test";

import {
  buildNetwork,
  engagementFrom,
  engagementSince,
  groupByOptions,
  heraldBroadcasts,
  heraldEngagementRecords,
  revenueFrom,
} from "@/features/people/network";

import type { CustomField } from "@/features/customFields/types";
import type { HeraldCopy } from "@/features/people/network";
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

const shape = (groups: { name: string; memberIds: string[] }[]) =>
  groups.map((g) => [g.name, g.memberIds]);

describe("buildNetwork", () => {
  test("puts each contact in its companies, biggest group first", () => {
    const map = buildNetwork({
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

    // b works at both, so appears in both
    expect(shape(map.groups)).toEqual([
      ["NYT", ["a", "b"]],
      ["WaPo", ["b"]],
    ]);
    // c has no company, so is counted, not drawn
    expect(map.ungrouped).toBe(1);
  });

  test("groups by tag", () => {
    const map = buildNetwork({
      people: [
        person("a", { tags: ["Dating", "Tech"] }),
        person("b", { tags: ["Dating"] }),
      ],
      companies: [],
      memberships: [],
      fields: [],
      groupBy: "tag",
    });

    expect(shape(map.groups)).toEqual([
      ["Dating", ["a", "b"]],
      ["Tech", ["a"]],
    ]);
  });

  test("groups by a select field's options", () => {
    const map = buildNetwork({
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

    expect(map.groups[0]).toMatchObject({
      name: "Safety",
      memberIds: ["a", "b"],
      target: { type: "field", fieldId: "pitch", optionId: "safety" },
    });
    expect(map.ungrouped).toBe(1);
  });

  test("groups by referrer, one circle per contact who referred someone", () => {
    const map = buildNetwork({
      people: [
        person("ada"),
        person("ben", { referredById: "ada" }),
        person("cal", { referredById: "ben" }),
        person("dee", { referredById: "ada" }),
      ],
      companies: [],
      memberships: [],
      fields: [],
      groupBy: "referrer",
    });

    expect(shape(map.groups)).toEqual([
      ["ada", ["ben", "dee"]],
      ["ben", ["cal"]],
    ]);
    expect(map.groups[0]?.target).toEqual({ type: "person", personId: "ada" });
    // ada was referred by no one
    expect(map.ungrouped).toBe(1);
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

describe("engagementFrom", () => {
  const now = new Date("2026-12-10T12:00:00Z");
  const sent = "2026-12-01T10:00:00.000000+00:00";

  test("keeps each contact's strongest response across campaigns", () => {
    const engagement = engagementFrom(
      [
        { personId: "a", campaignId: "c1", status: "delivered", sentAt: sent },
        {
          personId: "a",
          campaignId: "c2",
          status: "delivered",
          sentAt: sent,
          openedAt: "2026-12-02T09:00:00Z",
        },
        {
          personId: "b",
          campaignId: "c1",
          status: "delivered",
          sentAt: sent,
          openedAt: "2026-12-02T09:00:00Z",
          repliedAt: "2026-12-03T09:00:00Z",
        },
        { personId: "c", campaignId: "c1", status: "bounced", sentAt: sent },
        { personId: "d", campaignId: "c1", status: "delivered", sentAt: sent },
      ],
      { now },
    );

    expect(engagement.get("a")).toEqual({
      status: "opened",
      at: "2026-12-02T09:00:00Z",
      campaignId: "c2",
    });
    expect(engagement.get("b")?.status).toBe("replied");
    expect(engagement.get("c")?.status).toBe("bounced");
    expect(engagement.get("d")?.status).toBe("sent");
  });

  test("a bounce on the latest email shows over an older delivery", () => {
    const engagement = engagementFrom(
      [
        {
          personId: "a",
          campaignId: "old",
          status: "delivered",
          sentAt: "2026-11-01T10:00:00Z",
        },
        { personId: "a", campaignId: "new", status: "bounced", sentAt: sent },
        {
          personId: "b",
          campaignId: "old",
          status: "delivered",
          sentAt: "2026-11-01T10:00:00Z",
          openedAt: "2026-11-02T10:00:00Z",
        },
        { personId: "b", campaignId: "new", status: "bounced", sentAt: sent },
      ],
      { now },
    );
    expect(engagement.get("a")).toMatchObject({
      status: "bounced",
      campaignId: "new",
    });
    // an open still says more than the bounce that followed it
    expect(engagement.get("b")?.status).toBe("opened");
  });

  test("counts a click as an open", () => {
    const engagement = engagementFrom(
      [
        {
          personId: "a",
          campaignId: "c1",
          status: "delivered",
          sentAt: sent,
          clickedAt: "2026-12-02T09:00:00Z",
        },
      ],
      { now },
    );
    expect(engagement.get("a")?.status).toBe("opened");
  });

  test("overall engagement only looks at the last 90 days", () => {
    const engagement = engagementFrom(
      [
        {
          personId: "a",
          campaignId: "old",
          status: "delivered",
          sentAt: "2026-06-01T10:00:00Z",
          repliedAt: "2026-06-02T10:00:00Z",
        },
      ],
      { now },
    );
    expect(engagement.has("a")).toBe(false);
  });

  test("one campaign shows only that campaign's results, at any age", () => {
    const records = [
      {
        personId: "a",
        campaignId: "old",
        status: "delivered",
        sentAt: "2026-06-01T10:00:00Z",
        repliedAt: "2026-06-02T10:00:00Z",
      },
      { personId: "b", campaignId: "new", status: "delivered", sentAt: sent },
    ];
    const engagement = engagementFrom(records, { campaignId: "old", now });
    expect(engagement.get("a")?.status).toBe("replied");
    expect(engagement.has("b")).toBe(false);
  });

  test("skips sends whose contact was deleted", () => {
    expect(
      engagementFrom(
        [
          {
            personId: null,
            campaignId: "c1",
            status: "delivered",
            sentAt: sent,
          },
        ],
        { now },
      ).size,
    ).toBe(0);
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

  test("company groups carry their own revenue, other groups their contacts'", () => {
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
    const base = { people, companies, memberships, fields: [], revenue };

    const byCompany = buildNetwork({ ...base, groupBy: "company" });
    expect(byCompany.groups.find((g) => g.id === "company:nyt")).toMatchObject({
      revenue: 300,
    });

    const byReferrer = buildNetwork({ ...base, groupBy: "referrer" });
    expect(byReferrer.groups[0]).toMatchObject({ name: "ada", revenue: 500 });
  });

  test("no paid invoices means no currency", () => {
    expect(revenueFrom([]).currency).toBeNull();
  });
});

describe("Herald email on the map", () => {
  const now = new Date("2026-12-11T15:30:00.000Z");
  const copy = (overrides: Partial<HeraldCopy> = {}): HeraldCopy => ({
    messageId: "m-1",
    personId: "p-1",
    broadcastId: "b-1",
    broadcastName: "Press pitch",
    state: "delivered",
    sentAt: "2026-12-10T10:00:00.000Z",
    ...overrides,
  });

  test("the window starts at a day boundary, so it holds all day", () => {
    expect(engagementSince(now)).toBe("2026-09-12T00:00:00.000Z");
    expect(engagementSince(new Date("2026-12-11T23:59:00.000Z"))).toBe(
      engagementSince(now),
    );
  });

  test("Herald copies count like campaign email", () => {
    const records = heraldEngagementRecords([
      copy({
        personId: "replied",
        state: "replied",
        repliedAt: "2026-12-10T12:00:00.000Z",
      }),
      copy({
        personId: "opened",
        state: "opened",
        openedAt: "2026-12-10T11:00:00.000Z",
      }),
      copy({ personId: "sent", state: "sent" }),
      copy({ personId: "bounced", state: "bounced" }),
    ]);
    const engagement = engagementFrom(records, { now });
    expect(engagement.get("replied")?.status).toBe("replied");
    expect(engagement.get("opened")?.status).toBe("opened");
    expect(engagement.get("sent")?.status).toBe("sent");
    expect(engagement.get("bounced")?.status).toBe("bounced");
  });

  test("a broadcast can be picked like a campaign", () => {
    const records = heraldEngagementRecords([
      copy({
        personId: "a",
        broadcastId: "b-1",
        state: "replied",
        repliedAt: "2026-12-10T12:00:00.000Z",
      }),
      copy({ personId: "b", broadcastId: "b-2" }),
    ]);
    const onlyFirst = engagementFrom(records, { campaignId: "b-1", now });
    expect([...onlyFirst.keys()]).toEqual(["a"]);
  });

  test("lists each broadcast once, with its latest send", () => {
    expect(
      heraldBroadcasts([
        copy({ messageId: "1", sentAt: "2026-12-01T00:00:00.000Z" }),
        copy({ messageId: "2", sentAt: "2026-12-05T00:00:00.000Z" }),
        copy({ messageId: "3", broadcastId: null }),
      ]),
    ).toEqual([
      { rowId: "b-1", name: "Press pitch", sentAt: "2026-12-05T00:00:00.000Z" },
    ]);
  });
});
