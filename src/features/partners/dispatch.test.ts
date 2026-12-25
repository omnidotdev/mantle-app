import { describe, expect, it } from "bun:test";

import {
  dispatchBlocker,
  dispatchItems,
  dispatchResultMessage,
  dispatchState,
  firstName,
  isDispatched,
  markLiveCopy,
  welcomeLabel,
} from "./dispatch";

const fresh = { status: "approved" };

describe("dispatchState", () => {
  it("is not sent until both the welcome and the onboarding go out", () => {
    expect(dispatchState(fresh, null)).toEqual({ kind: "not_sent" });
    expect(
      dispatchState({ ...fresh, welcomeSentOn: "2026-12-10" }, null),
    ).toEqual({ kind: "not_sent" });
    expect(isDispatched({ ...fresh, onboardingDocumentId: "doc-1" })).toBe(
      false,
    );
  });

  it("is sent once the welcome went out and the agreement is out or signed", () => {
    expect(
      dispatchState(
        { ...fresh, welcomeSentOn: "2026-12-10", onboardingDocumentId: "d" },
        null,
      ),
    ).toEqual({ kind: "sent", welcomeOn: "2026-12-10" });
    expect(
      isDispatched({
        ...fresh,
        welcomeSentOn: "2026-12-10",
        agreementSignedOn: "2026-12-11",
      }),
    ).toBe(true);
  });

  it("is held while their Etsy code is not live", () => {
    expect(
      dispatchState({ ...fresh, dispatchHeldOn: "2026-12-12" }, "AUDREY"),
    ).toEqual({ kind: "held", code: "AUDREY" });
  });

  it("can be dispatched again once the code was marked live without sending", () => {
    expect(
      dispatchState({ ...fresh, dispatchHeldOn: "2026-12-12" }, null),
    ).toEqual({ kind: "not_sent" });
  });
});

describe("welcomeLabel", () => {
  it("says when the welcome went out, or what it waits for", () => {
    expect(
      welcomeLabel({ ...fresh, welcomeSentOn: "2026-12-10" }, null, "etsy"),
    ).toBe("Welcome sent December 10, 2026");
    expect(
      welcomeLabel(
        { ...fresh, dispatchHeldOn: "2026-12-12" },
        "AUDREY",
        "etsy",
      ),
    ).toBe("Held: waiting for code AUDREY in Etsy");
    expect(welcomeLabel(fresh, null, "etsy")).toBe("Not sent");
  });

  it("names Halo for a Halo program's held code", () => {
    expect(
      welcomeLabel(
        { ...fresh, dispatchHeldOn: "2026-12-12" },
        "AUDREY",
        "halo",
      ),
    ).toBe("Held: waiting for code AUDREY in Halo");
  });

  it("names no place for a code that is not created anywhere", () => {
    expect(
      welcomeLabel({ ...fresh, dispatchHeldOn: "2026-12-12" }, "AUDREY", null),
    ).toBe("Held: waiting for code AUDREY");
  });
});

describe("dispatchBlocker", () => {
  it("needs an active partner with an email", () => {
    expect(dispatchBlocker({ status: "approved", email: "a@b.co" })).toBeNull();
    expect(dispatchBlocker({ status: "paused", email: "a@b.co" })).toBe(
      "Bring this partner back to dispatch them.",
    );
    expect(dispatchBlocker({ status: "approved", email: null })).toBe(
      "Add an email to their contact to dispatch them.",
    );
  });
});

describe("dispatchItems", () => {
  it("lists only what has not gone out yet", () => {
    expect(
      dispatchItems({ partner: fresh, sender: "partners@shop.co" }),
    ).toEqual([
      {
        key: "welcome",
        parts: [
          "A welcome email with their code and link, from partners@shop.co",
        ],
      },
      {
        key: "onboarding",
        parts: [
          "The partner agreement and a W-9 to sign through ",
          { product: "signet" },
          ". You countersign after they sign.",
        ],
      },
    ]);
    expect(
      dispatchItems({
        partner: { ...fresh, onboardingDocumentId: "doc-1" },
        sender: null,
      }),
    ).toEqual([
      {
        key: "welcome",
        parts: ["A welcome email with their code and link"],
      },
    ]);
  });
});

describe("dispatchResultMessage", () => {
  const sent = { status: "sent", code: "AUDREY" };

  it("says what went out", () => {
    expect(
      dispatchResultMessage(
        { ...sent, welcomeSent: true, onboardingSent: true },
        "a@b.co",
        "etsy",
      ),
    ).toBe("Welcome email and agreement sent to a@b.co");
    expect(
      dispatchResultMessage(
        { ...sent, welcomeSent: true, onboardingSent: false },
        "a@b.co",
        "etsy",
      ),
    ).toBe("Welcome email sent to a@b.co");
  });

  const held = {
    status: "held",
    code: "AUDREY",
    welcomeSent: false,
    onboardingSent: false,
  };

  it("says what a held dispatch waits for in Etsy", () => {
    expect(dispatchResultMessage(held, "a@b.co", "etsy")).toBe(
      "Create code AUDREY in Etsy, then mark it live to send",
    );
  });

  it("names Halo for a Halo program's held code", () => {
    expect(dispatchResultMessage(held, "a@b.co", "halo")).toBe(
      "Create code AUDREY in Halo, then mark it live to send",
    );
  });

  it("never asks to create a referral link's code anywhere", () => {
    const message = dispatchResultMessage(held, "a@b.co", null);

    expect(message).toBe("Nothing was sent: code AUDREY is not live yet");
    expect(message).not.toContain("Etsy");
    expect(message).not.toContain("Create");
  });

  it("says what went out for a referral link program", () => {
    expect(
      dispatchResultMessage(
        { ...sent, welcomeSent: true, onboardingSent: true },
        "a@b.co",
        null,
      ),
    ).toBe("Welcome email and agreement sent to a@b.co");
  });
});

describe("firstName", () => {
  it("takes the first word", () => {
    expect(firstName("Audrey Hale")).toBe("Audrey");
    expect(firstName("Cher")).toBe("Cher");
  });
});

describe("markLiveCopy", () => {
  it("only marks live when no dispatch waits on the code", () => {
    expect(markLiveCopy("AUDREY", null)).toMatchObject({
      title: "Mark AUDREY live in Etsy?",
      confirmLabel: "Mark live",
      markOnlyLabel: null,
    });
  });

  it("names Halo for a Halo discount code", () => {
    const copy = markLiveCopy("AUDREY", null, "halo");

    expect(copy.title).toBe("Mark AUDREY live in Halo?");
    expect(copy.description).toContain(
      "Only confirm once the discount code AUDREY exists in Halo",
    );
  });

  it("offers sending a held dispatch, naming who it goes to", () => {
    const copy = markLiveCopy("AUDREY", {
      name: "Audrey Hale",
      email: "audrey@example.com",
    });

    expect(copy.confirmLabel).toBe(
      "Mark live and send to Audrey (audrey@example.com)",
    );
    expect(copy.markOnlyLabel).toBe("Mark live");
    expect(copy.description).toContain(
      "Audrey Hale's welcome email and partner agreement are waiting on this code",
    );
    expect(copy.description).toContain("audrey@example.com");
    expect(copy.description).toContain("Mark live sends nothing");
  });
});
