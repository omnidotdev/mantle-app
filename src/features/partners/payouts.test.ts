import { describe, expect, it } from "bun:test";

import {
  approvedCsv,
  approvedExportRows,
  balanceAdjustments,
  dueSummary,
  oldestFirst,
  owedLabel,
  owedRows,
  paidCommissionCount,
  payoutAmountProblem,
  payoutDialogCopy,
  paysAllOwed,
  statementUnsent,
  unmatchedFunds,
} from "./payouts";

const commission = (
  patch: Partial<{
    rowId: string;
    partnerId: string;
    amount: string;
    rate: string;
    holdUntil: string;
    conversion: {
      externalOrderId: string;
      occurredOn: string;
      baseAmount: string;
    } | null;
  }> = {},
) => ({
  rowId: "c1",
  partnerId: "p1",
  amount: "9.45",
  rate: "0.1500",
  holdUntil: "2026-12-12",
  conversion: {
    externalOrderId: "3542318806",
    occurredOn: "2026-11-12",
    baseAmount: "63.00",
  },
  ...patch,
});

describe("dueSummary", () => {
  it("counts and adds up pending commissions whose hold has ended", () => {
    expect(
      dueSummary(
        [
          commission({ amount: "9.45", holdUntil: "2026-12-10" }),
          commission({ amount: "6.10", holdUntil: "2026-12-16" }),
          commission({ amount: "4.00", holdUntil: "2026-12-17" }),
        ],
        "2026-12-16",
      ),
    ).toEqual({ count: 2, amount: "15.55" });
  });

  it("is zero when nothing is due", () => {
    expect(dueSummary([], "2026-12-16")).toEqual({ count: 0, amount: "0.00" });
  });
});

describe("oldestFirst", () => {
  it("sorts by sale date, then order id", () => {
    const sorted = oldestFirst([
      commission({
        rowId: "b",
        conversion: {
          externalOrderId: "2",
          occurredOn: "2026-10-01",
          baseAmount: "1",
        },
      }),
      commission({
        rowId: "c",
        conversion: {
          externalOrderId: "1",
          occurredOn: "2026-10-02",
          baseAmount: "1",
        },
      }),
      commission({
        rowId: "a",
        conversion: {
          externalOrderId: "1",
          occurredOn: "2026-10-01",
          baseAmount: "1",
        },
      }),
    ]);

    expect(sorted.map((c) => c.rowId)).toEqual(["a", "b", "c"]);
  });
});

describe("unmatchedFunds", () => {
  it("is what was paid but not matched to a paid commission", () => {
    expect(unmatchedFunds(["32.40", "10.00"], ["32.40"])).toBe("10.00");
  });

  it("is never negative", () => {
    expect(unmatchedFunds([], ["5.00"])).toBe("0.00");
  });
});

describe("paidCommissionCount", () => {
  it("marks whole commissions paid, oldest first, while they fit", () => {
    expect(
      paidCommissionCount({
        approved: ["10.80", "8.10", "12.15"],
        amount: "20.00",
        unmatched: "0.00",
      }),
    ).toBe(2);
  });

  it("counts earlier unmatched payments toward the fit", () => {
    expect(
      paidCommissionCount({
        approved: ["10.80", "8.10", "12.15"],
        amount: "25.00",
        unmatched: "6.05",
      }),
    ).toBe(3);
  });

  it("stops at the first commission that does not fit", () => {
    expect(
      paidCommissionCount({
        approved: ["30.00", "1.00"],
        amount: "20.00",
        unmatched: "0.00",
      }),
    ).toBe(0);
  });
});

describe("payoutAmountProblem", () => {
  it("allows an empty amount (pay everything owed)", () => {
    expect(payoutAmountProblem("", "31.05", "USD")).toBeNull();
  });

  it("wants dollars and cents above 0", () => {
    expect(payoutAmountProblem("0", "31.05", "USD")).toBe(
      "Enter the amount in dollars and cents, above 0",
    );
    expect(payoutAmountProblem("1.234", "31.05", "USD")).toBe(
      "Enter the amount in dollars and cents, above 0",
    );
  });

  it("refuses more than is owed", () => {
    expect(payoutAmountProblem("40", "31.05", "USD")).toBe(
      "This is more than the $31.05 owed",
    );
    expect(payoutAmountProblem("31.05", "31.05", "USD")).toBeNull();
  });
});

describe("payoutDialogCopy", () => {
  it("names the amount, the partner, and how many commissions it pays", () => {
    expect(
      payoutDialogCopy({
        partnerName: "Jane Doe",
        amount: "27.40",
        currency: "USD",
        commissionCount: 6,
      }),
    ).toEqual({
      title: "Record a $27.40 payment to Jane Doe?",
      description:
        "This marks 6 commissions paid. Pay them outside Mantle first.",
    });
  });

  it("leaves out the count when no commission is marked paid", () => {
    expect(
      payoutDialogCopy({
        partnerName: "Jane Doe",
        amount: "5.00",
        currency: "USD",
        commissionCount: 0,
      }).description,
    ).toBe("Pay them outside Mantle first.");
  });
});

describe("payoutAmountProblem whole commissions", () => {
  const ledger = { approved: ["60.00", "40.00"], unmatched: "0.00" };

  it("accepts an amount that pays whole commissions", () => {
    expect(payoutAmountProblem("60", "100.00", "USD", ledger)).toBeNull();
    expect(payoutAmountProblem("100", "100.00", "USD", ledger)).toBeNull();
  });

  it("refuses an amount that splits a commission, naming the nearest whole ones", () => {
    expect(payoutAmountProblem("70", "100.00", "USD", ledger)).toBe(
      "Pay $60.00 or $100.00 so every commission is paid whole",
    );
    expect(payoutAmountProblem("5", "100.00", "USD", ledger)).toBe(
      "Pay $60.00 so every commission is paid whole",
    );
  });

  it("counts unmatched earlier payments first, as the API does", () => {
    const withCredit = { approved: ["18.90", "10.80"], unmatched: "18.00" };

    expect(payoutAmountProblem("0.90", "11.70", "USD", withCredit)).toBeNull();
    expect(payoutAmountProblem("11.70", "11.70", "USD", withCredit)).toBeNull();
    expect(payoutAmountProblem("5", "11.70", "USD", withCredit)).toBe(
      "Pay $0.90 or $11.70 so every commission is paid whole",
    );
  });
});

describe("owedRows", () => {
  it("lists partners owed something, those ready to pay first", () => {
    const rows = owedRows(
      [
        {
          partnerId: "p1",
          partnerName: "Ada",
          owed: "12.00",
          payNow: false,
          finalPayment: false,
        },
        {
          partnerId: "p2",
          partnerName: "Bo",
          owed: "31.05",
          payNow: true,
          finalPayment: false,
        },
        {
          partnerId: "p3",
          partnerName: "Cy",
          owed: "0.00",
          payNow: false,
          finalPayment: false,
        },
        {
          partnerId: "p4",
          partnerName: "Di",
          owed: "-4.00",
          payNow: false,
          finalPayment: false,
        },
      ],
      [
        {
          rowId: "p1",
          taxFormStatus: "missing",
          payoutMethod: null,
          agreementSignedOn: null,
        },
        {
          rowId: "p2",
          taxFormStatus: "received",
          payoutMethod: "PayPal",
          agreementSignedOn: "2026-08-03",
        },
      ],
    );

    expect(rows.map((r) => r.partnerId)).toEqual(["p2", "p1"]);
    expect(rows[0]).toMatchObject({
      name: "Bo",
      owed: "31.05",
      payNow: true,
      taxFormStatus: "received",
      payoutMethod: "PayPal",
      agreementSigned: true,
    });
    expect(rows[1]?.taxFormStatus).toBe("missing");
    expect(rows[1]?.agreementSigned).toBe(false);
  });

  it("lists a removed partner's final payment below the minimum to pay now", () => {
    const rows = owedRows(
      [
        {
          partnerId: "p1",
          partnerName: "Ada",
          owed: "40.00",
          payNow: true,
          finalPayment: false,
        },
        {
          partnerId: "p2",
          partnerName: "Iris",
          owed: "6.30",
          payNow: true,
          finalPayment: true,
        },
      ],
      [],
    );

    expect(rows.map((r) => [r.name, r.payNow, r.finalPayment])).toEqual([
      ["Ada", true, false],
      ["Iris", true, true],
    ]);
  });
});

describe("owedLabel", () => {
  it("calls an ended partner's last balance their final payment", () => {
    expect(owedLabel({ owed: "6.30", payNow: true, finalPayment: true })).toBe(
      "Final payment",
    );
  });

  it("says pay now at the minimum, and nothing below it", () => {
    expect(
      owedLabel({ owed: "30.00", payNow: true, finalPayment: false }),
    ).toBe("Pay now");
    expect(
      owedLabel({ owed: "12.00", payNow: false, finalPayment: false }),
    ).toBeNull();
    expect(owedLabel({ owed: "0.00", payNow: false, finalPayment: true })).toBe(
      null,
    );
  });
});

describe("paysAllOwed", () => {
  it("pays everything owed at the minimum, or below it for a final payment", () => {
    expect(
      paysAllOwed({
        owed: "30.00",
        minimumPayout: "25.00",
        finalPayment: false,
      }),
    ).toBe(true);
    expect(
      paysAllOwed({
        owed: "6.30",
        minimumPayout: "25.00",
        finalPayment: false,
      }),
    ).toBe(false);
    expect(
      paysAllOwed({ owed: "6.30", minimumPayout: "25.00", finalPayment: true }),
    ).toBe(true);
  });
});

describe("statementUnsent", () => {
  const payout = {
    origin: "mantle",
    voidedAt: null,
    statementSentAt: null,
  };

  it("flags a payment recorded in Mantle whose statement never went out", () => {
    expect(statementUnsent(payout)).toBe(true);
  });

  it("leaves out sent, voided, and earlier payments", () => {
    expect(
      statementUnsent({ ...payout, statementSentAt: "2026-12-01T10:00:00Z" }),
    ).toBe(false);
    expect(
      statementUnsent({ ...payout, voidedAt: "2026-12-02T10:00:00Z" }),
    ).toBe(false);
    expect(statementUnsent({ ...payout, origin: "phase0" })).toBe(false);
  });
});

describe("balanceAdjustments", () => {
  const statement = (
    patch: Partial<{ owed: string; clawedBack: string; writtenOff: string }>,
  ) => ({ owed: "0.00", clawedBack: "0.00", writtenOff: "0.00", ...patch });

  it("has nothing to say without clawbacks or write-offs", () => {
    expect(balanceAdjustments(statement({ owed: "12.00" }), "USD")).toEqual([]);
  });

  it("shows a clawback netted against the next payment", () => {
    expect(
      balanceAdjustments(
        statement({ owed: "-4.50", clawedBack: "13.50" }),
        "USD",
      ),
    ).toEqual([
      "$13.50 clawed back: paid sales refunded later, taken out of earned",
      "$4.50 comes off their next payment",
    ]);
  });

  it("shows a clawback already covered by new earnings", () => {
    expect(
      balanceAdjustments(
        statement({ owed: "20.00", clawedBack: "6.00" }),
        "USD",
      ),
    ).toEqual([
      "$6.00 clawed back: paid sales refunded later, taken out of earned",
    ]);
  });

  it("shows a removed partner's write-off", () => {
    expect(
      balanceAdjustments(
        statement({ clawedBack: "9.00", writtenOff: "9.00" }),
        "USD",
      ),
    ).toEqual([
      "$9.00 clawed back: paid sales refunded later, taken out of earned",
      "$9.00 written off when they left, never asked back",
    ]);
  });
});

describe("approved export", () => {
  const rows = approvedExportRows(
    [
      commission({ partnerId: "p2", rowId: "x" }),
      commission({
        partnerId: "p1",
        amount: "18.00",
        rate: "0.1500",
        conversion: {
          externalOrderId: "3518240117",
          occurredOn: "2026-08-14",
          baseAmount: "120.00",
        },
      }),
    ],
    new Map([
      ["p1", "Ada Lane"],
      ["p2", "=HYPERLINK(1)"],
    ]),
  );

  it("has one row per commission, with the order it came from", () => {
    expect(rows.find((r) => r.partner === "Ada Lane")).toEqual({
      partner: "Ada Lane",
      order: "3518240117",
      date: "2026-08-14",
      base: "120.00",
      rate: "15%",
      commission: "18.00",
    });
    expect(rows).toHaveLength(2);
  });

  it("writes a CSV with plain headers and no formulas", () => {
    const csv = approvedCsv(rows);
    const [header, ...lines] = csv.split("\r\n");

    expect(header).toBe("Partner,Order,Date,Base,Rate,Commission");
    expect(lines).toContain("Ada Lane,3518240117,2026-08-14,120.00,15%,18.00");
    expect(lines.some((line) => line.startsWith(`"'=HYPERLINK(1)"`))).toBe(
      true,
    );
  });
});
