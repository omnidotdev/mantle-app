import {
  defaultAgreement,
  shortCompanyName,
} from "@/features/partners/agreement";
import { validateLevels } from "@/features/partners/levels";
import { percentToRate, rateToPercent } from "@/features/partners/partner";

import type { AgreementRule } from "@/features/partners/agreement";
import type { Level } from "@/features/partners/levels";

/** A commission level as typed: the amount in dollars and the percent */
export interface LevelRow {
  from: string;
  percent: string;
}

/** The program settings form, as typed */
export interface ProgramDraft {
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
}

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

/** The standard agreement for the draft's current settings */
export const draftAgreement = (
  draft: ProgramDraft,
  companyName: string | null | undefined,
): string =>
  defaultAgreement({
    companyName,
    etsyShop: draft.etsyShop,
    holdDays: Number(draft.holdDays) || 0,
    minimumPayout: draft.minimumPayout || "0",
    rule: draftRule(draft),
  });

/**
 * A new program's settings: one 15% rate, 10% off for buyers, a 30-day hold,
 * a $25 minimum payment, and the standard agreement
 */
export const defaultProgramDraft = ({
  workspaceName,
  companyName,
}: {
  workspaceName: string;
  companyName: string | null | undefined;
}): ProgramDraft => {
  const owner = shortCompanyName(companyName ?? "") || workspaceName.trim();
  const draft: ProgramDraft = {
    name: owner ? `${owner} Partners` : "Partners",
    etsyShop: "",
    buyerDiscountPercent: "10",
    holdDays: "30",
    minimumPayout: "25.00",
    ruleMode: "flat",
    ratePercent: DEFAULT_RATE_PERCENT,
    levels: DEFAULT_LEVEL_ROWS,
    terms: "",
  };

  return { ...draft, terms: draftAgreement(draft, companyName) };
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
  },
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
  };
};

const isWhole = (value: string) => /^\d+$/.test(value.trim());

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
});

/** The program's default rule as the API stores it: a rate or levels */
export const ruleInput = (draft: ProgramDraft) => {
  const rule = draftRule(draft);

  return "rate" in rule
    ? { rate: percentToRate(draft.ratePercent), levels: null }
    : { rate: null, levels: rule.levels };
};
