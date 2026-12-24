import { describe, expect, it } from "bun:test";

import {
  REVERSAL_REASON_LABELS,
  REVIEW_REASON_LABELS,
  agreementFields,
  agreementFileName,
  customRateChanged,
  dateInput,
  emptyPartnerDraft,
  parseBuyerIds,
  partnerBlocks,
  partnerDisplayName,
  partnerDraftFromRecord,
  partnerFields,
  pauseReasonMissing,
  percentToRate,
  rateToPercent,
  removalEndDate,
  statusFields,
  usedCodeIds,
  validatePartnerDraft,
} from "./partner";

describe("partnerDisplayName", () => {
  it("includes the contact's middle name", () => {
    expect(
      partnerDisplayName({
        person: {
          firstName: "Audrey",
          middleName: "Lorea",
          lastName: "Thweatt",
        },
      }),
    ).toBe("Audrey Lorea Thweatt");
  });

  it("prefers the person, then the company", () => {
    expect(
      partnerDisplayName({
        person: { firstName: "Jane", lastName: "Doe" },
        company: { name: "Doe Studio" },
      }),
    ).toBe("Jane Doe");
    expect(partnerDisplayName({ person: null, company: { name: "Doe" } })).toBe(
      "Doe",
    );
    expect(partnerDisplayName({ person: null, company: null })).toBe(
      "Unnamed partner",
    );
  });
});

describe("removalEndDate", () => {
  it("ends today, their last day of sales", () => {
    expect(removalEndDate("2026-12-01", "2026-12-16")).toBe("2026-12-16");
  });

  it("never ends before they started", () => {
    expect(removalEndDate("2026-12-16", "2026-12-16")).toBe("2026-12-16");
    expect(removalEndDate("2026-12-31", "2026-12-16")).toBe("2026-12-31");
  });
});

describe("parseBuyerIds", () => {
  it("splits on commas and spaces and drops repeats", () => {
    expect(parseBuyerIds(" 123, 456 456\n789 ")).toEqual(["123", "456", "789"]);
    expect(parseBuyerIds("")).toEqual([]);
  });
});

describe("rates", () => {
  it("turns a typed percent into a rate fraction", () => {
    expect(percentToRate("15")).toBe("0.1500");
    expect(percentToRate("12.5")).toBe("0.1250");
    expect(percentToRate("")).toBeNull();
    expect(percentToRate("abc")).toBeNull();
  });

  it("turns a rate fraction into a percent to edit", () => {
    expect(rateToPercent("0.1500")).toBe("15");
    expect(rateToPercent("0.1250")).toBe("12.5");
    expect(rateToPercent(null)).toBe("");
  });
});

describe("dateInput", () => {
  it("sends a calendar date as UTC midnight, which the API stores as that day", () => {
    expect(dateInput("2026-12-07").toISOString()).toBe(
      "2026-12-07T00:00:00.000Z",
    );
  });
});

describe("validatePartnerDraft", () => {
  const draft = {
    ...emptyPartnerDraft("2026-12-16"),
    personId: "p1",
    code: "jane",
  };

  it("accepts a contact, a code and a start date", () => {
    expect(validatePartnerDraft(draft, { mode: "create" })).toBeNull();
  });

  it("needs a contact who is not a partner yet", () => {
    expect(
      validatePartnerDraft({ ...draft, personId: "" }, { mode: "create" }),
    ).toBe("Choose a contact");
    expect(
      validatePartnerDraft(draft, {
        mode: "create",
        partnerPersonIds: new Set(["p1"]),
      }),
    ).toBe("This contact is already a partner");
  });

  it("needs a first name for a new contact", () => {
    expect(
      validatePartnerDraft(
        { ...draft, contactMode: "new", personId: "", firstName: " " },
        { mode: "create" },
      ),
    ).toBe("Enter the contact's first name");
  });

  it("needs a valid code nobody uses yet", () => {
    expect(
      validatePartnerDraft({ ...draft, code: "ja ne" }, { mode: "create" }),
    ).toBe("Use only letters and digits, no spaces or symbols");
    expect(
      validatePartnerDraft(draft, {
        mode: "create",
        takenCodes: new Set(["JANE"]),
      }),
    ).toBe("The code JANE is already in use");
  });

  it("checks the dates and a custom rate", () => {
    expect(
      validatePartnerDraft({ ...draft, startedOn: "" }, { mode: "edit" }),
    ).toBe("Choose a start date");
    expect(
      validatePartnerDraft(
        { ...draft, endedOn: "2026-12-15" },
        { mode: "edit" },
      ),
    ).toBe("The last day sales count cannot be before the start date");
    // The last day of sales may be their first: sales that day still earn
    expect(
      validatePartnerDraft(
        { ...draft, endedOn: draft.startedOn },
        { mode: "edit" },
      ),
    ).toBeNull();
    expect(
      validatePartnerDraft(
        { ...draft, customRatePercent: "150" },
        { mode: "edit" },
      ),
    ).toBe("Enter a custom rate above 0% and at most 100%");
  });

  it("needs a reason to pause a partner", () => {
    expect(
      validatePartnerDraft(
        { ...draft, status: "paused", pauseReason: "  " },
        { mode: "edit" },
      ),
    ).toBe("Say why you are pausing this partner. You tell them the reason");
    expect(
      validatePartnerDraft(
        { ...draft, status: "paused", pauseReason: "Post without #ad" },
        { mode: "edit" },
      ),
    ).toBeNull();
  });

  it("needs today or later for a change to a custom deal", () => {
    const changed = { ...draft, customRatePercent: "20" };

    expect(
      validatePartnerDraft(
        { ...changed, customRateEffectiveOn: "2026-12-01" },
        { mode: "edit", currentCustomRate: "0.1500", today: "2026-12-17" },
      ),
    ).toBe("The new rate can take effect today or later");
    expect(
      validatePartnerDraft(
        { ...changed, customRateEffectiveOn: "2026-12-17" },
        { mode: "edit", currentCustomRate: "0.1500", today: "2026-12-17" },
      ),
    ).toBeNull();
    // An unchanged deal asks for no date
    expect(
      validatePartnerDraft(
        { ...changed, customRateEffectiveOn: "" },
        { mode: "edit", currentCustomRate: "0.2000", today: "2026-12-17" },
      ),
    ).toBeNull();
  });

  it("does not ask for a contact or code when editing", () => {
    expect(
      validatePartnerDraft(
        { ...draft, personId: "", code: "" },
        { mode: "edit" },
      ),
    ).toBeNull();
  });
});

describe("customRateChanged", () => {
  it("sees a deal added, changed, or removed", () => {
    expect(customRateChanged("20", null)).toBe(true);
    expect(customRateChanged("20", "0.1500")).toBe(true);
    expect(customRateChanged("", "0.1500")).toBe(true);
  });

  it("ignores a deal left as it is", () => {
    expect(customRateChanged("15", "0.1500")).toBe(false);
    expect(customRateChanged("", null)).toBe(false);
  });
});

describe("statusFields", () => {
  it("sends a pause with its reason, and clears it otherwise", () => {
    expect(
      statusFields({ status: "paused", pauseReason: " Coupon site post " }),
    ).toEqual({ status: "paused", pauseReason: "Coupon site post" });
    expect(statusFields({ status: "approved", pauseReason: "Old" })).toEqual({
      status: "approved",
      pauseReason: null,
    });
  });
});

describe("pauseReasonMissing", () => {
  it("only matters while paused", () => {
    expect(pauseReasonMissing({ status: "paused", pauseReason: "" })).toBe(
      true,
    );
    expect(pauseReasonMissing({ status: "approved", pauseReason: "" })).toBe(
      false,
    );
  });
});

describe("partnerFields", () => {
  it("turns the draft into what the API stores", () => {
    expect(
      partnerFields({
        ...emptyPartnerDraft("2026-12-07"),
        payoutMethod: " PayPal ",
        ownBuyerIds: "123, 456",
        notes: "",
      }),
    ).toEqual({
      startedOn: new Date("2026-12-07T00:00:00.000Z"),
      payoutMethod: "PayPal",
      taxFormStatus: "missing",
      ownBuyerIds: ["123", "456"],
      notes: null,
    });
  });
});

describe("partnerDraftFromRecord", () => {
  it("reads a saved partner and their custom deal into the form", () => {
    const draft = partnerDraftFromRecord(
      {
        status: "paused",
        startedOn: "2026-12-07",
        endedOn: null,
        payoutMethod: "PayPal",
        taxFormStatus: "received",
        ownBuyerIds: ["123", null, "456"],
        notes: null,
        pauseReason: "Posts without #ad",
      },
      "0.2000",
      "2026-12-17",
    );

    expect(draft).toMatchObject({
      status: "paused",
      pauseReason: "Posts without #ad",
      // A change to their deal takes effect after the agreement's notice
      customRateEffectiveOn: "2027-01-16",
      startedOn: "2026-12-07",
      endedOn: "",
      payoutMethod: "PayPal",
      taxFormStatus: "received",
      customRatePercent: "20",
      ownBuyerIds: "123, 456",
      notes: "",
    });
  });
});

describe("agreementFileName", () => {
  it("is a lowercase slug of the partner's name", () => {
    expect(agreementFileName("Jane O'Doe")).toBe(
      "partner-agreement-jane-o-doe.md",
    );
    expect(agreementFileName("")).toBe("partner-agreement-partner.md");
  });
});

describe("agreement", () => {
  it("reads the signed date into the form and back", () => {
    const draft = partnerDraftFromRecord(
      {
        status: "approved",
        startedOn: "2026-08-01",
        endedOn: null,
        payoutMethod: null,
        taxFormStatus: "received",
        ownBuyerIds: [],
        notes: null,
        agreementSignedOn: "2026-08-03",
      },
      null,
    );

    expect(draft.agreementSignedOn).toBe("2026-08-03");
    expect(agreementFields(draft, true)).toEqual({
      agreementSignedOn: new Date("2026-08-03T00:00:00.000Z"),
    });
  });

  it("clears the date when emptied, and only owners and admins send it", () => {
    const draft = { ...emptyPartnerDraft("2026-08-01"), agreementSignedOn: "" };

    expect(agreementFields(draft, true)).toEqual({ agreementSignedOn: null });
    expect(
      agreementFields({ ...draft, agreementSignedOn: "2026-08-03" }, false),
    ).toEqual({});
  });

  it("refuses a malformed signed date", () => {
    expect(
      validatePartnerDraft(
        { ...emptyPartnerDraft("2026-08-01"), agreementSignedOn: "08/03" },
        { mode: "edit" },
      ),
    ).toBe("Choose the date the agreement was signed");
  });
});

describe("partnerBlocks", () => {
  it("lists what keeps a partner from emails and payments", () => {
    expect(
      partnerBlocks({ agreementSignedOn: null, taxFormStatus: "missing" }),
    ).toEqual(["agreement", "tax_form"]);
    expect(
      partnerBlocks({
        agreementSignedOn: "2026-08-03",
        taxFormStatus: "received",
      }),
    ).toEqual([]);
  });
});

describe("usedCodeIds", () => {
  it("marks codes orders used, by id or by the code they carried", () => {
    const used = usedCodeIds(
      [
        { rowId: "c1", code: "NORA" },
        { rowId: "c2", code: "NORA10" },
        { rowId: "c3", code: "SPARE" },
      ],
      [
        { referralCodeId: "c1", code: "NORA" },
        { referralCodeId: null, code: "nora10" },
      ],
    );

    expect([...used].sort()).toEqual(["c1", "c2"]);
  });
});

describe("review reasons", () => {
  it("labels orders held while a partner is paused", () => {
    expect(REVIEW_REASON_LABELS.partner_paused).toBe("Partner paused");
  });

  it("labels sales held for a chargeback or for unknown code coverage", () => {
    expect(REVIEW_REASON_LABELS.disputed).toBe("Chargeback open");
    expect(REVIEW_REASON_LABELS.coverage_unknown).toBe(
      "Items the code covers unknown",
    );
    expect(REVERSAL_REASON_LABELS.chargeback).toBe("chargeback");
  });
});
