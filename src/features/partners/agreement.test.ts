import { describe, expect, it } from "bun:test";

import {
  AGREEMENT_BLANKS,
  DEFAULT_AGREEMENT,
  LINK_AGREEMENT,
  agreementVersionStatus,
  agreementView,
  coverText,
  replaceCommission,
  shortCompanyName,
  standardAgreement,
} from "./agreement";

describe("shortCompanyName", () => {
  it("drops the legal suffix", () => {
    expect(shortCompanyName("Northwind Goods LLC")).toBe("Northwind Goods");
    expect(shortCompanyName("Northwind Goods, Inc.")).toBe("Northwind Goods");
    expect(shortCompanyName("Northwind Goods")).toBe("Northwind Goods");
  });
});

describe("DEFAULT_AGREEMENT", () => {
  it("is the canonical template, filled per partner from settings", () => {
    expect(DEFAULT_AGREEMENT.startsWith("# [BRAND] Partner Agreement\n")).toBe(
      true,
    );
    for (const blank of [
      "[COMPANY NAME]",
      "[STATE OF FORMATION]",
      "[ENTITY TYPE]",
      "[PARTNER NAME]",
      "[START DATE]",
      "[CODE]",
      "[DISCOUNT]",
      "[SHOP]",
      "[LINK]",
      "[RATE]",
      "[HOLD DAYS]",
      "[PAYMENT METHOD]",
      "[MINIMUM]",
      "[PRIVACY URL]",
      "[SIGNER NAME]",
      "[SIGNER TITLE]",
    ])
      expect(DEFAULT_AGREEMENT).toContain(blank);
  });

  it("states no number or company fact of its own", () => {
    expect(DEFAULT_AGREEMENT).not.toMatch(/\$\d|\d+%/);
  });

  it("drops its signature blanks for Signet", () => {
    const cover = coverText(DEFAULT_AGREEMENT);

    expect(cover).not.toContain("____");
    expect(cover).not.toContain("Signature:");
    expect(cover.endsWith("by talking first.\n")).toBe(true);
    expect(cover).not.toContain("Version");
  });
});

describe("LINK_AGREEMENT", () => {
  it("is the link-program template, for sign-ups paid by subscription", () => {
    expect(LINK_AGREEMENT.startsWith("# [BRAND] Partner Agreement\n")).toBe(
      true,
    );
    expect(LINK_AGREEMENT).toContain("## 1. Your link and commission");
    expect(LINK_AGREEMENT).toContain("[MONTHS]");
    expect(LINK_AGREEMENT).not.toMatch(/\$\d|\d+%/);
  });

  it("shares the shop agreement's signature blocks", () => {
    const signatures = (text: string) => text.slice(text.indexOf("Signature:"));

    expect(signatures(LINK_AGREEMENT)).toBe(signatures(DEFAULT_AGREEMENT));
    expect(coverText(LINK_AGREEMENT)).not.toContain("Signature:");
  });
});

describe("standardAgreement", () => {
  it("gives a link program the link-program agreement", () => {
    expect(standardAgreement({ linkSite: "https://omni.dev" })).toEqual({
      kind: "link",
      terms: LINK_AGREEMENT,
    });
  });

  it("gives a shop program the shop agreement, even with a link site", () => {
    expect(standardAgreement({ linkSite: "" }).terms).toBe(DEFAULT_AGREEMENT);
    expect(
      standardAgreement({ etsyShop: "northwind", linkSite: "https://x.dev" }),
    ).toEqual({ kind: "shop", terms: DEFAULT_AGREEMENT });
    expect(
      standardAgreement({ haloStoreId: "store-1", linkSite: "https://x.dev" })
        .kind,
    ).toBe("shop");
  });
});

describe("AGREEMENT_BLANKS", () => {
  const listed: string[] = Object.values(AGREEMENT_BLANKS).flat();

  it("lists every blank the API fills", () => {
    // Mirrors mantle-api `AGREEMENT_PLACEHOLDERS`, less the legacy `[10]`
    expect([...listed].sort()).toEqual(
      [
        "[BRAND]",
        "[COMPANY NAME]",
        "[STATE OF FORMATION]",
        "[ENTITY TYPE]",
        "[PARTNER NAME]",
        "[START DATE]",
        "[CODE]",
        "[DISCOUNT]",
        "[SHOP]",
        "[LINK]",
        "[RATE]",
        "[MONTHS]",
        "[HOLD DAYS]",
        "[PAYMENT METHOD]",
        "[MINIMUM]",
        "[PRIVACY URL]",
        "[VERSION]",
        "[SIGNER]",
        "[SIGNER NAME]",
        "[SIGNER TITLE]",
      ].sort(),
    );
  });

  it("covers every blank either standard agreement uses", () => {
    for (const terms of [DEFAULT_AGREEMENT, LINK_AGREEMENT])
      for (const blank of terms.match(/\[[A-Z ]+\]/g) ?? [])
        expect(listed).toContain(blank);
  });
});

describe("replaceCommission", () => {
  it("follows an older agreement's written commission line", () => {
    const line = (rate: string) =>
      `- **Your commission:** ${rate} of the item total (after the discount, not counting shipping or tax) on every order that uses your code. Refunded or cancelled orders earn no commission and do not count.`;
    const result = replaceCommission(
      line("15%"),
      { rate: 0.15 },
      { rate: 0.2 },
    );

    expect(result).toEqual({ terms: line("20%"), replaced: true });
  });

  it("leaves the standard agreement's [RATE] alone", () => {
    expect(
      replaceCommission(DEFAULT_AGREEMENT, { rate: 0.15 }, { rate: 0.2 }),
    ).toEqual({ terms: DEFAULT_AGREEMENT, replaced: false });
  });
});

describe("agreementVersionStatus", () => {
  it("flags a partner sent an older version than the program's", () => {
    expect(agreementVersionStatus(1, 2)).toEqual({
      label: "Version 1",
      outdated: true,
    });
    expect(agreementVersionStatus(2, 2)).toEqual({
      label: "Version 2",
      outdated: false,
    });
  });

  it("is null without a copy of what they were sent", () => {
    expect(agreementVersionStatus(null, 2)).toBeNull();
  });
});

describe("agreementView", () => {
  const current =
    "# Terms\n\nPaid monthly.\n\n**Jane**: ______  Date: ______\n";

  it("shows the agreement sent, with its date and version", () => {
    const view = agreementView({
      current,
      sent: {
        text: coverText(current),
        version: "2026-12",
        sentAt: "2026-12-10T15:00:00.000Z",
      },
      signedOn: null,
    });
    expect(view.text).toBe("# Terms\n\nPaid monthly.\n");
    expect(view.fromSnapshot).toBe(true);
    expect(view.caption).toBe("Sent December 10, 2026 · Version 2026-12");
    expect(view.changed).toBe(false);
  });

  it("notes when the program's terms changed since it was sent", () => {
    const view = agreementView({
      current: current.replace("monthly", "weekly"),
      sent: { text: coverText(current), sentAt: "2026-12-10T15:00:00.000Z" },
      signedOn: "2026-12-12",
    });
    expect(view.text).toBe(coverText(current));
    expect(view.changed).toBe(true);
    expect(view.caption).toBe(
      "Sent December 10, 2026 · Signed December 12, 2026",
    );
  });

  it("falls back to the current terms, labelled as not yet sent", () => {
    expect(agreementView({ current, sent: null })).toEqual({
      text: current,
      caption: "Current program terms, not yet sent",
      fromSnapshot: false,
      changed: false,
    });
    expect(
      agreementView({ current, sent: null, signedOn: "2026-11-01" }).caption,
    ).toBe(
      "Current program terms. No copy of what they signed is kept in Mantle.",
    );
    expect(agreementView({ current: null, sent: null }).text).toBeNull();
  });
});
