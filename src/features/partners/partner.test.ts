import { describe, expect, it } from "bun:test";

import {
  dateInput,
  parseBuyerIds,
  partnerDisplayName,
  percentToRate,
  rateToPercent,
  removalEndDate,
} from "./partner";

describe("partnerDisplayName", () => {
  it("prefers the person, then the company", () => {
    expect(
      partnerDisplayName({
        person: { firstName: "Jane", lastName: "Doe" },
        company: { name: "Doe Studio" },
      }),
    ).toBe("Jane Doe");
    expect(partnerDisplayName({ person: null, company: { name: "Doe" } })).toBe(
      "Doe",
    );
    expect(partnerDisplayName({ person: null, company: null })).toBe(
      "Unnamed partner",
    );
  });
});

describe("removalEndDate", () => {
  it("ends today, so sales from today on stop counting", () => {
    expect(removalEndDate("2026-12-01", "2026-12-16")).toBe("2026-12-16");
  });

  it("ends the day after the start when they started today or later", () => {
    expect(removalEndDate("2026-12-16", "2026-12-16")).toBe("2026-12-17");
    expect(removalEndDate("2026-12-31", "2026-12-16")).toBe("2027-01-01");
  });
});

describe("parseBuyerIds", () => {
  it("splits on commas and spaces and drops repeats", () => {
    expect(parseBuyerIds(" 123, 456 456\n789 ")).toEqual(["123", "456", "789"]);
    expect(parseBuyerIds("")).toEqual([]);
  });
});

describe("rates", () => {
  it("turns a typed percent into a rate fraction", () => {
    expect(percentToRate("15")).toBe("0.1500");
    expect(percentToRate("12.5")).toBe("0.1250");
    expect(percentToRate("")).toBeNull();
    expect(percentToRate("abc")).toBeNull();
  });

  it("turns a rate fraction into a percent to edit", () => {
    expect(rateToPercent("0.1500")).toBe("15");
    expect(rateToPercent("0.1250")).toBe("12.5");
    expect(rateToPercent(null)).toBe("");
  });
});

describe("dateInput", () => {
  it("sends a calendar date as UTC midnight, which the API stores as that day", () => {
    expect(dateInput("2026-12-07").toISOString()).toBe(
      "2026-12-07T00:00:00.000Z",
    );
  });
});
