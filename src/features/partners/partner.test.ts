import { describe, expect, it } from "bun:test";

import {
  agreementFileName,
  dateInput,
  emptyPartnerDraft,
  parseBuyerIds,
  partnerDisplayName,
  partnerDraftFromRecord,
  partnerFields,
  percentToRate,
  rateToPercent,
  removalEndDate,
  validatePartnerDraft,
} from "./partner";

describe("partnerDisplayName", () => {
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
  it("ends today, so sales from today on stop counting", () => {
    expect(removalEndDate("2026-12-01", "2026-12-16")).toBe("2026-12-16");
  });

  it("ends the day after the start when they started today or later", () => {
    expect(removalEndDate("2026-12-16", "2026-12-16")).toBe("2026-12-17");
    expect(removalEndDate("2026-12-31", "2026-12-16")).toBe("2027-01-01");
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
        { ...draft, endedOn: "2026-12-16" },
        { mode: "edit" },
      ),
    ).toBe("The end date must be after the start date");
    expect(
      validatePartnerDraft(
        { ...draft, customRatePercent: "150" },
        { mode: "edit" },
      ),
    ).toBe("Enter a custom rate above 0% and at most 100%");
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
      },
      "0.2000",
    );

    expect(draft).toMatchObject({
      status: "paused",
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
