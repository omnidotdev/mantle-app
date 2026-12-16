import { describe, expect, it } from "bun:test";

import { etsyCodeSteps, etsyCouponLink, normalizeCode } from "./links";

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
