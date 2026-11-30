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
 * contacts, not with its square, so large workspaces stay responsive
 */

/** What the network groups contacts by: a company, a tag, or a select field's id */
export type NetworkGroupBy = "company" | "tag" | (string & {});

/** One contact's link to a company, as the network needs it */
export interface NetworkMembership {
  companyId: string;
  personId: string;
}

export interface NetworkHub {
  id: string;
  kind: "hub";
  name: string;
  /** Contacts linked to this hub */
  count: number;
  /** Where clicking the hub leads */
  target:
    | { type: "company"; companyId: string }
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

export interface NetworkGraphData {
  nodes: NetworkNode[];
  links: { source: string; target: string }[];
  /** Contacts in no group, left out of the graph */
  ungrouped: number;
}

/** The ways a workspace's network can be grouped, for the group-by control */
export const groupByOptions = (
  fields: CustomField[],
): { value: NetworkGroupBy; label: string }[] => [
  { value: "company", label: "Company" },
  { value: "tag", label: "Tag" },
  ...fields
    .filter((field) => isSelectType(field.type))
    .map((field) => ({ value: field.id, label: field.label })),
];

/** Build the hub-and-spoke graph for one grouping */
export const buildNetwork = ({
  people,
  companies,
  memberships,
  fields,
  groupBy,
}: {
  people: Person[];
  companies: Company[];
  memberships: NetworkMembership[];
  fields: CustomField[];
  groupBy: NetworkGroupBy;
}): NetworkGraphData => {
  const hubs = new Map<string, NetworkHub>();
  const links: NetworkGraphData["links"] = [];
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
  const groupsOf = (person: Person): Omit<NetworkHub, "count" | "kind">[] => {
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

  for (const person of people) {
    const groups = groupsOf(person);
    if (groups.length === 0) {
      ungrouped++;
      continue;
    }

    nodes.push({
      id: person.id,
      kind: "person",
      name: personName(person),
      tags: person.tags,
    });

    for (const group of groups) {
      const hub = hubs.get(group.id);
      if (hub) hub.count++;
      else hubs.set(group.id, { ...group, kind: "hub", count: 1 });
      links.push({ source: person.id, target: group.id });
    }
  }

  return { nodes: [...hubs.values(), ...nodes], links, ungrouped };
};
