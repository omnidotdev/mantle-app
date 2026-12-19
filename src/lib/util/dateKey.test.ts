import { describe, expect, it } from "bun:test";

import { todayKey } from "./dateKey";

describe("todayKey", () => {
  it("uses the local calendar day, not the UTC one", () => {
    // 11pm local on Dec 18 is already Dec 19 in UTC for any zone west of it
    const lateEvening = new Date(2026, 11, 18, 23, 30);

    expect(todayKey(lateEvening)).toBe("2026-12-18");
  });

  it("pads single-digit months and days", () => {
    expect(todayKey(new Date(2026, 0, 5, 12))).toBe("2026-01-05");
  });
});
