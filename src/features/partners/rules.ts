import { formatDate } from "@/features/invoices/types/invoice";
import {
  formatRate,
  levelsSummary,
  parseLevels,
} from "@/features/partners/levels";

import type { Level } from "@/features/partners/levels";

/**
 * Commission rules are dated: a change is a new rule with the first sale date
 * it applies to, so orders made before it keep the terms they were made
 * under. A scope (the program's default, or one partner's own rule) can hold
 * several rules; the one in force on a day is the latest that started by then
 */

/** Days of notice the partner agreement gives before a rule change */
export const RULE_CHANGE_NOTICE_DAYS = 30;

const DAY_MS = 86_400_000;

/** A commission rule read for display and editing */
export interface RuleView {
  rowId: string;
  partnerId: string | null;
  rate: string | null;
  levels: Level[] | null;
  /** First sale date the rule applies to (YYYY-MM-DD) */
  effectiveOn: string;
}

/** The terms of a rule: a fixed rate or levels, both null to follow the default */
interface RuleTerms {
  rate: string | number | null;
  levels: Level[] | null;
}

/**
 * A rule row's first sale date (YYYY-MM-DD): its effective day, else the day
 * it was created (UTC), as the API reads rules made before they were dated
 */
export const ruleEffectiveOn = ({
  effectiveOn,
  createdAt,
}: {
  effectiveOn?: string | null;
  createdAt?: string | null;
}): string => {
  if (effectiveOn) return effectiveOn.slice(0, 10);
  const created = createdAt ? new Date(createdAt) : null;

  return created && !Number.isNaN(created.getTime())
    ? created.toISOString().slice(0, 10)
    : "";
};

/** A rule row from the API as a rule view */
export const toRuleView = (rule: {
  rowId: string;
  partnerId?: string | null;
  rate?: string | null;
  levels?: unknown;
  effectiveOn?: string | null;
  createdAt?: string | null;
}): RuleView => ({
  rowId: rule.rowId,
  partnerId: rule.partnerId ?? null,
  rate: rule.rate ?? null,
  levels: parseLevels(rule.levels),
  effectiveOn: ruleEffectiveOn(rule),
});

/** A partner's rule that returns them to the program's default from its day */
export const followsDefault = (rule: RuleTerms) =>
  rule.rate == null && rule.levels == null;

/** A scope's rules on a day: the one in force, and the next change after it */
export interface ScopeRules {
  current: RuleView | null;
  scheduled: RuleView | null;
}

/**
 * The rule in force on `day` and the next change after it. The program
 * default's earliest rule also covers days before it (`coversEarlier`), since
 * the program had no other terms then; a partner without an own rule in force
 * follows the program's default
 */
export const scopeRules = (
  rules: RuleView[],
  day: string,
  { coversEarlier = false }: { coversEarlier?: boolean } = {},
): ScopeRules => {
  const sorted = [...rules].sort((a, b) =>
    a.effectiveOn.localeCompare(b.effectiveOn),
  );
  const current =
    sorted.filter((rule) => rule.effectiveOn <= day).at(-1) ??
    (coversEarlier ? (sorted[0] ?? null) : null);
  const scheduled =
    sorted.find((rule) => rule.effectiveOn > day && rule !== current) ?? null;

  return { current, scheduled };
};

/**
 * A partner's own deal in force: their rule, unless it returns them to the
 * program's default
 */
export const customDeal = (rule: RuleView | null): RuleView | null =>
  rule && !followsDefault(rule) ? rule : null;

/** A rate fraction to compare, to the API's four decimals */
const rateKey = (rate: string | number) => Math.round(Number(rate) * 10_000);

/** Whether two rules pay the same */
export const sameTerms = (a: RuleTerms | null, b: RuleTerms | null) => {
  if (!a || !b) return !a && !b;
  if (followsDefault(a) || followsDefault(b))
    return followsDefault(a) && followsDefault(b);
  if (a.rate != null || b.rate != null)
    return (
      a.rate != null && b.rate != null && rateKey(a.rate) === rateKey(b.rate)
    );

  const left = a.levels ?? [];
  const right = b.levels ?? [];

  return (
    left.length === right.length &&
    left.every((level, i) => {
      const other = right[i];
      return (
        !!other &&
        Math.round(level.from * 100) === Math.round(other.from * 100) &&
        rateKey(level.rate) === rateKey(other.rate)
      );
    })
  );
};

/** A `YYYY-MM-DD` date moved by whole days */
const addDays = (key: string, days: number) =>
  new Date(Date.parse(`${key}T00:00:00.000Z`) + days * DAY_MS)
    .toISOString()
    .slice(0, 10);

/** The day a change takes effect by default: the agreement's notice from today */
export const noticeDate = (today: string) =>
  addDays(today, RULE_CHANGE_NOTICE_DAYS);

/** Help under a rule change's effective date */
export const RULE_CHANGE_HINT = `Orders made before this day keep their current rate. Partners must get ${RULE_CHANGE_NOTICE_DAYS} days' notice of a change.`;

/** Why a change's effective date cannot be used, or null */
export const effectiveDateProblem = (
  value: string,
  today: string,
): string | null => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value))
    return "Choose the day the new rate takes effect";
  if (value < today) return "The new rate can take effect today or later";

  return null;
};

/** What a rule pays, in plain words */
export const ruleTermsLabel = (rule: RuleTerms): string =>
  rule.rate != null
    ? formatRate(rule.rate)
    : rule.levels?.length
      ? levelsSummary(rule.levels)
      : "the program's rate";

/** A scheduled change in plain words, e.g. "Changes to 15% on January 16, 2027" */
export const scheduledChangeText = (scheduled: RuleView): string =>
  followsDefault(scheduled)
    ? `Back to the program's rate on ${formatDate(scheduled.effectiveOn)}`
    : `Changes to ${ruleTermsLabel(scheduled)} on ${formatDate(scheduled.effectiveOn)}`;
