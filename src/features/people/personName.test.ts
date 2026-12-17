import { describe, expect, test } from "bun:test";

import { fullPersonName, personName } from "./types";

describe("person names", () => {
  test("the full name includes the middle name", () => {
    expect(
      fullPersonName({
        firstName: "Audrey",
        middleName: "Lorea",
        lastName: "Thweatt",
      }),
    ).toBe("Audrey Lorea Thweatt");
  });

  test("the full name without a middle name is first and last", () => {
    expect(
      fullPersonName({ firstName: "Jane", middleName: null, lastName: "Doe" }),
    ).toBe("Jane Doe");
    expect(
      fullPersonName({ firstName: "Jane", middleName: "  ", lastName: "Doe" }),
    ).toBe("Jane Doe");
  });

  test("lists keep first and last only", () => {
    expect(
      personName({
        firstName: "Audrey",
        middleName: "Lorea",
        lastName: "Thweatt",
      } as { firstName: string; lastName: string }),
    ).toBe("Audrey Thweatt");
  });
});
