import { formatCurrency } from "@/features/invoices/types/invoice";

/** A commission level: the rate from an amount of approved sales (dollars) */
export interface Level {
  from: number;
  rate: number;
}

/**
 * What is wrong with a set of levels, in plain words, or null when they are
 * valid: they start at $0, each starts above the one before, and every rate is
 * above 0% and at most 100%
 */
export const validateLevels = (levels: Level[]): string | null => {
  if (levels.length === 0) return "Add at least one level";

  if (
    levels.some(
      (level) => !Number.isFinite(level.from) || !Number.isFinite(level.rate),
    )
  ) {
    return "Enter an amount and a rate for every level";
  }

  if (levels[0]?.from !== 0) return "The first level must start at $0";

  for (let i = 1; i < levels.length; i++) {
    const previous = levels[i - 1];
    const current = levels[i];
    if (previous && current && current.from <= previous.from) {
      return "Each level must start at a higher amount than the one before";
    }
  }

  if (levels.some((level) => level.rate <= 0 || level.rate > 1)) {
    return "Each rate must be above 0% and at most 100%";
  }

  return null;
};

/** A rate fraction as a percent, e.g. 0.15 -> "15%" */
export const formatRate = (rate: number | string): string => {
  const percent = Math.round(Number(rate) * 10_000) / 100;

  return `${percent}%`;
};

/**
 * The level after the one `levelSales` reached, with how much more in approved
 * sales it takes, or null at the top level (or without levels)
 */
export const nextLevel = (
  levels: Level[] | null | undefined,
  levelSales: number,
): (Level & { remaining: number }) | null => {
  const next = levels?.find((level) => level.from > levelSales);
  if (!next) return null;

  return {
    ...next,
    remaining: Math.round((next.from - levelSales) * 100) / 100,
  };
};

/** Levels in plain words, e.g. "10% to start, 15% from $500.00" */
export const levelsSummary = (levels: Level[]): string =>
  levels
    .map((level, i) =>
      i === 0
        ? `${formatRate(level.rate)} to start`
        : `${formatRate(level.rate)} from ${formatCurrency(String(level.from))}`,
    )
    .join(", ");

/** Read a rule's `levels` JSON into levels, or null when it holds none */
export const parseLevels = (value: unknown): Level[] | null => {
  if (!Array.isArray(value)) return null;

  return value.flatMap((entry) => {
    if (!entry || typeof entry !== "object") return [];
    const { from, rate } = entry as Record<string, unknown>;

    return [{ from: Number(from), rate: Number(rate) }];
  });
};
