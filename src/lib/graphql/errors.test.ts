import { describe, expect, test } from "bun:test";

import { ClientError } from "graphql-request";

import {
  alreadyConvertedInvoiceId,
  graphqlErrorCode,
  moduleErrorMessage,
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
