import {
  DEFAULT_AGREEMENT,
  shortCompanyName,
} from "@/features/partners/agreement";
import { programCodeChannel } from "@/features/partners/codeChannel";
import {
  guideDraftOf,
  guideInput,
  validateGuideDraft,
} from "@/features/partners/guide";
import { validateLevels } from "@/features/partners/levels";
import {
  dateInput,
  percentToRate,
  rateToPercent,
} from "@/features/partners/partner";
import { sameTerms } from "@/features/partners/rules";

import type { AgreementRule } from "@/features/partners/agreement";
import type { GuideDraft } from "@/features/partners/guide";
import type { Level } from "@/features/partners/levels";

/** A commission level as typed: the amount in dollars and the percent */
export interface LevelRow {
  from: string;
  percent: string;
}

/** The program settings form, as typed */
export interface ProgramDraft extends GuideDraft {
  name: string;
  etsyShop: string;
  buyerDiscountPercent: string;
  holdDays: string;
  minimumPayout: string;
  /** One rate for every sale, or levels by approved sales */
  ruleMode: "flat" | "levels";
  ratePercent: string;
  levels: LevelRow[];
  terms: string;
  /**
   * The agreement's version and the day it was set, as its `[VERSION]` blank
   * states them. Raised whenever what it says changes after a partner was
   * sent it
   */
  termsVersion: string;
  termsVersionDate: string;
  /** Where partner emails come from; the workspace email when empty */
  partnerSenderEmail: string;
  /** The welcome a dispatched partner gets; Mantle's default when empty */
  welcomeSubject: string;
  welcomeMessage: string;
  /**
   * The site partners link to with their code (e.g. https://omni.dev), where
   * customers sign up and pay by subscription; empty when partners use codes
   * only
   */
  linkSite: string;
  /**
   * Months a referred customer's payments keep earning from their first.
   * Required on a link program (see `needsRecurringMonths`), whose agreement
   * states them
   */
  recurringMonths: string;
  /**
   * The Halo store (its id) whose orders credit partners' codes; empty when
   * the program does not sell on Halo
   */
  haloStoreId: string;
  /** The Halo store's storefront partner links open, e.g. https://example.com */
  haloStoreUrl: string;
}

/** Longest welcome subject and message the API accepts */
const MAX_WELCOME_SUBJECT = 200;
const MAX_WELCOME_MESSAGE = 20_000;

/** Levels offered when a program switches from one rate to levels */
export const DEFAULT_LEVEL_ROWS: LevelRow[] = [
  { from: "0", percent: "10" },
  { from: "500", percent: "15" },
  { from: "2000", percent: "20" },
];

const DEFAULT_RATE_PERCENT = "15";

/** How the draft pays, as the agreement and the API read it */
export const draftRule = (draft: ProgramDraft): AgreementRule =>
  draft.ruleMode === "flat"
    ? { rate: Number(draft.ratePercent) / 100 }
    : {
        levels: draft.levels.map(
          (row): Level => ({
            from: Number(row.from),
            rate: Number(row.percent) / 100,
          }),
        ),
      };

/**
 * A new program's settings: one 15% rate, 10% off for buyers, a 30-day hold,
 * a $25 minimum payment, and the standard agreement as version 1 from `today`
 */
export const defaultProgramDraft = ({
  workspaceName,
  companyName,
  today,
}: {
  workspaceName: string;
  companyName: string | null | undefined;
  /** Today (YYYY-MM-DD) */
  today: string;
}): ProgramDraft => {
  const owner = shortCompanyName(companyName ?? "") || workspaceName.trim();
  return {
    name: owner ? `${owner} Partners` : "Partners",
    etsyShop: "",
    buyerDiscountPercent: "10",
    holdDays: "30",
    minimumPayout: "25.00",
    ruleMode: "flat",
    ratePercent: DEFAULT_RATE_PERCENT,
    levels: DEFAULT_LEVEL_ROWS,
    terms: DEFAULT_AGREEMENT,
    termsVersion: "1",
    termsVersionDate: today,
    partnerSenderEmail: "",
    welcomeSubject: "",
    welcomeMessage: "",
    linkSite: "",
    recurringMonths: "",
    haloStoreId: "",
    haloStoreUrl: "",
    ...guideDraftOf(),
  };
};

/** A saved program and its default rule, back in the form */
export const programDraftFromRecord = (
  program: {
    name: string;
    etsyShop: string | null;
    buyerDiscountPercent: number;
    holdDays: number;
    minimumPayout: string;
    terms: string | null;
    termsVersion: number;
    termsVersionDate: string;
    partnerSenderEmail?: string | null;
    welcomeSubject?: string | null;
    welcomeMessage?: string | null;
    linkSite?: string | null;
    recurringMonths?: number | null;
    haloStoreId?: string | null;
    haloStoreUrl?: string | null;
  } & { [K in keyof GuideDraft]?: string | null },
  rule: { rate: string | null; levels: Level[] | null } | null,
): ProgramDraft => {
  const levels = rule?.levels ?? null;

  return {
    name: program.name,
    etsyShop: program.etsyShop ?? "",
    buyerDiscountPercent: String(program.buyerDiscountPercent),
    holdDays: String(program.holdDays),
    minimumPayout: program.minimumPayout,
    ruleMode: levels ? "levels" : "flat",
    ratePercent: rule?.rate ? rateToPercent(rule.rate) : DEFAULT_RATE_PERCENT,
    levels: levels
      ? levels.map((level) => ({
          from: String(level.from),
          percent: rateToPercent(level.rate),
        }))
      : DEFAULT_LEVEL_ROWS,
    terms: program.terms ?? "",
    termsVersion: String(program.termsVersion),
    termsVersionDate: program.termsVersionDate.slice(0, 10),
    partnerSenderEmail: program.partnerSenderEmail ?? "",
    welcomeSubject: program.welcomeSubject ?? "",
    welcomeMessage: program.welcomeMessage ?? "",
    linkSite: program.linkSite ?? "",
    recurringMonths:
      program.recurringMonths == null ? "" : String(program.recurringMonths),
    haloStoreId: program.haloStoreId ?? "",
    haloStoreUrl: program.haloStoreUrl ?? "",
    ...guideDraftOf(program),
  };
};

/**
 * Blanks in the welcome that Mantle cannot fill, e.g. a typo like [NMAE].
 * Anything in square brackets that is not one of `blanks` counts
 */
export const unknownWelcomeBlanks = (
  text: string,
  blanks: readonly string[],
): string[] => {
  const known = new Set(blanks.map((blank) => blank.toUpperCase()));
  const found = text.match(/\[[^[\]\n]{1,40}\]/g) ?? [];

  return [...new Set(found)].filter((blank) => !known.has(blank.toUpperCase()));
};

const isWhole = (value: string) => /^\d+$/.test(value.trim());

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** The link site as stored: lowercased, without a trailing slash */
const linkSiteOf = (value: string) =>
  value.trim().toLowerCase().replace(/\/+$/, "");

/**
 * Whether the program needs recurring months: one whose partners share a
 * link (a link site, with no Etsy shop and no Halo store), as mantle-api
 * `linkProgramMonthsRefusal` reads it, since its agreement states them
 */
export const needsRecurringMonths = (draft: {
  etsyShop?: string | null;
  haloStoreId?: string | null;
  linkSite?: string | null;
}): boolean => programCodeChannel(draft) === "link";

/** Why a link program cannot be saved without recurring months, as the API says it */
export const LINK_MONTHS_REQUIRED =
  "A program whose partners share a link needs Recurring months: how many months a referred customer earns commission";

/** What to fix before saving, in plain words, or null */
export const validateProgramDraft = (draft: ProgramDraft): string | null => {
  if (!draft.name.trim()) return "Give the program a name";

  const shop = draft.etsyShop.trim();
  if (shop && !/^[A-Za-z0-9]+$/.test(shop)) {
    return "Enter only the shop name, letters and digits (as in its Etsy address)";
  }

  if (
    !isWhole(draft.buyerDiscountPercent) ||
    Number(draft.buyerDiscountPercent) > 100
  ) {
    return "The buyer discount must be a whole percent from 0 to 100";
  }

  if (!isWhole(draft.holdDays)) {
    return "The hold must be a whole number of days, 0 or more";
  }

  const minimum = Number(draft.minimumPayout);
  if (!draft.minimumPayout.trim() || !Number.isFinite(minimum) || minimum < 0) {
    return "The minimum payment must be an amount, 0 or more";
  }

  if (!isWhole(draft.termsVersion) || Number(draft.termsVersion) < 1) {
    return "The agreement's version must be a whole number, 1 or more";
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(draft.termsVersionDate.trim())) {
    return "Enter the day the agreement's version was set";
  }

  const sender = draft.partnerSenderEmail.trim();
  if (sender && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sender)) {
    return "Enter the partner sender as an email address, e.g. partners@yourshop.com";
  }

  if (draft.welcomeSubject.trim().length > MAX_WELCOME_SUBJECT) {
    return `Keep the welcome subject to ${MAX_WELCOME_SUBJECT} characters or fewer`;
  }

  if (draft.welcomeMessage.trim().length > MAX_WELCOME_MESSAGE) {
    return "The welcome message is too long. Shorten it and try again";
  }

  const site = linkSiteOf(draft.linkSite);
  if (site && !/^https:\/\/[a-z0-9.-]+[a-z0-9]$/.test(site)) {
    return "Enter the site partners link to as https://, e.g. https://omni.dev";
  }

  const months = draft.recurringMonths.trim();
  if (
    months &&
    (!isWhole(months) || Number(months) < 1 || Number(months) > 120)
  ) {
    return "Recurring months must be a whole number from 1 to 120";
  }
  if (!months && needsRecurringMonths(draft)) return LINK_MONTHS_REQUIRED;

  const haloStoreId = draft.haloStoreId.trim();
  if (haloStoreId && !UUID_PATTERN.test(haloStoreId)) {
    return "Enter the Halo store id in full, e.g. 1b2c3d4e-5f6a-4b8c-9d0e-1f2a3b4c5d6e";
  }

  const storefront = linkSiteOf(draft.haloStoreUrl);
  if (storefront && !/^https:\/\/[a-z0-9.-]+[a-z0-9]$/.test(storefront)) {
    return "Enter the storefront as https://, e.g. https://example.com";
  }
  if (storefront && !haloStoreId) {
    return "Enter the Halo store's id too, so its orders credit partners";
  }

  const guideProblem = validateGuideDraft(draft);
  if (guideProblem) return guideProblem;

  if (draft.ruleMode === "flat") {
    const rate = Number(draft.ratePercent);
    if (!draft.ratePercent.trim() || !(rate > 0 && rate <= 100)) {
      return "Enter a commission rate above 0% and at most 100%";
    }
    return null;
  }

  const rule = draftRule(draft);
  return "levels" in rule ? validateLevels(rule.levels) : null;
};

/** The program's fields as the API stores them */
export const programInput = (draft: ProgramDraft) => ({
  name: draft.name.trim(),
  etsyShop: draft.etsyShop.trim().toLowerCase() || null,
  buyerDiscountPercent: Number(draft.buyerDiscountPercent),
  holdDays: Number(draft.holdDays),
  minimumPayout: Number(draft.minimumPayout).toFixed(2),
  terms: draft.terms.trim() ? draft.terms : null,
  termsVersion: Number(draft.termsVersion),
  termsVersionDate: dateInput(draft.termsVersionDate.trim()),
  partnerSenderEmail: draft.partnerSenderEmail.trim().toLowerCase() || null,
  welcomeSubject: draft.welcomeSubject.trim() || null,
  welcomeMessage: draft.welcomeMessage.trim() ? draft.welcomeMessage : null,
  linkSite: linkSiteOf(draft.linkSite) || null,
  recurringMonths: draft.recurringMonths.trim()
    ? Number(draft.recurringMonths)
    : null,
  haloStoreId: draft.haloStoreId.trim().toLowerCase() || null,
  haloStoreUrl: linkSiteOf(draft.haloStoreUrl) || null,
  ...guideInput(draft),
});

/** The program's default rule as the API stores it: a rate or levels */
export const ruleInput = (draft: ProgramDraft) => {
  const rule = draftRule(draft);

  return "rate" in rule
    ? { rate: percentToRate(draft.ratePercent), levels: null }
    : { rate: null, levels: rule.levels };
};

/**
 * The program's default rule as `setCommissionRule` takes it: a rate, or
 * levels with amounts and rates as decimal strings
 */
export const setRuleTerms = (draft: ProgramDraft) => {
  const rule = ruleInput(draft);

  return rule.levels
    ? {
        levels: rule.levels.map((level) => ({
          from: String(level.from),
          rate: String(level.rate),
        })),
      }
    : { rate: rule.rate };
};

/**
 * Whether the draft changes the program's rule in force, which then takes
 * effect from a chosen day. A program without a rule yet gets its first one
 * from today
 */
export const ruleChanged = (
  draft: ProgramDraft,
  current: { rate: string | null; levels: Level[] | null } | null,
): boolean => !!current && !sameTerms(ruleInput(draft), current);
