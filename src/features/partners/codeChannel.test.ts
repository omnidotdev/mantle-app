import { describe, expect, it } from "bun:test";

import {
  codeChannel,
  codeOffClause,
  programCodeChannel,
} from "@/features/partners/codeChannel";

describe("programCodeChannel", () => {
  it("is Etsy for a program with an Etsy shop, even with a link site", () => {
    expect(
      programCodeChannel({
        etsyShop: "matterforgeco",
        linkSite: "https://x.dev",
      }),
    ).toBe("etsy");
  });

  it("is Halo for a program on a Halo store without an Etsy shop", () => {
    expect(programCodeChannel({ haloStoreId: "store-1" })).toBe("halo");
  });

  it("is a referral link for a program with only a link site", () => {
    expect(
      programCodeChannel({ etsyShop: " ", linkSite: "https://omni.dev" }),
    ).toBe("link");
  });

  it("is Etsy for a program on no channel", () => {
    expect(programCodeChannel({})).toBe("etsy");
    expect(programCodeChannel(null)).toBe("etsy");
  });
});

describe("codeChannel", () => {
  it("keeps a code stored as Halo or link", () => {
    expect(codeChannel("halo", { etsyShop: "shop" })).toBe("halo");
    expect(codeChannel("link", { etsyShop: "shop" })).toBe("link");
  });

  it("reads a code stored as an Etsy coupon through its program", () => {
    expect(codeChannel("etsy", { linkSite: "https://omni.dev" })).toBe("link");
    expect(codeChannel("etsy", { haloStoreId: "store-1" })).toBe("halo");
    expect(codeChannel("etsy", { etsyShop: "shop" })).toBe("etsy");
    expect(codeChannel(null, {})).toBe("etsy");
  });
});

describe("codeOffClause", () => {
  it("lists an Etsy coupon or a Halo discount code to turn off", () => {
    expect(codeOffClause("etsy")).toBe(
      "their Etsy coupon is listed to turn off",
    );
    expect(codeOffClause("halo")).toBe(
      "their discount code is listed to turn off",
    );
  });

  it("says nothing for a referral link's code, which has nothing to turn off", () => {
    expect(codeOffClause("link")).toBeNull();
  });
});
