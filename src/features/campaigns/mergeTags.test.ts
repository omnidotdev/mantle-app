import { describe, expect, it } from "bun:test";

import { addressDomain, applyMergeTags, toVariables } from "./mergeTags";

describe("applyMergeTags", () => {
  it("fills known tags and leaves unknown ones as written", () => {
    expect(
      applyMergeTags("Hi {{firstName}}, {{ company }} {{nope}}", {
        firstName: "Priya",
        company: "Northwind",
      }),
    ).toBe("Hi Priya, Northwind {{nope}}");
  });

  it("escapes values for an HTML body", () => {
    expect(
      applyMergeTags(
        "<p>{{company}}</p>",
        { company: "A & <B>" },
        { html: true },
      ),
    ).toBe("<p>A &amp; &lt;B&gt;</p>");
  });
});

describe("toVariables", () => {
  it("keeps string values only", () => {
    expect(toVariables({ firstName: "Sam", count: 2 })).toEqual({
      firstName: "Sam",
    });
    expect(toVariables(null)).toEqual({});
    expect(toVariables(["a"])).toEqual({});
  });
});

describe("addressDomain", () => {
  it("reads the domain from either address form", () => {
    expect(addressDomain("Press <press@Basalt.co>")).toBe("basalt.co");
    expect(addressDomain("hello@basalt.co")).toBe("basalt.co");
    expect(addressDomain("nobody")).toBeNull();
  });
});
