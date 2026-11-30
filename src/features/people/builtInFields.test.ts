import { describe, expect, test } from "bun:test";

import { parseHiddenFields, withField } from "@/features/people/builtInFields";

describe("built-in field visibility", () => {
  test("reads only known fields", () => {
    const hidden = parseHiddenFields({
      person: ["phone", "firstName", 3],
      company: "industry",
    });
    expect([...hidden.person]).toEqual(["phone"]);
    expect([...hidden.company]).toEqual([]);
    expect([...parseHiddenFields(null).person]).toEqual([]);
  });

  test("hides and shows one field", () => {
    const hidden = parseHiddenFields({ person: ["phone"] });
    expect(withField(hidden, "person", "tags", true)).toEqual({
      person: ["phone", "tags"],
      company: [],
    });
    expect(withField(hidden, "person", "phone", false)).toEqual({
      person: [],
      company: [],
    });
  });
});
