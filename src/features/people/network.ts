import { heraldCopyStatus } from "@/features/campaigns/recipients";
import { isSelectType } from "@/features/customFields/types";
import { selectedOptions } from "@/features/customFields/values";
import { personName } from "@/features/people/types";

import type { CustomField } from "@/features/customFields/types";
import type { Company, Person } from "@/features/people/types";

/**
 * The people map packs contacts into circles, one circle per group (a company,
 * a tag, a select field's option, or the contact who referred them). A contact
 * in two groups appears in both. Each contact's dot is colored by how they
 * have engaged with your email, overall or for one campaign, and can be sized
 * by the revenue they brought in. Referrals are drawn as arrows on top
 */

/** What the map groups contacts by: a company, a tag, their referrer, or a select field's id */
export type NetworkGroupBy = "company" | "tag" | "referrer" | (string & {});

/** What a contact's dot size shows */
export type NetworkSizeBy = "contacts" | "revenue";

/** What dot colors show: recent email engagement, or one campaign's results (`campaign:<id>`) */
export type NetworkColorBy = "engagement" | `campaign:${string}`;

/** One contact's link to a company, as the map needs it */
export interface NetworkMembership {
  companyId: string;
  personId: string;
}

/** Paid revenue, for sizing dots by revenue */
export interface NetworkRevenue {
  byCompany: ReadonlyMap<string, number>;
  byPerson: ReadonlyMap<string, number>;
}

/** Where opening a group leads */
export type NetworkGroupTarget =
  | { type: "company"; companyId: string }
  | { type: "person"; personId: string }
  | { type: "search"; search: string }
  | { type: "field"; fieldId: string; optionId: string };

export interface NetworkGroup {
  id: string;
  name: string;
  /** Contacts in this group, in workspace order */
  memberIds: string[];
  /** Paid revenue this group stands for (its company's, or its contacts') */
  revenue: number;
  target: NetworkGroupTarget;
}

export interface NetworkMap {
  /** Biggest groups first */
  groups: NetworkGroup[];
  /** Contacts in no group, left off the map */
  ungrouped: number;
}

/** The ways a workspace's contacts can be grouped, for the group-by control */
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

/** Sort contacts into the map's groups */
export const buildNetwork = ({
  people,
  companies,
  memberships,
  fields,
  groupBy,
  revenue = NO_REVENUE,
}: {
  people: Person[];
  companies: Company[];
  memberships: NetworkMembership[];
  fields: CustomField[];
  groupBy: NetworkGroupBy;
  revenue?: NetworkRevenue;
}): NetworkMap => {
  const groups = new Map<string, NetworkGroup>();
  let ungrouped = 0;

  const companyName = new Map(companies.map((c) => [c.id, c.name]));
  const companiesOf = new Map<string, string[]>();
  for (const { personId, companyId } of memberships) {
    const list = companiesOf.get(personId) ?? [];
    list.push(companyId);
    companiesOf.set(personId, list);
  }
  const byId = new Map(people.map((p) => [p.id, p]));
  const field = fields.find((f) => f.id === groupBy);

  /** The groups one contact belongs to under the current grouping */
  const groupsOf = (person: Person): Omit<NetworkGroup, "memberIds">[] => {
    if (groupBy === "company") {
      return (companiesOf.get(person.id) ?? []).flatMap((companyId) => {
        const name = companyName.get(companyId);
        if (!name) return [];
        return [
          {
            id: `company:${companyId}`,
            name,
            revenue: revenue.byCompany.get(companyId) ?? 0,
            target: { type: "company" as const, companyId },
          },
        ];
      });
    }

    if (groupBy === "referrer") {
      const referrer = person.referredById
        ? byId.get(person.referredById)
        : undefined;
      if (!referrer) return [];
      return [
        {
          id: `referrer:${referrer.id}`,
          name: personName(referrer),
          revenue: 0,
          target: { type: "person" as const, personId: referrer.id },
        },
      ];
    }

    if (groupBy === "tag") {
      return (person.tags ?? []).map((tag) => ({
        id: `tag:${tag}`,
        name: tag,
        revenue: 0,
        target: { type: "search" as const, search: tag },
      }));
    }

    if (!field) return [];
    return selectedOptions(field, person.customFields[field.id]).map(
      (option) => ({
        id: `field:${option.id}`,
        name: option.label,
        revenue: 0,
        target: {
          type: "field" as const,
          fieldId: field.id,
          optionId: option.id,
        },
      }),
    );
  };

  for (const person of people) {
    const found = groupsOf(person);
    if (found.length === 0) {
      ungrouped++;
      continue;
    }

    const personRevenue = revenue.byPerson.get(person.id) ?? 0;
    for (const group of found) {
      const existing = groups.get(group.id);
      // A company's revenue is its own invoices; other groups add up their contacts'
      const addRevenue = group.target.type === "company" ? 0 : personRevenue;
      if (existing) {
        // A contact listed twice under one company still counts once
        if (existing.memberIds.includes(person.id)) continue;
        existing.memberIds.push(person.id);
        existing.revenue += addRevenue;
      } else {
        groups.set(group.id, {
          ...group,
          memberIds: [person.id],
          revenue: group.target.type === "company" ? group.revenue : addRevenue,
        });
      }
    }
  }

  return {
    groups: [...groups.values()].sort(
      (a, b) => b.memberIds.length - a.memberIds.length,
    ),
    ungrouped,
  };
};

/**
 * How a contact has engaged with your email: replied beats opened (or
 * clicked), which beats delivered with no open. `none` is a contact with no
 * email in the window (or not on the campaign being shown)
 */
export type EngagementStatus =
  | "replied"
  | "opened"
  | "sent"
  | "bounced"
  | "none";

/** Strongest first, the order legends list them in */
export const ENGAGEMENT_STATUSES: EngagementStatus[] = [
  "replied",
  "opened",
  "sent",
  "bounced",
  "none",
];

/** One campaign email to a contact, as the map needs it */
export interface EngagementRecord {
  personId?: string | null;
  campaignId: string;
  status: string;
  sentAt?: string | null;
  openedAt?: string | null;
  clickedAt?: string | null;
  repliedAt?: string | null;
}

export interface ContactEngagement {
  status: EngagementStatus;
  /** When the email behind the status was replied to, opened, or sent */
  at: string | null;
  /** The campaign behind the status */
  campaignId: string | null;
}

/** How far back overall engagement looks */
export const ENGAGEMENT_WINDOW_DAYS = 90;

const RANK: Record<EngagementStatus, number> = {
  replied: 4,
  opened: 3,
  sent: 2,
  bounced: 1,
  none: 0,
};

const FAILED = new Set(["bounced", "complained", "failed"]);

const engagementOf = (record: EngagementRecord): ContactEngagement => {
  if (record.repliedAt) {
    return {
      status: "replied",
      at: record.repliedAt,
      campaignId: record.campaignId,
    };
  }
  if (record.openedAt || record.clickedAt) {
    return {
      status: "opened",
      at: record.openedAt ?? record.clickedAt ?? null,
      campaignId: record.campaignId,
    };
  }
  if (FAILED.has(record.status)) {
    return {
      status: "bounced",
      at: record.sentAt ?? null,
      campaignId: record.campaignId,
    };
  }
  if (record.sentAt) {
    return { status: "sent", at: record.sentAt, campaignId: record.campaignId };
  }
  return { status: "none", at: null, campaignId: record.campaignId };
};

/** Whether `a` should replace `b` as a contact's status: stronger, or as strong and more recent */
const beats = (a: ContactEngagement, b: ContactEngagement) =>
  RANK[a.status] > RANK[b.status] ||
  (RANK[a.status] === RANK[b.status] && time(a.at) > time(b.at));

/** A timestamp in milliseconds, or 0 when missing or unreadable */
const time = (at: string | null | undefined) => {
  const ms = at ? Date.parse(at) : Number.NaN;
  return Number.isFinite(ms) ? ms : 0;
};

/**
 * Start of the engagement window, at the start of today (UTC) so it stays the
 * same all day, as an ISO string
 */
export const engagementSince = (now: Date = new Date()): string => {
  const day = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate(),
  );
  return new Date(
    day - ENGAGEMENT_WINDOW_DAYS * 24 * 60 * 60 * 1000,
  ).toISOString();
};

/** One email Herald sent a contact, as Mantle reads it from Herald */
export interface HeraldCopy {
  messageId: string;
  personId: string;
  broadcastId?: string | null;
  broadcastName?: string | null;
  state: string;
  sentAt: string;
  openedAt?: string | null;
  clickedAt?: string | null;
  repliedAt?: string | null;
}

/**
 * Herald email as engagement records. A broadcast stands in for a campaign
 * (its id never collides with a campaign's), and a copy from a broadcast since
 * deleted stands alone
 */
export const heraldEngagementRecords = (
  copies: HeraldCopy[],
): EngagementRecord[] =>
  copies.map((copy) => ({
    personId: copy.personId,
    campaignId: copy.broadcastId ?? `herald:${copy.messageId}`,
    status: heraldCopyStatus(copy.state),
    sentAt: copy.sentAt,
    openedAt: copy.openedAt ?? null,
    clickedAt: copy.clickedAt ?? null,
    repliedAt: copy.repliedAt ?? null,
  }));

/**
 * The Herald broadcasts behind some copies, each with its name and when its
 * latest copy went out, for picking one to color the map by
 */
export const heraldBroadcasts = (
  copies: HeraldCopy[],
): { rowId: string; name: string; sentAt: string }[] => {
  const byId = new Map<
    string,
    { rowId: string; name: string; sentAt: string }
  >();
  for (const copy of copies) {
    if (!copy.broadcastId) continue;
    const seen = byId.get(copy.broadcastId);
    if (!seen || copy.sentAt > seen.sentAt)
      byId.set(copy.broadcastId, {
        rowId: copy.broadcastId,
        name: copy.broadcastName ?? "Herald broadcast",
        sentAt: copy.sentAt,
      });
  }
  return [...byId.values()];
};

/**
 * Each contact's strongest engagement: across every campaign sent in the last
 * `ENGAGEMENT_WINDOW_DAYS`, or with one campaign when `campaignId` is given.
 * Contacts with no email in scope are left out (read them as `none`)
 */
export const engagementFrom = (
  records: EngagementRecord[],
  {
    campaignId,
    now = new Date(),
  }: { campaignId?: string | null; now?: Date } = {},
): Map<string, ContactEngagement> => {
  const since = now.getTime() - ENGAGEMENT_WINDOW_DAYS * 24 * 60 * 60 * 1000;

  const result = new Map<string, ContactEngagement>();
  // Each contact's most recent send, so a bounce on it is not hidden by an older delivery
  const latest = new Map<string, EngagementRecord>();
  for (const record of records) {
    if (!record.personId) continue;
    if (campaignId) {
      if (record.campaignId !== campaignId) continue;
    } else if (time(record.sentAt) < since) {
      continue;
    }

    const next = engagementOf(record);
    const current = result.get(record.personId);
    if (!current || beats(next, current)) result.set(record.personId, next);

    const last = latest.get(record.personId);
    if (!last || time(record.sentAt) > time(last.sentAt))
      latest.set(record.personId, record);
  }

  for (const [personId, record] of latest) {
    const last = engagementOf(record);
    if (last.status === "bounced" && result.get(personId)?.status === "sent")
      result.set(personId, last);
  }
  return result;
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
