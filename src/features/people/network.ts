import { isSelectType } from "@/features/customFields/types";
import { selectedOptions } from "@/features/customFields/values";
import { personName } from "@/features/people/types";

import type { CustomField } from "@/features/customFields/types";
import type { Company, Person } from "@/features/people/types";

/**
 * The people network is a hub-and-spoke graph: one hub per group (a company,
 * a tag, or a select field's option) and one link from each contact to every
 * group it belongs to. Contacts that share a group cluster around its hub, and
 * a contact in two groups sits between them. Links grow with the number of
 * contacts, not with its square, so large workspaces stay responsive.
 *
 * Referrals add a second kind of link, from the contact who referred someone
 * to the person they referred, drawn across the groups. Grouping by referrer
 * turns the graph into the referral tree itself: each contact who referred
 * someone is a hub, linked to the people they sent your way
 */

/** What the network groups contacts by: a company, a tag, their referrer, or a select field's id */
export type NetworkGroupBy = "company" | "tag" | "referrer" | (string & {});

/** What a hub's size shows */
export type NetworkSizeBy = "contacts" | "revenue";

/** One contact's link to a company, as the network needs it */
export interface NetworkMembership {
  companyId: string;
  personId: string;
}

/** Paid revenue, for sizing hubs by revenue */
export interface NetworkRevenue {
  byCompany: ReadonlyMap<string, number>;
  byPerson: ReadonlyMap<string, number>;
}

export interface NetworkHub {
  id: string;
  kind: "hub";
  name: string;
  /** Contacts linked to this hub */
  count: number;
  /** Paid revenue this hub stands for (its company's, or its contacts') */
  revenue: number;
  /** Where clicking the hub leads */
  target:
    | { type: "company"; companyId: string }
    | { type: "person"; personId: string }
    | { type: "search"; search: string }
    | { type: "field"; fieldId: string; optionId: string };
}

export interface NetworkPerson {
  id: string;
  kind: "person";
  name: string;
  tags: string[] | null;
}

export type NetworkNode = NetworkHub | NetworkPerson;

export interface NetworkLink {
  source: string;
  target: string;
  /** `group` ties a contact to its hub; `referral` runs from referrer to referred */
  kind: "group" | "referral";
}

export interface NetworkGraphData {
  nodes: NetworkNode[];
  links: NetworkLink[];
  /** Contacts in no group, left out of the graph */
  ungrouped: number;
}

/** The ways a workspace's network can be grouped, for the group-by control */
export const groupByOptions = (
  fields: CustomField[],
): { value: NetworkGroupBy; label: string }[] => [
  { value: "company", label: "Company" },
  { value: "tag", label: "Tag" },
  { value: "referrer", label: "Referrer" },
  ...fields
    .filter((field) => isSelectType(field.type))
    .map((field) => ({ value: field.id, label: field.label })),
];

const NO_REVENUE: NetworkRevenue = {
  byCompany: new Map(),
  byPerson: new Map(),
};

/** Build the graph for one grouping, with referral links drawn on top when asked */
export const buildNetwork = ({
  people,
  companies,
  memberships,
  fields,
  groupBy,
  showReferrals = false,
  revenue = NO_REVENUE,
}: {
  people: Person[];
  companies: Company[];
  memberships: NetworkMembership[];
  fields: CustomField[];
  groupBy: NetworkGroupBy;
  showReferrals?: boolean;
  revenue?: NetworkRevenue;
}): NetworkGraphData => {
  if (groupBy === "referrer") return buildReferralTree(people, revenue);

  const hubs = new Map<string, NetworkHub>();
  const links: NetworkLink[] = [];
  const nodes: NetworkNode[] = [];
  let ungrouped = 0;

  const companyName = new Map(companies.map((c) => [c.id, c.name]));
  const companiesOf = new Map<string, string[]>();
  for (const { personId, companyId } of memberships) {
    const list = companiesOf.get(personId) ?? [];
    list.push(companyId);
    companiesOf.set(personId, list);
  }
  const field = fields.find((f) => f.id === groupBy);

  /** The hubs one contact links to under the current grouping */
  const groupsOf = (
    person: Person,
  ): Omit<NetworkHub, "count" | "kind" | "revenue">[] => {
    if (groupBy === "company") {
      return (companiesOf.get(person.id) ?? []).flatMap((companyId) => {
        const name = companyName.get(companyId);
        if (!name) return [];
        return [
          {
            id: `company:${companyId}`,
            name,
            target: { type: "company" as const, companyId },
          },
        ];
      });
    }

    if (groupBy === "tag") {
      return (person.tags ?? []).map((tag) => ({
        id: `tag:${tag}`,
        name: tag,
        target: { type: "search" as const, search: tag },
      }));
    }

    if (!field) return [];
    return selectedOptions(field, person.customFields[field.id]).map(
      (option) => ({
        id: `field:${option.id}`,
        name: option.label,
        target: {
          type: "field" as const,
          fieldId: field.id,
          optionId: option.id,
        },
      }),
    );
  };

  const placed = new Set<string>();
  for (const person of people) {
    const groups = groupsOf(person);
    if (groups.length === 0) {
      ungrouped++;
      continue;
    }

    placed.add(person.id);
    nodes.push(personNode(person));

    for (const group of groups) {
      const personRevenue = revenue.byPerson.get(person.id) ?? 0;
      const hub = hubs.get(group.id);
      if (hub) {
        hub.count++;
        if (group.target.type !== "company") hub.revenue += personRevenue;
      } else {
        hubs.set(group.id, {
          ...group,
          kind: "hub",
          count: 1,
          // A company's revenue is its own invoices; other groups add up their contacts'
          revenue:
            group.target.type === "company"
              ? (revenue.byCompany.get(group.target.companyId) ?? 0)
              : personRevenue,
        });
      }
      links.push({ source: person.id, target: group.id, kind: "group" });
    }
  }

  // Referrals between two contacts on the graph, drawn across their groups
  if (showReferrals) {
    for (const person of people) {
      const from = person.referredById;
      if (from && placed.has(from) && placed.has(person.id)) {
        links.push({ source: from, target: person.id, kind: "referral" });
      }
    }
  }

  return { nodes: [...sortedHubs(hubs), ...nodes], links, ungrouped };
};

const personNode = (person: Person): NetworkPerson => ({
  id: person.id,
  kind: "person",
  name: personName(person),
  tags: person.tags,
});

/** Biggest hubs first, so their labels claim space before smaller ones */
const sortedHubs = (hubs: Map<string, NetworkHub>) =>
  [...hubs.values()].sort((a, b) => b.count - a.count);

/**
 * The referral tree: every contact who referred someone is a hub (sized by how
 * many people they referred, or by those people's revenue), linked to each
 * person they referred. A referrer who was referred in turn links to their own
 * referrer, so chains read as one branch
 */
const buildReferralTree = (
  people: Person[],
  revenue: NetworkRevenue,
): NetworkGraphData => {
  const byId = new Map(people.map((p) => [p.id, p]));
  const referred = new Map<string, Person[]>();
  for (const person of people) {
    const from = person.referredById;
    if (!from || !byId.has(from)) continue;
    referred.set(from, [...(referred.get(from) ?? []), person]);
  }

  const hubs = new Map<string, NetworkHub>();
  for (const [referrerId, list] of referred) {
    const referrer = byId.get(referrerId);
    if (!referrer) continue;
    hubs.set(referrerId, {
      id: referrerId,
      kind: "hub",
      name: personName(referrer),
      count: list.length,
      revenue: list.reduce(
        (sum, p) => sum + (revenue.byPerson.get(p.id) ?? 0),
        0,
      ),
      target: { type: "person", personId: referrerId },
    });
  }

  const nodes: NetworkNode[] = [];
  const links: NetworkLink[] = [];
  let ungrouped = 0;
  for (const person of people) {
    const from = person.referredById;
    const linked = !!from && hubs.has(from);
    if (!hubs.has(person.id)) {
      if (!linked) {
        ungrouped++;
        continue;
      }
      nodes.push(personNode(person));
    }
    if (linked && from) {
      links.push({ source: from, target: person.id, kind: "referral" });
    }
  }

  return { nodes: [...sortedHubs(hubs), ...nodes], links, ungrouped };
};

/**
 * Paid revenue per company and per contact, in the currency most paid
 * invoices use (totals in other currencies cannot be added to it, so they are
 * counted as left out)
 */
export const revenueFrom = (
  invoices: {
    companyId?: string | null;
    contactId?: string | null;
    total?: string | null;
    currency?: string | null;
  }[],
): NetworkRevenue & { currency: string | null; excluded: number } => {
  const counts = new Map<string, number>();
  for (const invoice of invoices) {
    const currency = invoice.currency ?? "USD";
    counts.set(currency, (counts.get(currency) ?? 0) + 1);
  }
  const currency =
    [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;

  const byCompany = new Map<string, number>();
  const byPerson = new Map<string, number>();
  let excluded = 0;
  for (const invoice of invoices) {
    if ((invoice.currency ?? "USD") !== currency) {
      excluded++;
      continue;
    }
    const total = Number(invoice.total ?? 0);
    if (!Number.isFinite(total) || total <= 0) continue;
    if (invoice.companyId) {
      byCompany.set(
        invoice.companyId,
        (byCompany.get(invoice.companyId) ?? 0) + total,
      );
    }
    if (invoice.contactId) {
      byPerson.set(
        invoice.contactId,
        (byPerson.get(invoice.contactId) ?? 0) + total,
      );
    }
  }

  return { byCompany, byPerson, currency, excluded };
};
