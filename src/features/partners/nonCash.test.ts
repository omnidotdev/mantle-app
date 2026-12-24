import { describe, expect, it } from "bun:test";

import {
  draftOf,
  emptyNonCashDraft,
  nonCashByYear,
  nonCashDraftProblem,
  nonCashFields,
  sortNonCashItems,
} from "./nonCash";

import type { NonCashItem } from "./nonCash";

const item = (fields: Partial<NonCashItem> = {}): NonCashItem => ({
  rowId: "n1",
  kind: "product",
  description: "Starter kit",
  retailValue: "84.00",
  givenOn: "2026-03-02",
  note: null,
  ...fields,
});

describe("nonCashDraftProblem", () => {
  const draft = {
    ...emptyNonCashDraft("2026-05-01"),
    description: "Starter kit",
    retailValue: "84",
  };

  it("accepts a described item with a positive retail value and a date", () => {
    expect(nonCashDraftProblem(draft)).toBeNull();
    expect(nonCashDraftProblem({ ...draft, retailValue: "0.50" })).toBeNull();
  });

  it("asks for a description, a positive value of at most cents, and a date", () => {
    expect(nonCashDraftProblem({ ...draft, description: "  " })).toBe(
      "Say what you gave them",
    );
    expect(
      nonCashDraftProblem({ ...draft, description: "x".repeat(201) }),
    ).toContain("200 characters");
    for (const retailValue of ["", "0", "-5", "1.234", "abc"])
      expect(nonCashDraftProblem({ ...draft, retailValue })).toBe(
        "Enter its retail value, more than zero",
      );
    expect(nonCashDraftProblem({ ...draft, givenOn: "" })).toBe(
      "Enter the date you gave it",
    );
  });
});

describe("nonCashFields", () => {
  it("trims what the API checks and leaves an empty note out", () => {
    expect(
      nonCashFields({
        kind: "plan_access",
        description: "  Pro plan, 12 months ",
        retailValue: " 240.00 ",
        givenOn: "2026-02-01",
        note: "  ",
      }),
    ).toEqual({
      kind: "plan_access",
      description: "Pro plan, 12 months",
      retailValue: "240.00",
      givenOn: new Date("2026-02-01T00:00:00.000Z"),
      note: null,
    });
  });

  it("round-trips an item through its draft", () => {
    const saved = item({ kind: "plan_access", note: "Annual" });
    expect(nonCashFields(draftOf(saved))).toEqual({
      kind: "plan_access",
      description: "Starter kit",
      retailValue: "84.00",
      givenOn: new Date("2026-03-02T00:00:00.000Z"),
      note: "Annual",
    });
  });
});

describe("sortNonCashItems and nonCashByYear", () => {
  const items = [
    item({ rowId: "a", givenOn: "2025-12-31", retailValue: "10.10" }),
    item({ rowId: "b", givenOn: "2026-06-01", retailValue: "20.20" }),
    item({ rowId: "c", givenOn: "2026-01-01", retailValue: "0.10" }),
  ];

  it("lists the newest first", () => {
    expect(sortNonCashItems(items).map((i) => i.rowId)).toEqual([
      "b",
      "c",
      "a",
    ]);
  });

  it("totals each year's retail value, newest year first, to the cent", () => {
    expect(nonCashByYear(items)).toEqual([
      { year: "2026", total: 20.3 },
      { year: "2025", total: 10.1 },
    ]);
  });
});
