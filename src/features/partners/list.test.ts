import { describe, expect, it } from "bun:test";

import { partnerListRows } from "./list";

const partner = (
  rowId: string,
  firstName: string,
  status = "approved",
  codes: { code: string; active: boolean }[] = [],
) => ({
  rowId,
  programId: "p1",
  status,
  person: { firstName, lastName: "" },
  company: null,
  referralCodes: {
    nodes: codes.map((c, i) => ({ rowId: `${rowId}-${i}`, ...c })),
  },
});

const statement = (partnerId: string, owed: string, payNow = false) => ({
  partnerId,
  lifetimeSales: "120.00",
  currentRate: "0.1500",
  owed,
  payNow,
  finalPayment: false,
  pendingCount: 1,
  pendingAmount: "9.45",
  reviewCount: 0,
  conversionCount: 3,
});

describe("partnerListRows", () => {
  it("joins each partner with their statement and active codes", () => {
    const rows = partnerListRows(
      [
        partner("a", "Nora", "approved", [
          { code: "NORA", active: true },
          { code: "OLD", active: false },
        ]),
      ],
      [statement("a", "31.05", true)],
      "p1",
    );

    expect(rows).toEqual([
      {
        id: "a",
        name: "Nora",
        status: "approved",
        codes: ["NORA"],
        lifetimeSales: 120,
        currentRate: 0.15,
        conversionCount: 3,
        pendingCount: 1,
        pendingAmount: 9.45,
        owed: 31.05,
        payNow: true,
        finalPayment: false,
        reviewCount: 0,
        agreementVersion: null,
        agreementOutdated: false,
      },
    ]);
  });

  it("shows the agreement version each partner was sent, flagging older ones", () => {
    const rows = partnerListRows(
      [
        { ...partner("a", "Ava"), agreementTermsVersion: 1 },
        { ...partner("b", "Ben"), agreementTermsVersion: 2 },
        partner("c", "Cy"),
      ],
      [],
      "p1",
      2,
    );

    expect(
      rows.map((row) => [
        row.name,
        row.agreementVersion,
        row.agreementOutdated,
      ]),
    ).toEqual([
      ["Ava", 1, true],
      ["Ben", 2, false],
      ["Cy", null, false],
    ]);
  });

  it("lists removed partners last and leaves out other programs", () => {
    const rows = partnerListRows(
      [
        partner("a", "Ava", "removed"),
        partner("b", "Ben"),
        { ...partner("c", "Cy"), programId: "p2" },
      ],
      [],
      "p1",
    );

    expect(rows.map((r) => r.name)).toEqual(["Ben", "Ava"]);
    expect(rows[0]?.owed).toBe(0);
  });
});
