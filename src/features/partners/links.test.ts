import { describe, expect, it } from "bun:test";

import { copyKey } from "@/components/core/LinkedCopy";
import {
  etsyCodeSteps,
  etsyCouponLink,
  haloCodeSteps,
  haloStoreLink,
  normalizeCode,
  referralLink,
} from "./links";

describe("etsyCouponLink", () => {
  it("builds the shop's coupon link with the code as Etsy shows it", () => {
    expect(etsyCouponLink("matterforgeco", "AUDREY")).toBe(
      "https://matterforgeco.etsy.com?coupon=AUDREY",
    );
  });

  it("trims and lowercases the shop name, which is a host name", () => {
    expect(etsyCouponLink("  MatterForgeCo ", "JANE")).toBe(
      "https://matterforgeco.etsy.com?coupon=JANE",
    );
  });

  it("has no link without a shop or a code", () => {
    expect(etsyCouponLink("", "JANE")).toBeNull();
    expect(etsyCouponLink(null, "JANE")).toBeNull();
    expect(etsyCouponLink("matterforgeco", "")).toBeNull();
  });
});

describe("etsyCodeSteps", () => {
  it("lists the Etsy steps with the code and percent filled in", () => {
    const steps = etsyCodeSteps({ code: "AUDREY", discountPercent: 10 });

    expect(steps[0]).toBe(
      "In Etsy, open Shop Manager > Marketing > Sales and discounts",
    );
    expect(steps.join("\n")).toContain("Create a promo code");
    expect(steps.join("\n")).toContain("10% off");
    expect(steps.join("\n")).toContain("AUDREY");
    expect(steps.join("\n")).toContain("no end date");
    expect(steps.at(-1)).toBe(
      "Make sure no other shop offer beats a partner code",
    );
  });
});

describe("haloStoreLink", () => {
  it("opens the storefront's home page with the code lowercased", () => {
    expect(haloStoreLink("https://aerialbiotechnics.com", "MIA")).toBe(
      "https://aerialbiotechnics.com/?code=mia",
    );
    expect(haloStoreLink(" https://Shop.Example.com ", "JANE")).toBe(
      "https://shop.example.com/?code=jane",
    );
  });

  it("is null without a storefront or a code", () => {
    expect(haloStoreLink("", "MIA")).toBeNull();
    expect(haloStoreLink("https://aerialbiotechnics.com", null)).toBeNull();
    expect(haloStoreLink("not a url", "MIA")).toBeNull();
  });
});

describe("haloCodeSteps", () => {
  it("lists the Halo steps with the code and percent filled in", () => {
    const steps = haloCodeSteps({ code: "MIA", discountPercent: 15 }).map(
      copyKey,
    );

    expect(steps[0]).toBe(
      "In [halo], open the store, then Marketing > Discounts",
    );
    expect(steps.join("\n")).toContain("MIA");
    expect(steps.join("\n")).toContain("Percentage and the value to 15");
    expect(steps.join("\n")).toContain("no end date");
    // A code scoped to some products earns only on those
    expect(steps.join("\n")).toContain("The partner earns only on those");
  });
});

describe("normalizeCode", () => {
  it("trims and uppercases", () => {
    expect(normalizeCode("  audrey ")).toEqual({ code: "AUDREY", error: null });
  });

  it("keeps letters and digits up to 20", () => {
    expect(normalizeCode("jane2026")).toEqual({
      code: "JANE2026",
      error: null,
    });
    expect(normalizeCode("A".repeat(20)).error).toBeNull();
  });

  it("asks for a code when empty", () => {
    expect(normalizeCode("   ")).toEqual({
      code: "",
      error: "Enter a code",
    });
  });

  it("rejects anything but letters and digits", () => {
    expect(normalizeCode("jane-10").error).toBe(
      "Use only letters and digits, no spaces or symbols",
    );
    expect(normalizeCode("jane doe").error).toBe(
      "Use only letters and digits, no spaces or symbols",
    );
  });

  it("rejects codes over 20 characters", () => {
    expect(normalizeCode("A".repeat(21)).error).toBe(
      "Keep the code to 20 characters or fewer",
    );
  });
});

describe("referralLink", () => {
  const site = "https://omni.dev";

  it("adds the lowercased code to a path on the site", () => {
    expect(referralLink(site, "/pricing", "JANE")).toBe(
      "https://omni.dev/pricing?ref=jane",
    );
  });

  it("links the home page when no path is given, and adds a missing slash", () => {
    expect(referralLink(site, "", "JANE")).toBe("https://omni.dev/?ref=jane");
    expect(referralLink(site, "  pricing ", "JANE")).toBe(
      "https://omni.dev/pricing?ref=jane",
    );
  });

  it("takes a full link on the site, lowercased", () => {
    expect(
      referralLink(
        "https://Omni.dev/",
        "https://omni.dev/Products/Fractal",
        "JANE",
      ),
    ).toBe("https://omni.dev/products/fractal?ref=jane");
  });

  it("keeps the link's query and section, replacing any other code", () => {
    expect(referralLink(site, "/pricing?plan=pro", "JANE")).toBe(
      "https://omni.dev/pricing?plan=pro&ref=jane",
    );
    expect(referralLink(site, "/?ref=other", "JANE")).toBe(
      "https://omni.dev/?ref=jane",
    );
    expect(referralLink(site, "/docs#setup", "JANE")).toBe(
      "https://omni.dev/docs?ref=jane#setup",
    );
  });

  it("has no link for another site, or without a site or code", () => {
    expect(referralLink(site, "https://example.com/x", "JANE")).toBeNull();
    expect(referralLink(site, "/pricing", "")).toBeNull();
    expect(referralLink(null, "/pricing", "JANE")).toBeNull();
  });
});
