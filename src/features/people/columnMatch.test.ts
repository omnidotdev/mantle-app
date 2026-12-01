import { describe, expect, test } from "bun:test";

import {
  matchesColumns,
  parseColumnMatch,
  serializeColumnMatch,
} from "@/features/people/columnMatch";

describe("column match filters", () => {
  test("round-trips any text through the URL param", () => {
    const match = { name: "Ada; L:ove", email: "wapo.com" };
    expect(parseColumnMatch(serializeColumnMatch(match))).toEqual(match);
    expect(serializeColumnMatch({ name: "  " })).toBe("");
    expect(parseColumnMatch("bad;name:%E0%A4%A;email:x")).toEqual({
      email: "x",
    });
  });

  test("keeps rows whose columns contain every filter's text", () => {
    const row = { name: "Ada Lovelace", email: ["ada@wapo.com", "a@b.c"] };
    expect(matchesColumns(row, { name: "love" })).toBe(true);
    expect(matchesColumns(row, { email: "WAPO" })).toBe(true);
    expect(matchesColumns(row, { name: "ada", email: "nyt" })).toBe(false);
    expect(matchesColumns(row, {})).toBe(true);
  });
});
