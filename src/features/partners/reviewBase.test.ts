import { describe, expect, test } from "bun:test";

import { ClientError } from "graphql-request";

import {
  PARTIAL_REFUND_BASE_MESSAGE,
  baseToSend,
  initialBase,
  partialRefundCeilingCents,
  reviewBaseProblem,
  reviewDecisionErrorMessage,
} from "./reviewBase";

import type { HeldSale } from "./reviewBase";

const sale = (patch: Partial<HeldSale> = {}): HeldSale => ({
  baseAmount: "48.00",
  currency: "USD",
  reviewReason: "refunded",
  facts: { charged: 56, refunded: 16, creditedBase: 48 },
  ...patch,
});

const etsyRefund = sale({ facts: {} });

const apiError = (message: string, code: string) =>
  new ClientError(
    { status: 200, errors: [{ message, extensions: { code } }] } as never,
    { query: "mutation { x }" },
  );

describe("partialRefundCeilingCents", () => {
  test("a sale held with a refund on record waits for the base left", () => {
    expect(partialRefundCeilingCents(sale())).toBe(4800);
  });

  test("the credited base wins over a base entered before", () => {
    expect(
      partialRefundCeilingCents(
        sale({
          baseAmount: "30.00",
          facts: { refunded: 16, creditedBase: 48 },
        }),
      ),
    ).toBe(4800);
  });

  test("falls back to the sale's base without a credited one", () => {
    expect(partialRefundCeilingCents(sale({ facts: { refunded: 16 } }))).toBe(
      4800,
    );
  });

  test("an Etsy refund, another reason or no refund is not one", () => {
    expect(partialRefundCeilingCents(etsyRefund)).toBeNull();
    expect(partialRefundCeilingCents(sale({ facts: null }))).toBeNull();
    expect(
      partialRefundCeilingCents(sale({ facts: { refunded: 0 } })),
    ).toBeNull();
    expect(
      partialRefundCeilingCents(sale({ reviewReason: "adjusted" })),
    ).toBeNull();
  });
});

describe("initialBase", () => {
  test("opens with the sale's base in the program's currency", () => {
    expect(initialBase(sale(), "USD")).toBe("48.00");
    expect(initialBase(sale({ currency: "EUR" }), "USD")).toBe("");
    expect(initialBase(sale({ baseAmount: "0.00" }), "USD")).toBe("");
  });
});

describe("reviewBaseProblem", () => {
  test("a partial refund needs a base above 0, up to the base before it", () => {
    expect(reviewBaseProblem(sale(), "", "USD")).toBe(
      "Enter the base left after the refund",
    );
    expect(reviewBaseProblem(sale(), "0", "USD")).toBe("Enter a base above 0");
    expect(reviewBaseProblem(sale(), "48.01", "USD")).toBe(
      "Enter at most $48.00, the base before the refund",
    );
    expect(reviewBaseProblem(sale(), "12.5x", "USD")).toBe(
      "Enter the base in dollars and cents, e.g. 27.00",
    );
    expect(reviewBaseProblem(sale(), "32.00", "USD")).toBeNull();
    expect(reviewBaseProblem(sale(), "48", "USD")).toBeNull();
  });

  test("another currency is not held to the base in the order's own", () => {
    const eur = sale({ currency: "EUR" });
    expect(reviewBaseProblem(eur, "", "USD")).toBe("Enter the base in USD");
    expect(reviewBaseProblem(eur, "60.00", "USD")).toBeNull();
    expect(reviewBaseProblem(eur, "0", "USD")).toBe("Enter a base above 0");
  });

  test("other sales keep an optional base, 0 allowed", () => {
    expect(reviewBaseProblem(etsyRefund, "", "USD")).toBeNull();
    expect(reviewBaseProblem(etsyRefund, "0", "USD")).toBeNull();
    expect(reviewBaseProblem(etsyRefund, "99.00", "USD")).toBeNull();
  });
});

describe("baseToSend", () => {
  test("a partial refund always sends the base, even unchanged", () => {
    expect(baseToSend(sale(), " 48.00 ")).toBe("48.00");
    expect(baseToSend(sale(), "32.00")).toBe("32.00");
  });

  test("other sales send only a changed base", () => {
    expect(baseToSend(etsyRefund, "48.00")).toBeNull();
    expect(baseToSend(etsyRefund, "40.00")).toBe("40.00");
    expect(baseToSend(etsyRefund, "")).toBeNull();
  });
});

describe("reviewDecisionErrorMessage", () => {
  test("INVALID_AMOUNT on a partial refund asks for the base left", () => {
    expect(
      reviewDecisionErrorMessage(
        apiError("Enter the base amount", "INVALID_AMOUNT"),
        sale(),
        "Could not save",
      ),
    ).toBe(PARTIAL_REFUND_BASE_MESSAGE);
  });

  test("other refusals keep the Partners mapping", () => {
    expect(
      reviewDecisionErrorMessage(
        apiError("This order is in EUR", "INVALID_AMOUNT"),
        etsyRefund,
        "Could not save",
      ),
    ).toBe("This order is in EUR");
    expect(
      reviewDecisionErrorMessage(
        apiError("db exploded", "INTERNAL"),
        sale(),
        "Could not save",
      ),
    ).toBe("Could not save");
  });
});
