import { describe, expect, it } from "bun:test";

import {
  onboardingBlocker,
  onboardingConfirmText,
  onboardingLabel,
  onboardingState,
  partnerEmail,
} from "./onboarding";

describe("onboardingState", () => {
  it("is signed once the agreement is signed, however it was recorded", () => {
    const state = onboardingState({
      agreementSignedOn: "2026-12-14",
      onboardingDocumentId: "doc-1",
      onboardingSentOn: "2026-12-10",
    });

    expect(state).toEqual({ kind: "signed", on: "2026-12-14" });
    expect(onboardingLabel(state)).toBe("Signed on December 14, 2026");
  });

  it("is sent while a Signet request is out", () => {
    const state = onboardingState({
      agreementSignedOn: null,
      onboardingDocumentId: "doc-1",
      onboardingSentOn: "2026-12-10",
    });

    expect(state).toEqual({ kind: "sent", on: "2026-12-10" });
    expect(onboardingLabel(state)).toBe("Sent on December 10, 2026");
  });

  it("waits for the countersignature once the partner has signed", () => {
    const state = onboardingState({
      agreementSignedOn: null,
      onboardingDocumentId: "doc-1",
      onboardingSentOn: "2026-12-10",
      onboardingPartnerSignedOn: "2026-12-12",
    });

    expect(state).toEqual({ kind: "countersign", on: "2026-12-12" });
    expect(onboardingLabel(state)).toBe("Waiting for your countersignature");
  });

  it("is signed once countersigned, even with the partner's day recorded", () => {
    expect(
      onboardingState({
        agreementSignedOn: "2026-12-14",
        onboardingDocumentId: "doc-1",
        onboardingSentOn: "2026-12-10",
        onboardingPartnerSignedOn: "2026-12-12",
      }),
    ).toEqual({ kind: "signed", on: "2026-12-14" });
  });

  it("is not sent without a request", () => {
    // A send still in flight has no document yet
    const state = onboardingState({ onboardingSentOn: "2026-12-10" });

    expect(state).toEqual({ kind: "not_sent" });
    expect(onboardingLabel(state)).toBe("Not sent");
  });
});

describe("partnerEmail", () => {
  it("takes the contact's first email, else the company's", () => {
    expect(
      partnerEmail({
        person: { emails: ["", " jane@example.com "] },
        company: { email: "team@example.com" },
      }),
    ).toBe("jane@example.com");
    expect(
      partnerEmail({
        person: { emails: null },
        company: { email: "team@example.com" },
      }),
    ).toBe("team@example.com");
    expect(partnerEmail({ person: null, company: null })).toBeNull();
  });
});

describe("onboardingBlocker", () => {
  const ready = {
    removed: false,
    email: "jane@example.com",
    hasAgreement: true,
  };

  it("allows a partner with an email and a program agreement", () => {
    expect(onboardingBlocker(ready)).toBeNull();
  });

  it("says what is missing", () => {
    expect(onboardingBlocker({ ...ready, removed: true })).toContain("Bring");
    expect(onboardingBlocker({ ...ready, email: null })).toContain("email");
    expect(onboardingBlocker({ ...ready, hasAgreement: false })).toContain(
      "agreement",
    );
  });

  it("names the blanks nothing fills", () => {
    expect(
      onboardingBlocker({
        ...ready,
        blanks: ["[STATE OF FORMATION]", "[PRIVACY URL]"],
      }),
    ).toBe(
      "The agreement has blanks with nothing to fill them ([STATE OF FORMATION], [PRIVACY URL]). Fill them in from Settings, the program or this partner to send onboarding.",
    );
  });
});

describe("onboardingConfirmText", () => {
  it("names the partner and their email", () => {
    expect(onboardingConfirmText("Jane Doe", "jane@example.com")).toEqual([
      { product: "signet" },
      " will email Jane Doe at jane@example.com the partner agreement and a W-9 to sign. Once they sign, Signet emails you to countersign the agreement.",
    ]);
  });
});
