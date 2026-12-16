import { describe, expect, it } from "bun:test";

import { formatRate, levelsSummary, nextLevel, validateLevels } from "./levels";

describe("validateLevels", () => {
  it("accepts levels that start at 0 and rise", () => {
    expect(
      validateLevels([
        { from: 0, rate: 0.1 },
        { from: 500, rate: 0.15 },
        { from: 2000, rate: 0.2 },
      ]),
    ).toBeNull();
  });

  it("needs at least one level", () => {
    expect(validateLevels([])).toBe("Add at least one level");
  });

  it("starts at $0", () => {
    expect(validateLevels([{ from: 100, rate: 0.1 }])).toBe(
      "The first level must start at $0",
    );
  });

  it("needs each level to start above the one before", () => {
    expect(
      validateLevels([
        { from: 0, rate: 0.1 },
        { from: 500, rate: 0.15 },
        { from: 500, rate: 0.2 },
      ]),
    ).toBe("Each level must start at a higher amount than the one before");
  });

  it("needs rates above 0% and at most 100%", () => {
    expect(validateLevels([{ from: 0, rate: 0 }])).toBe(
      "Each rate must be above 0% and at most 100%",
    );
    expect(validateLevels([{ from: 0, rate: 1.5 }])).toBe(
      "Each rate must be above 0% and at most 100%",
    );
    expect(validateLevels([{ from: 0, rate: 1 }])).toBeNull();
  });

  it("refuses amounts that are not numbers", () => {
    expect(validateLevels([{ from: Number.NaN, rate: 0.1 }])).toBe(
      "Enter an amount and a rate for every level",
    );
  });
});

describe("formatRate", () => {
  it("shows a fraction as a percent", () => {
    expect(formatRate(0.15)).toBe("15%");
    expect(formatRate("0.1500")).toBe("15%");
    expect(formatRate(0.125)).toBe("12.5%");
  });
});

describe("nextLevel", () => {
  const levels = [
    { from: 0, rate: 0.1 },
    { from: 500, rate: 0.15 },
    { from: 2000, rate: 0.2 },
  ];

  it("names the next level and how far away it is", () => {
    expect(nextLevel(levels, 320)).toEqual({
      from: 500,
      rate: 0.15,
      remaining: 180,
    });
  });

  it("has none past the top level", () => {
    expect(nextLevel(levels, 2500)).toBeNull();
  });

  it("has none without levels", () => {
    expect(nextLevel(null, 100)).toBeNull();
  });
});

describe("levelsSummary", () => {
  it("reads as plain words", () => {
    expect(
      levelsSummary([
        { from: 0, rate: 0.1 },
        { from: 500, rate: 0.15 },
      ]),
    ).toBe("10% to start, 15% from $500.00");
  });
});
