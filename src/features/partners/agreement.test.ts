import { describe, expect, it } from "bun:test";

import {
  agreementView,
  coverText,
  defaultAgreement,
  fillAgreement,
  paymentMethodMidSentence,
  replaceCommission,
  shortCompanyName,
  withCustomRate,
} from "./agreement";

const program = {
  companyName: "Northwind Goods LLC",
  etsyShop: "northwindgoods",
  holdDays: 30,
  minimumPayout: "25.00",
};

describe("shortCompanyName", () => {
  it("drops the legal suffix", () => {
    expect(shortCompanyName("Northwind Goods LLC")).toBe("Northwind Goods");
    expect(shortCompanyName("Northwind Goods, Inc.")).toBe("Northwind Goods");
    expect(shortCompanyName("Northwind Goods")).toBe("Northwind Goods");
  });
});

describe("defaultAgreement", () => {
  it("fills in the company, link pattern, hold and minimum", () => {
    const terms = defaultAgreement({ ...program, rule: { rate: 0.15 } });

    expect(terms).toStartWith("# Northwind Goods Partner Agreement");
    expect(terms).toContain(
      'This agreement is between **Northwind Goods LLC** ("Northwind Goods") and **[PARTNER NAME]** ("you")',
    );
    expect(terms).toContain("`https://northwindgoods.etsy.com?coupon=[CODE]`");
    expect(terms).toContain("**[10]% off**");
    expect(terms).toContain("held **30 days**");
    expect(terms).toContain("reaches **$25.00**");
    expect(terms).toContain("**Northwind Goods LLC**: ____");
    expect(terms).not.toContain("MatterForge");
  });

  it("states a flat rate the way the program pays it", () => {
    const terms = defaultAgreement({ ...program, rule: { rate: 0.15 } });

    expect(terms).toContain(
      "**Your commission:** 15% of the item total (after the discount, not counting shipping or tax) on every order that uses your code.",
    );
    expect(terms).toContain(
      "Refunded or cancelled orders earn no commission and do not count.",
    );
    expect(terms).toContain("Commissions already approved never change.");
    expect(terms).not.toContain("level");
  });

  it("states levels, and that a level once reached is kept", () => {
    const terms = defaultAgreement({
      ...program,
      rule: {
        levels: [
          { from: 0, rate: 0.1 },
          { from: 500, rate: 0.15 },
        ],
      },
    });

    expect(terms).toContain("10% to start, 15% from $500.00");
    expect(terms).toContain("A level once reached is kept.");
    expect(terms).toContain("Commissions already approved never change.");
  });

  it("leaves the link out when the program has no Etsy shop", () => {
    const terms = defaultAgreement({
      ...program,
      etsyShop: null,
      rule: { rate: 0.15 },
    });

    expect(terms).not.toContain("**Your link:**");
  });

  it("names a company once when it has no legal suffix", () => {
    const terms = defaultAgreement({
      ...program,
      companyName: "Northwind Goods",
      rule: { rate: 0.15 },
    });

    expect(terms).toContain(
      'This agreement is between **Northwind Goods** and **[PARTNER NAME]** ("you")',
    );
  });

  it("uses a placeholder when the workspace has no company name", () => {
    const terms = defaultAgreement({
      ...program,
      companyName: "",
      rule: { rate: 0.15 },
    });

    expect(terms).toContain("**[COMPANY NAME]**");
  });
});

describe("fillAgreement", () => {
  it("replaces every placeholder", () => {
    const terms =
      "[PARTNER NAME] uses [CODE] from [START DATE], paid by [PAYMENT METHOD], [10]% off. [PARTNER NAME] again.";

    expect(
      fillAgreement(terms, {
        partnerName: "Jane Doe",
        code: "JANE",
        startDate: "2026-12-07",
        paymentMethod: "PayPal",
        discountPercent: 10,
      }),
    ).toBe(
      "Jane Doe uses JANE from December 7, 2026, paid by PayPal, 10% off. Jane Doe again.",
    );
  });

  it("keeps a placeholder when its value is missing", () => {
    expect(
      fillAgreement("[CODE] by [PAYMENT METHOD]", {
        partnerName: "Jane",
        code: null,
        startDate: "2026-12-07",
        paymentMethod: "",
        discountPercent: 15,
      }),
    ).toBe("[CODE] by [PAYMENT METHOD]");
  });
});

describe("withCustomRate", () => {
  it("states a custom deal's rate in place of the program's", () => {
    const terms = defaultAgreement({ ...program, rule: { rate: 0.15 } });
    const result = withCustomRate(terms, {
      programRule: { rate: 0.15 },
      customRate: 0.2,
    });

    expect(result.replaced).toBe(true);
    expect(result.terms).toContain(
      "**Your commission:** 20% of the item total",
    );
    expect(result.terms).not.toContain("15% of the item total");
  });

  it("replaces levels with the custom rate", () => {
    const levels = [
      { from: 0, rate: 0.1 },
      { from: 500, rate: 0.15 },
    ];
    const terms = defaultAgreement({ ...program, rule: { levels } });
    const result = withCustomRate(terms, {
      programRule: { levels },
      customRate: 0.2,
    });

    expect(result.replaced).toBe(true);
    expect(result.terms).toContain("20% of the item total");
    expect(result.terms).not.toContain("to start");
  });

  it("leaves edited terms alone and says so", () => {
    const result = withCustomRate("Custom wording", {
      programRule: { rate: 0.15 },
      customRate: 0.2,
    });

    expect(result).toEqual({ terms: "Custom wording", replaced: false });
  });
});

describe("replaceCommission", () => {
  it("follows a program switching from one rate to levels", () => {
    const terms = defaultAgreement({ ...program, rule: { rate: 0.15 } });
    const levels = [
      { from: 0, rate: 0.1 },
      { from: 500, rate: 0.15 },
    ];
    const result = replaceCommission(terms, { rate: 0.15 }, { levels });

    expect(result.terms).toBe(
      defaultAgreement({ ...program, rule: { levels } }),
    );
  });
});

describe("paymentMethodMidSentence", () => {
  it("lowercases a sentence-case method, keeping acronyms", () => {
    expect(paymentMethodMidSentence("Bank transfer (ACH)")).toBe(
      "bank transfer (ACH)",
    );
    expect(paymentMethodMidSentence("Check")).toBe("check");
  });

  it("keeps names with capitals of their own as written", () => {
    expect(paymentMethodMidSentence("PayPal")).toBe("PayPal");
    expect(paymentMethodMidSentence("Cash App")).toBe("Cash App");
    expect(paymentMethodMidSentence("ACH")).toBe("ACH");
  });

  it("fills the agreement's payment method mid-sentence", () => {
    expect(
      fillAgreement("Paid by **[PAYMENT METHOD]**.", {
        partnerName: null,
        code: null,
        startDate: null,
        paymentMethod: "Bank transfer (ACH)",
        discountPercent: null,
      }),
    ).toBe("Paid by **bank transfer (ACH)**.");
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
