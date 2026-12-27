import { describe, expect, it } from "bun:test";

import { DEFAULT_AGREEMENT } from "./agreement";
import {
  DEFAULT_LEVEL_ROWS,
  LINK_MONTHS_REQUIRED,
  defaultProgramDraft,
  draftRule,
  needsRecurringMonths,
  programDraftFromRecord,
  programInput,
  ruleChanged,
  ruleInput,
  setRuleTerms,
  unknownWelcomeBlanks,
  validateProgramDraft,
} from "./program";

const fresh = () =>
  defaultProgramDraft({
    workspaceName: "Northwind",
    companyName: "Northwind Goods LLC",
    today: "2026-12-17",
  });

describe("defaultProgramDraft", () => {
  it("starts with one flat 15% rate and the usual terms", () => {
    const draft = fresh();

    expect(draft.name).toBe("Northwind Goods Partners");
    expect(draft.ruleMode).toBe("flat");
    expect(draft.ratePercent).toBe("15");
    expect(draft.buyerDiscountPercent).toBe("10");
    expect(draft.holdDays).toBe("30");
    expect(draft.minimumPayout).toBe("25.00");
    expect(draft.etsyShop).toBe("");
    expect(draft.terms).toBe(DEFAULT_AGREEMENT);
    expect(draft.termsVersion).toBe("1");
    expect(draft.termsVersionDate).toBe("2026-12-17");
    expect(draft.linkSite).toBe("");
    expect(draft.recurringMonths).toBe("");
  });

  it("names the program after the workspace without a company name", () => {
    expect(
      defaultProgramDraft({
        workspaceName: "Northwind",
        companyName: "",
        today: "2026-12-17",
      }).name,
    ).toBe("Northwind Partners");
  });

  it("offers 10% / 15% from $500 / 20% from $2,000 when levels are added", () => {
    expect(DEFAULT_LEVEL_ROWS).toEqual([
      { from: "0", percent: "10" },
      { from: "500", percent: "15" },
      { from: "2000", percent: "20" },
    ]);
  });
});

describe("draftRule", () => {
  it("reads a flat rate", () => {
    expect(draftRule(fresh())).toEqual({ rate: 0.15 });
  });

  it("reads levels", () => {
    expect(
      draftRule({ ...fresh(), ruleMode: "levels", levels: DEFAULT_LEVEL_ROWS }),
    ).toEqual({
      levels: [
        { from: 0, rate: 0.1 },
        { from: 500, rate: 0.15 },
        { from: 2000, rate: 0.2 },
      ],
    });
  });
});

describe("validateProgramDraft", () => {
  it("accepts the defaults", () => {
    expect(validateProgramDraft(fresh())).toBeNull();
  });

  it("needs a name", () => {
    expect(validateProgramDraft({ ...fresh(), name: " " })).toBe(
      "Give the program a name",
    );
  });

  it("needs a rate above 0% and at most 100%", () => {
    expect(validateProgramDraft({ ...fresh(), ratePercent: "0" })).toBe(
      "Enter a commission rate above 0% and at most 100%",
    );
    expect(validateProgramDraft({ ...fresh(), ratePercent: "120" })).toBe(
      "Enter a commission rate above 0% and at most 100%",
    );
  });

  it("checks levels in plain words", () => {
    expect(
      validateProgramDraft({
        ...fresh(),
        ruleMode: "levels",
        levels: [{ from: "100", percent: "10" }],
      }),
    ).toBe("The first level must start at $0");
  });

  it("checks the discount, hold and minimum", () => {
    expect(
      validateProgramDraft({ ...fresh(), buyerDiscountPercent: "150" }),
    ).toBe("The buyer discount must be a whole percent from 0 to 100");
    expect(validateProgramDraft({ ...fresh(), holdDays: "-1" })).toBe(
      "The hold must be a whole number of days, 0 or more",
    );
    expect(validateProgramDraft({ ...fresh(), minimumPayout: "x" })).toBe(
      "The minimum payment must be an amount, 0 or more",
    );
  });

  it("keeps the shop to an Etsy shop name", () => {
    expect(
      validateProgramDraft({ ...fresh(), etsyShop: "https://etsy.com/shop/x" }),
    ).toBe(
      "Enter only the shop name, letters and digits (as in its Etsy address)",
    );
    expect(
      validateProgramDraft({ ...fresh(), etsyShop: "northwindgoods" }),
    ).toBeNull();
  });

  it("keeps the link site to a secure site address", () => {
    expect(
      validateProgramDraft({ ...fresh(), linkSite: "http://omni.dev" }),
    ).toBe(
      "Enter the site partners link to as https://, e.g. https://omni.dev",
    );
    expect(
      validateProgramDraft({
        ...fresh(),
        linkSite: "https://omni.dev/pricing",
      }),
    ).toBe(
      "Enter the site partners link to as https://, e.g. https://omni.dev",
    );
    expect(
      validateProgramDraft({
        ...fresh(),
        linkSite: " https://Omni.dev/ ",
        recurringMonths: "12",
      }),
    ).toBeNull();
  });

  it("keeps recurring months whole, from 1 to 120", () => {
    for (const recurringMonths of ["0", "121", "1.5", "x"])
      expect(validateProgramDraft({ ...fresh(), recurringMonths })).toBe(
        "Recurring months must be a whole number from 1 to 120",
      );
    expect(
      validateProgramDraft({ ...fresh(), recurringMonths: "12" }),
    ).toBeNull();
  });

  it("needs recurring months on a program whose partners share a link", () => {
    const link = { ...fresh(), linkSite: "https://omni.dev" };
    expect(needsRecurringMonths(link)).toBe(true);
    expect(validateProgramDraft(link)).toBe(
      "A program whose partners share a link needs Recurring months: how many months a referred customer earns commission",
    );
    expect(validateProgramDraft({ ...link, recurringMonths: " " })).toBe(
      LINK_MONTHS_REQUIRED,
    );
    expect(validateProgramDraft({ ...link, recurringMonths: "12" })).toBeNull();

    // A code program keeps its codes on Etsy or Halo, and states no months
    const etsy = { ...link, etsyShop: "northwindgoods" };
    expect(needsRecurringMonths(etsy)).toBe(false);
    expect(validateProgramDraft(etsy)).toBeNull();
    expect(
      needsRecurringMonths({
        ...link,
        haloStoreId: "1b2c3d4e-5f6a-4b8c-9d0e-1f2a3b4c5d6e",
      }),
    ).toBe(false);
    expect(needsRecurringMonths(fresh())).toBe(false);
  });
});

describe("Halo store", () => {
  const store = "1b2c3d4e-5f6a-4b8c-9d0e-1f2a3b4c5d6e";

  it("takes a store id and its https storefront", () => {
    expect(
      validateProgramDraft({
        ...fresh(),
        haloStoreId: store,
        haloStoreUrl: "https://aerialbiotechnics.com",
      }),
    ).toBeNull();
  });

  it("refuses a malformed id, a storefront that isn't https, or a storefront without a store", () => {
    expect(
      validateProgramDraft({ ...fresh(), haloStoreId: "aerial" }),
    ).toContain("Halo store id");
    expect(
      validateProgramDraft({
        ...fresh(),
        haloStoreId: store,
        haloStoreUrl: "http://aerialbiotechnics.com",
      }),
    ).toContain("https://");
    expect(
      validateProgramDraft({
        ...fresh(),
        haloStoreUrl: "https://aerialbiotechnics.com",
      }),
    ).toContain("Halo store's id");
  });
});

describe("programInput and ruleInput", () => {
  it("turns the draft into what the API stores", () => {
    const draft = { ...fresh(), etsyShop: " NorthwindGoods " };

    expect(programInput(draft)).toEqual({
      name: "Northwind Goods Partners",
      etsyShop: "northwindgoods",
      buyerDiscountPercent: 10,
      holdDays: 30,
      minimumPayout: "25.00",
      terms: draft.terms,
      termsVersion: 1,
      termsVersionDate: new Date("2026-12-17T00:00:00.000Z"),
      partnerSenderEmail: null,
      welcomeSubject: null,
      welcomeMessage: null,
      linkSite: null,
      recurringMonths: null,
      haloStoreId: null,
      haloStoreUrl: null,
      guideSite: null,
      guideAccent: null,
      guideLogo: null,
      guidePages: null,
      guideNotes: null,
      guidePosting: null,
    });
    expect(
      programInput({
        ...draft,
        haloStoreId: " 1B2C3D4E-5F6A-4B8C-9D0E-1F2A3B4C5D6E ",
        haloStoreUrl: " https://AerialBiotechnics.com/ ",
      }),
    ).toMatchObject({
      haloStoreId: "1b2c3d4e-5f6a-4b8c-9d0e-1f2a3b4c5d6e",
      haloStoreUrl: "https://aerialbiotechnics.com",
    });
    expect(
      programInput({
        ...draft,
        linkSite: " https://Omni.dev/ ",
        recurringMonths: " 12 ",
      }),
    ).toMatchObject({ linkSite: "https://omni.dev", recurringMonths: 12 });
    expect(
      programInput({
        ...draft,
        partnerSenderEmail: " Partners@NorthwindGoods.com ",
        welcomeSubject: "  Welcome, [NAME]  ",
        welcomeMessage: "Hey [NAME]",
      }),
    ).toMatchObject({
      partnerSenderEmail: "partners@northwindgoods.com",
      welcomeSubject: "Welcome, [NAME]",
      welcomeMessage: "Hey [NAME]",
    });
    expect(ruleInput(draft)).toEqual({ rate: "0.1500", levels: null });
    expect(
      ruleInput({ ...draft, ruleMode: "levels", levels: DEFAULT_LEVEL_ROWS }),
    ).toEqual({
      rate: null,
      levels: [
        { from: 0, rate: 0.1 },
        { from: 500, rate: 0.15 },
        { from: 2000, rate: 0.2 },
      ],
    });
  });
});

describe("setRuleTerms", () => {
  it("sends a rate, or levels as decimal strings", () => {
    expect(setRuleTerms(fresh())).toEqual({ rate: "0.1500" });
    expect(
      setRuleTerms({
        ...fresh(),
        ruleMode: "levels",
        levels: DEFAULT_LEVEL_ROWS,
      }),
    ).toEqual({
      levels: [
        { from: "0", rate: "0.1" },
        { from: "500", rate: "0.15" },
        { from: "2000", rate: "0.2" },
      ],
    });
  });
});

describe("ruleChanged", () => {
  it("asks no date for a program's first rule", () => {
    expect(ruleChanged(fresh(), null)).toBe(false);
  });

  it("sees a rate or level change against the rule in force", () => {
    const current = { rate: "0.1500", levels: null };

    expect(ruleChanged(fresh(), current)).toBe(false);
    expect(ruleChanged({ ...fresh(), ratePercent: "20" }, current)).toBe(true);
    expect(
      ruleChanged(
        { ...fresh(), ruleMode: "levels", levels: DEFAULT_LEVEL_ROWS },
        current,
      ),
    ).toBe(true);
    expect(
      ruleChanged(
        { ...fresh(), ruleMode: "levels", levels: DEFAULT_LEVEL_ROWS },
        {
          rate: null,
          levels: [
            { from: 0, rate: 0.1 },
            { from: 500, rate: 0.15 },
            { from: 2000, rate: 0.2 },
          ],
        },
      ),
    ).toBe(false);
  });
});

describe("partner emails", () => {
  it("needs the partner sender to be an email address", () => {
    expect(
      validateProgramDraft({ ...fresh(), partnerSenderEmail: "partners" }),
    ).toBe(
      "Enter the partner sender as an email address, e.g. partners@yourshop.com",
    );
    expect(
      validateProgramDraft({
        ...fresh(),
        partnerSenderEmail: "partners@northwindgoods.com",
      }),
    ).toBeNull();
  });

  it("keeps the welcome subject short", () => {
    expect(
      validateProgramDraft({ ...fresh(), welcomeSubject: "x".repeat(201) }),
    ).toBe("Keep the welcome subject to 200 characters or fewer");
  });

  it("finds blanks Mantle cannot fill", () => {
    const blanks = ["[NAME]", "[CODE]", "[LINK]"];

    expect(
      unknownWelcomeBlanks("Hey [NAME], use [CODE] at [LNK]. [LNK]", blanks),
    ).toEqual(["[LNK]"]);
    expect(unknownWelcomeBlanks("Hey [name]", blanks)).toEqual([]);
  });

  it("reads a saved program's partner emails back, empty when unset", () => {
    const base = {
      name: "Northwind Partners",
      etsyShop: null,
      buyerDiscountPercent: 10,
      holdDays: 30,
      minimumPayout: "25.00",
      terms: null,
      termsVersion: 1,
      termsVersionDate: "2026-12-17",
    };

    expect(programDraftFromRecord(base, null)).toMatchObject({
      partnerSenderEmail: "",
      welcomeSubject: "",
      welcomeMessage: "",
    });
    expect(
      programDraftFromRecord(
        { ...base, partnerSenderEmail: "p@n.co", welcomeSubject: "Hi" },
        null,
      ),
    ).toMatchObject({ partnerSenderEmail: "p@n.co", welcomeSubject: "Hi" });
  });
});

describe("programDraftFromRecord", () => {
  it("reads a saved program and its levels back into the form", () => {
    const draft = programDraftFromRecord(
      {
        name: "Northwind Partners",
        etsyShop: "northwindgoods",
        buyerDiscountPercent: 10,
        holdDays: 30,
        minimumPayout: "25.00",
        terms: "Terms",
        termsVersion: 3,
        termsVersionDate: "2027-01-05",
      },
      {
        rate: null,
        levels: [
          { from: 0, rate: 0.1 },
          { from: 500, rate: 0.15 },
        ],
      },
    );

    expect(draft.ruleMode).toBe("levels");
    expect(draft.levels).toEqual([
      { from: "0", percent: "10" },
      { from: "500", percent: "15" },
    ]);
    expect(draft.terms).toBe("Terms");
    expect(draft.termsVersion).toBe("3");
    expect(draft.termsVersionDate).toBe("2027-01-05");
    expect(draft.linkSite).toBe("");
    expect(draft.recurringMonths).toBe("");
  });

  it("reads the link site and recurring months back", () => {
    const draft = programDraftFromRecord(
      {
        name: "Omni Partners",
        etsyShop: null,
        buyerDiscountPercent: 0,
        holdDays: 30,
        minimumPayout: "25.00",
        terms: null,
        termsVersion: 1,
        termsVersionDate: "2026-12-21",
        linkSite: "https://omni.dev",
        recurringMonths: 12,
      },
      null,
    );

    expect(draft.linkSite).toBe("https://omni.dev");
    expect(draft.recurringMonths).toBe("12");
  });

  it("falls back to the default 15% when the rule is missing", () => {
    const draft = programDraftFromRecord(
      {
        name: "Northwind Partners",
        etsyShop: null,
        buyerDiscountPercent: 10,
        holdDays: 30,
        minimumPayout: "25.00",
        terms: null,
        termsVersion: 1,
        termsVersionDate: "2026-12-17",
      },
      null,
    );

    expect(draft.ruleMode).toBe("flat");
    expect(draft.ratePercent).toBe("15");
    expect(draft.terms).toBe("");
  });
});
