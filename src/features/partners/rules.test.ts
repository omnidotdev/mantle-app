import { describe, expect, it } from "bun:test";

import {
  RULE_CHANGE_HINT,
  customDeal,
  effectiveDateProblem,
  followsDefault,
  noticeDate,
  ruleEffectiveOn,
  sameTerms,
  scheduledChangeText,
  scopeRules,
  toRuleView,
} from "./rules";

import type { RuleView } from "./rules";

const rule = (patch: Partial<RuleView> = {}): RuleView => ({
  rowId: "r1",
  partnerId: null,
  rate: "0.1500",
  levels: null,
  effectiveOn: "2026-08-01",
  ...patch,
});

describe("ruleEffectiveOn", () => {
  it("reads the effective day", () => {
    expect(
      ruleEffectiveOn({
        effectiveOn: "2027-01-16",
        createdAt: "2026-12-17T10:00:00Z",
      }),
    ).toBe("2027-01-16");
  });

  it("reads a rule made before rules were dated from its UTC creation day", () => {
    expect(
      ruleEffectiveOn({
        effectiveOn: null,
        createdAt: "2026-07-28T23:30:00-05:00",
      }),
    ).toBe("2026-07-29");
  });
});

describe("toRuleView", () => {
  it("reads levels and the effective day", () => {
    expect(
      toRuleView({
        rowId: "r1",
        partnerId: null,
        rate: null,
        levels: [{ from: "0", rate: "0.1" }],
        effectiveOn: null,
        createdAt: "2026-08-01T16:00:00Z",
      }),
    ).toEqual({
      rowId: "r1",
      partnerId: null,
      rate: null,
      levels: [{ from: 0, rate: 0.1 }],
      effectiveOn: "2026-08-01",
    });
  });
});

describe("scopeRules", () => {
  const first = rule({ rowId: "a", effectiveOn: "2026-08-01" });
  const raise = rule({ rowId: "b", rate: "0.2000", effectiveOn: "2026-11-01" });
  const scheduled = rule({
    rowId: "c",
    rate: "0.1000",
    effectiveOn: "2027-01-16",
  });

  it("picks the latest rule that started by the day, not just any row", () => {
    const { current, scheduled: next } = scopeRules(
      [scheduled, first, raise],
      "2026-12-17",
    );

    expect(current?.rowId).toBe("b");
    expect(next?.rowId).toBe("c");
  });

  it("takes a rule from its first day", () => {
    expect(scopeRules([first, raise], "2026-11-01").current?.rowId).toBe("b");
    expect(scopeRules([first, raise], "2026-10-31").current?.rowId).toBe("a");
  });

  it("lets the program default's earliest rule cover days before it", () => {
    expect(scopeRules([raise], "2026-10-01").current).toBeNull();
    expect(
      scopeRules([raise], "2026-10-01", { coversEarlier: true }).current?.rowId,
    ).toBe("b");
  });

  it("has no scheduled change when nothing comes later", () => {
    expect(scopeRules([first, raise], "2026-12-17").scheduled).toBeNull();
    expect(scopeRules([], "2026-12-17")).toEqual({
      current: null,
      scheduled: null,
    });
  });
});

describe("customDeal", () => {
  it("is a partner's own rule in force", () => {
    const own = rule({ partnerId: "p1", rate: "0.2000" });
    expect(customDeal(own)).toBe(own);
  });

  it("is none once they are back on the program's default", () => {
    const back = rule({ partnerId: "p1", rate: null, levels: null });

    expect(followsDefault(back)).toBe(true);
    expect(customDeal(back)).toBeNull();
    expect(customDeal(null)).toBeNull();
  });
});

describe("sameTerms", () => {
  it("compares rates to four decimals", () => {
    expect(
      sameTerms(
        { rate: "0.1430", levels: null },
        { rate: 0.143, levels: null },
      ),
    ).toBe(true);
    expect(
      sameTerms({ rate: "0.15", levels: null }, { rate: "0.2", levels: null }),
    ).toBe(false);
  });

  it("compares levels", () => {
    const levels = [
      { from: 0, rate: 0.1 },
      { from: 500, rate: 0.15 },
    ];

    expect(
      sameTerms(
        { rate: null, levels },
        { rate: null, levels: levels.map((l) => ({ ...l })) },
      ),
    ).toBe(true);
    expect(
      sameTerms(
        { rate: null, levels },
        { rate: null, levels: [{ from: 0, rate: 0.1 }] },
      ),
    ).toBe(false);
    expect(
      sameTerms({ rate: "0.1", levels: null }, { rate: null, levels }),
    ).toBe(false);
  });
});

describe("noticeDate and effectiveDateProblem", () => {
  it("defaults a change to 30 days from today, the agreement's notice", () => {
    expect(noticeDate("2026-12-17")).toBe("2027-01-16");
  });

  it("allows today or later", () => {
    expect(effectiveDateProblem("2026-12-17", "2026-12-17")).toBeNull();
    expect(effectiveDateProblem("2027-01-16", "2026-12-17")).toBeNull();
    expect(effectiveDateProblem("2026-12-16", "2026-12-17")).toBe(
      "The new rate can take effect today or later",
    );
    expect(effectiveDateProblem("", "2026-12-17")).toBe(
      "Choose the day the new rate takes effect",
    );
  });

  it("tells the owner about earlier orders and the notice", () => {
    expect(RULE_CHANGE_HINT).toBe(
      "Orders made before this day keep their current rate. Partners must get 30 days' notice of a change.",
    );
  });
});

describe("scheduledChangeText", () => {
  it("says what the rate changes to and when", () => {
    expect(
      scheduledChangeText(rule({ rate: "0.1500", effectiveOn: "2027-01-16" })),
    ).toBe("Changes to 15% on January 16, 2027");
    expect(
      scheduledChangeText(
        rule({
          rate: null,
          levels: [
            { from: 0, rate: 0.1 },
            { from: 500, rate: 0.15 },
          ],
          effectiveOn: "2027-01-16",
        }),
      ),
    ).toBe("Changes to 10% to start, 15% from $500.00 on January 16, 2027");
  });

  it("says when a partner goes back to the program's rate", () => {
    expect(
      scheduledChangeText(
        rule({
          partnerId: "p1",
          rate: null,
          levels: null,
          effectiveOn: "2027-01-16",
        }),
      ),
    ).toBe("Back to the program's rate on January 16, 2027");
  });
});
