import { describe, expect, test } from "bun:test";

import { avatarTone, initials } from "./components/Avatar";
import { companyLocation, websiteHost, websiteUrl } from "./records";
import { getTagChipClass, getTagTone } from "./tagPalette";

describe("websiteHost", () => {
  test("shows a bare host without scheme, www or trailing slash", () => {
    expect(websiteHost("https://www.pallas.archi/")).toBe("pallas.archi");
    expect(websiteHost("http://gristmill.beer")).toBe("gristmill.beer");
  });

  test("accepts a value typed without a scheme", () => {
    expect(websiteHost("orielbooks.com")).toBe("orielbooks.com");
  });

  test("is empty when there is no website", () => {
    expect(websiteHost(null)).toBe("");
    expect(websiteHost("")).toBe("");
  });
});

describe("websiteUrl", () => {
  test("links web addresses, adding https when the scheme is missing", () => {
    expect(websiteUrl("pallas.archi")).toBe("https://pallas.archi/");
    expect(websiteUrl("http://gristmill.beer")).toBe("http://gristmill.beer/");
  });

  test("never links a non-web scheme", () => {
    expect(websiteUrl("javascript:alert(1)")).toBeNull();
    expect(websiteUrl("ftp://files.example.com")).toBeNull();
  });
});

describe("companyLocation", () => {
  test("joins city and region", () => {
    expect(
      companyLocation({ city: "Portland", state: "OR", country: "US" }),
    ).toBe("Portland, OR");
  });

  test("falls back to the country alone", () => {
    expect(companyLocation({ city: null, state: null, country: "US" })).toBe(
      "US",
    );
  });
});

describe("initials", () => {
  test("takes the first and last word", () => {
    expect(initials("Noah Raman")).toBe("NR");
    expect(initials("Ashgrove Type Foundry")).toBe("AF");
  });

  test("uses two letters of a single word, ignoring punctuation", () => {
    expect(initials("Delphine")).toBe("DE");
    expect(initials("Halden & Reese")).toBe("HR");
  });

  test("never comes back empty", () => {
    expect(initials("  ")).toBe("?");
  });
});

describe("stable colors", () => {
  test("the same name always gets the same avatar tone", () => {
    expect(avatarTone("Noah Raman")).toBe(avatarTone("Noah Raman"));
  });

  test("tags without a set color still get a colored tone", () => {
    expect(getTagTone("press")).not.toBe("neutral");
    expect(getTagChipClass("press")).toBe(getTagChipClass("press"));
  });

  test("set tag colors stay as they were", () => {
    expect(getTagTone("client")).toBe("viewed");
    expect(getTagTone("inactive")).toBe("neutral");
  });
});
