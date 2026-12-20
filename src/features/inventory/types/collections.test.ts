import { describe, expect, it } from "bun:test";

import { parseCollections } from "./product";

describe("parseCollections", () => {
  it("splits on commas, trims, and drops empty names", () => {
    expect(parseCollections(" Zodiac, Gifts ,, ")).toEqual(["Zodiac", "Gifts"]);
  });

  it("keeps each name once, ignoring case, in the order typed", () => {
    expect(parseCollections("Zodiac, zodiac, Desk, ZODIAC")).toEqual([
      "Zodiac",
      "Desk",
    ]);
  });

  it("caps a name at 80 characters", () => {
    expect(parseCollections("x".repeat(90))[0]).toHaveLength(80);
  });

  it("reads an empty line as no collections", () => {
    expect(parseCollections("")).toEqual([]);
  });
});
