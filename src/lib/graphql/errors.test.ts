import { describe, expect, test } from "bun:test";

import { ClientError } from "graphql-request";

import {
  PARTNER_CONTACT_MESSAGE,
  alreadyConvertedInvoiceId,
  contactDeleteErrorMessage,
  graphqlErrorCode,
  moduleErrorMessage,
  partnerErrorMessage,
  planLimitMessage,
  profileSaveErrorMessage,
} from "./errors";

const apiError = (
  message: string,
  code?: string,
  extra: Record<string, unknown> = {},
) =>
  new ClientError(
    {
      status: 200,
      errors: [{ message, extensions: code ? { code, ...extra } : {} }],
    } as never,
    { query: "mutation { x }" },
  );

describe("API error helpers", () => {
  test("a refused create surfaces the plan limit explanation", () => {
    const err = apiError(
      "Your plan includes up to 50 contacts. Upgrade your plan to add more",
      "PLAN_LIMIT_REACHED",
    );
    expect(graphqlErrorCode(err)).toBe("PLAN_LIMIT_REACHED");
    expect(planLimitMessage(err)).toBe(
      "Your plan includes up to 50 contacts. Upgrade your plan to add more",
    );
  });

  test("other failures never surface the API's message", () => {
    expect(
      planLimitMessage(apiError("Unexpected error.", "INTERNAL_SERVER_ERROR")),
    ).toBeNull();
    expect(planLimitMessage(new Error("network down"))).toBeNull();
  });

  test("a refused profile save explains who can edit it", () => {
    expect(
      profileSaveErrorMessage(
        apiError("Only workspace owners and admins can do this", "FORBIDDEN"),
      ),
    ).toBe("Only workspace owners and admins can change the workspace profile");
    expect(profileSaveErrorMessage(new Error("offline"))).toBe(
      "Could not save the workspace profile. Try again.",
    );
  });

  test("a refused conversion points at the quote's existing invoice", () => {
    expect(
      alreadyConvertedInvoiceId(
        apiError(
          "This quote already has an invoice",
          "QUOTE_ALREADY_CONVERTED",
          {
            invoiceId: "inv-1",
          },
        ),
      ),
    ).toBe("inv-1");
    expect(
      alreadyConvertedInvoiceId(apiError("Quote not found", "NOT_FOUND")),
    ).toBeNull();
    expect(alreadyConvertedInvoiceId(new Error("offline"))).toBeNull();
  });
  test("a refused module switch gets plain copy, never the API's text", () => {
    const partnersOn = { label: "Partners", enabled: true };
    const partnersOff = { label: "Partners", enabled: false };
    const message = (code: string, target = partnersOn) =>
      moduleErrorMessage(apiError("internal detail", code), target);

    expect(message("MODULE_DISABLED")).toBe(
      "Partners is turned off for this workspace. An owner or admin can turn it on in Settings.",
    );
    expect(message("MODULE_ALWAYS_ON")).toBe("Partners is always on.");
    expect(message("MODULE_DEPENDENCY")).toBe(
      "Turn on the modules Partners needs first.",
    );
    expect(message("MODULE_DEPENDENCY", partnersOff)).toBe(
      "Turn off the modules that use Partners first.",
    );
    expect(message("PLAN_LIMIT_REACHED")).toBe(
      "Partners is not included in this workspace's plan. Upgrade to turn it on.",
    );
    expect(message("FORBIDDEN")).toBe(
      "Only workspace owners and admins can turn modules on or off.",
    );
    expect(message("INTERNAL_SERVER_ERROR", partnersOff)).toBe(
      "Could not turn Partners off. Try again.",
    );
    expect(moduleErrorMessage(new Error("offline"), partnersOn)).toBe(
      "Could not turn Partners on. Try again.",
    );
    for (const code of ["MODULE_DISABLED", "PLAN_LIMIT_REACHED", "OTHER"]) {
      expect(message(code)).not.toContain("internal detail");
    }
  });
});

describe("Partners errors", () => {
  const fallback = "Could not save the partner. Try again.";

  test("a module switched off says who can turn it on", () => {
    expect(
      partnerErrorMessage(
        apiError("Partners is off for this workspace", "MODULE_DISABLED"),
        fallback,
      ),
    ).toBe(
      "Partners is turned off for this workspace. An owner or admin can turn it on in Settings.",
    );
  });

  test("a plan limit shows the limit's explanation", () => {
    const message =
      "Your plan includes up to 5 partners, not counting removed ones. Upgrade to Pro for unlimited partners";
    expect(
      partnerErrorMessage(apiError(message, "PLAN_LIMIT_REACHED"), fallback),
    ).toBe(message);
  });

  test("owners-and-admins-only writes say so", () => {
    expect(
      partnerErrorMessage(apiError("Forbidden", "FORBIDDEN"), fallback),
    ).toBe("Only workspace owners and admins can change this.");
  });

  test("ledger refusals keep their plain explanation", () => {
    expect(
      partnerErrorMessage(
        apiError("Nothing is owed to this partner", "NOTHING_OWED"),
        fallback,
      ),
    ).toBe("Nothing is owed to this partner");
  });

  test("a typed payment amount that splits a commission names the whole amounts", () => {
    const message = "Pay $60.00 or $100.00 so every commission is paid whole";
    expect(
      partnerErrorMessage(apiError(message, "SPLITS_COMMISSION"), fallback),
    ).toBe(message);
  });

  test("a missing tax form asks for a W-9 only", () => {
    expect(
      partnerErrorMessage(
        apiError(
          "Record their W-9 or W-8BEN before paying",
          "TAX_FORM_MISSING",
        ),
        fallback,
      ),
    ).toBe("Record their W-9 before paying");
  });

  test("a taken or used code explains itself", () => {
    expect(
      partnerErrorMessage(
        apiError(
          "NORA is already another partner's code. Choose another code",
          "CODE_TAKEN",
        ),
        fallback,
      ),
    ).toBe("NORA is already another partner's code. Choose another code");
    expect(
      partnerErrorMessage(
        apiError(
          "NORA was used by 2 orders, so it is kept to credit them. Switch it off instead",
          "CODE_IN_USE",
        ),
        fallback,
      ),
    ).toBe(
      "NORA was used by 2 orders, so it is kept to credit them. Switch it off instead",
    );
  });

  test("a link program without recurring months says what to add", () => {
    const message =
      "A program whose partners share a link needs Recurring months: how many months a referred customer earns commission";

    expect(
      partnerErrorMessage(
        apiError(message, "RECURRING_MONTHS_REQUIRED"),
        fallback,
      ),
    ).toBe(message);
  });

  test("an application that cannot be approved or declined explains why", () => {
    const refusals: [string, string][] = [
      ["A code is 1 to 20 letters and digits, e.g. AUDREY.", "INVALID_CODE"],
      [
        "This application was declined. Ask them to apply again.",
        "APPLICATION_DECLINED",
      ],
      [
        "This application was approved. Remove the partner instead.",
        "APPLICATION_APPROVED",
      ],
      [
        "Your plan has no room for another partner. Upgrade to approve this application.",
        "PLAN_LIMIT",
      ],
      ["The program this application was for no longer exists.", "NO_PROGRAM"],
    ];

    for (const [message, code] of refusals) {
      expect(partnerErrorMessage(apiError(message, code), fallback)).toBe(
        message,
      );
    }
  });

  test("counting a sale with a chargeback explains why it waits", () => {
    const message =
      "This sale has an open chargeback. It can be counted once the dispute closes";
    expect(partnerErrorMessage(apiError(message, "DISPUTED"), fallback)).toBe(
      message,
    );
  });

  test("a payment before the agreement is signed says what to record", () => {
    expect(
      partnerErrorMessage(
        apiError(
          "Record when they signed the partner agreement before paying",
          "AGREEMENT_UNSIGNED",
        ),
        fallback,
      ),
    ).toBe("Record when they signed the partner agreement before paying");
  });

  test("anything else falls back, never showing database text", () => {
    expect(
      partnerErrorMessage(
        apiError(
          'duplicate key value violates unique constraint "referral_code_org_code_idx"',
        ),
        fallback,
      ),
    ).toBe(fallback);
    expect(partnerErrorMessage(new Error("offline"), fallback)).toBe(fallback);
  });
});

describe("contactDeleteErrorMessage", () => {
  test("a contact who is a partner is explained", () => {
    expect(
      contactDeleteErrorMessage(apiError("Unexpected error."), {
        isPartner: true,
        fallback: "Failed to delete contact",
      }),
    ).toBe(PARTNER_CONTACT_MESSAGE);
    expect(PARTNER_CONTACT_MESSAGE).toBe(
      "This contact is a partner. Remove them from Partners first",
    );
  });

  test("a partner foreign key refusal is explained without its text", () => {
    expect(
      contactDeleteErrorMessage(
        apiError(
          'update or delete on table "person" violates foreign key constraint "partner_person_id_person_id_fk" on table "partner"',
        ),
        { fallback: "Failed to delete contact" },
      ),
    ).toBe(PARTNER_CONTACT_MESSAGE);
  });

  test("other failures fall back", () => {
    expect(
      contactDeleteErrorMessage(apiError("Unexpected error."), {
        fallback: "Failed to delete contact",
      }),
    ).toBe("Failed to delete contact");
  });
});
