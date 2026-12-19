import { describe, expect, it } from "bun:test";

import {
  paidFieldsPatch,
  paymentAmountProblem,
  paymentExcess,
} from "./recordPayment";

describe("paymentAmountProblem", () => {
  it("should accept a positive amount", () => {
    expect(paymentAmountProblem("120.50")).toBeNull();
  });

  it("should ask for an amount when empty", () => {
    expect(paymentAmountProblem("  ")).toBe("Enter the amount received");
  });

  it("should reject zero, negatives and sub-cent amounts", () => {
    expect(paymentAmountProblem("0")).toBe("Enter an amount above zero");
    expect(paymentAmountProblem("-5")).toBe("Enter an amount above zero");
    expect(paymentAmountProblem("0.004")).toBe("Enter an amount above zero");
  });

  it("should reject text that is not a number", () => {
    expect(paymentAmountProblem("abc")).toBe("Enter a number");
  });
});

describe("paymentExcess", () => {
  it("should be zero at or under the balance", () => {
    expect(paymentExcess("100", 100)).toBe(0);
    expect(paymentExcess("40", 100)).toBe(0);
  });

  it("should return what goes past the balance, in whole cents", () => {
    expect(paymentExcess("100.30", 100.1)).toBe(0.2);
  });
});

describe("paidFieldsPatch", () => {
  const base = {
    total: "100.00",
    status: "sent" as const,
    paidAt: null,
    dueDate: "2026-12-31",
    appliedCredit: 0,
    today: "2026-12-19",
  };

  it("should mark the invoice paid on the latest payment date once covered", () => {
    expect(
      paidFieldsPatch({
        ...base,
        payments: [
          { amount: "60", paidAt: "2026-12-01" },
          { amount: "40", paidAt: "2026-12-18" },
        ],
      }),
    ).toEqual({ status: "paid", paidAt: "2026-12-18T00:00:00.000Z" });
  });

  it("should count applied workspace credit toward the total", () => {
    expect(
      paidFieldsPatch({
        ...base,
        payments: [{ amount: "70", paidAt: "2026-12-18" }],
        appliedCredit: 30,
      }),
    ).toEqual({ status: "paid", paidAt: "2026-12-18T00:00:00.000Z" });
  });

  it("should write nothing when a partial payment leaves the status alone", () => {
    expect(
      paidFieldsPatch({
        ...base,
        payments: [{ amount: "40", paidAt: "2026-12-18" }],
      }),
    ).toBeNull();
  });

  it("should reopen a paid invoice when a removed payment leaves a balance", () => {
    expect(
      paidFieldsPatch({
        ...base,
        status: "paid",
        paidAt: "2026-12-18T00:00:00.000Z",
        payments: [{ amount: "40", paidAt: "2026-12-01" }],
      }),
    ).toEqual({ status: "sent", paidAt: null });
  });

  it("should reopen a paid invoice as overdue once its due date has passed", () => {
    expect(
      paidFieldsPatch({
        ...base,
        status: "paid",
        paidAt: "2026-12-18T00:00:00.000Z",
        dueDate: "2026-11-30",
        payments: [{ amount: "40", paidAt: "2026-12-01" }],
      }),
    ).toEqual({ status: "overdue", paidAt: null });
  });
});
