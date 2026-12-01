import { describe, expect, test } from "bun:test";

import {
  pickFilters,
  sameFilters,
  toViewFilters,
  viewSearch,
} from "@/features/savedViews/filters";

describe("saved view filters", () => {
  test("drops defaults and unknown keys", () => {
    expect(
      pickFilters({
        tab: "contacts",
        search: "",
        type: "all",
        fields: "rel:press",
        sortBy: "lastName",
      }),
    ).toEqual({ fields: "rel:press", sortBy: "lastName" });
  });

  test("compares equal however unset params are spelled", () => {
    expect(
      sameFilters(pickFilters({ search: "", type: "all" }), toViewFilters({})),
    ).toBe(true);
    expect(sameFilters({ search: "a" }, { search: "b" })).toBe(false);
  });

  test("ignores malformed stored filters", () => {
    expect(toViewFilters(null)).toEqual({});
    expect(toViewFilters(["x"])).toEqual({});
    expect(toViewFilters({ sortDir: 3, search: "x" })).toEqual({ search: "x" });
  });

  test("opens a view with every list param set", () => {
    expect(viewSearch({ fields: "a:b", sortDir: "sideways" })).toEqual({
      search: "",
      type: "all",
      fields: "a:b",
      company: "",
      tag: "",
      consent: "",
      match: "",
      sortBy: undefined,
      sortDir: undefined,
    });
  });
});
