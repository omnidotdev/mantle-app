import { describe, expect, it } from "bun:test";

import {
  MAX_IMPORT_BYTES,
  filesProblem,
  importButtonLabel,
  importCount,
  importTotals,
  previewNotes,
} from "./importPreview";

const result = {
  newConversions: 3,
  updatedConversions: 1,
  unchangedConversions: 5,
  beforeStart: 2,
  otherProgramOrders: 1,
  refundedConversions: 1,
  reducedConversions: 3,
  usedAfterEnd: [
    {
      code: "FELIX",
      partnerName: "Felix Marsh",
      orders: 2,
      latestOn: "2026-12-04",
    },
  ],
  verifiedAgainstSync: 0,
  unmatchedCodes: [
    { code: "SUMMER10", orders: 4 },
    { code: "WELCOME", orders: 1 },
  ],
  perPartner: [
    {
      partnerId: "p1",
      partnerName: "Jane Doe",
      newCount: 2,
      newBase: "90.00",
      newCommission: "13.50",
    },
    {
      partnerId: "p2",
      partnerName: "Sam Lee",
      newCount: 1,
      newBase: "40.10",
      newCommission: "6.02",
    },
  ],
};

describe("importCount", () => {
  it("counts new and changed orders", () => {
    expect(importCount(result)).toBe(4);
  });
});

describe("importButtonLabel", () => {
  it("pluralizes the order count", () => {
    expect(importButtonLabel(1)).toBe("Import 1 order");
    expect(importButtonLabel(4)).toBe("Import 4 orders");
  });
});

describe("importTotals", () => {
  it("adds up every partner's new orders in cents", () => {
    expect(importTotals(result.perPartner)).toEqual({
      count: 3,
      base: "130.10",
      commission: "19.52",
    });
  });

  it("is zero without partners", () => {
    expect(importTotals([])).toEqual({
      count: 0,
      base: "0.00",
      commission: "0.00",
    });
  });
});

describe("previewNotes", () => {
  it("explains what the import leaves alone", () => {
    expect(previewNotes(result)).toEqual([
      "1 order already imported changed since (a refund or an edit) and will be updated",
      "5 orders already imported, unchanged",
      "1 order Etsy shows fully refunded or cancelled: recorded, never counted",
      "3 partly refunded orders counted on their reduced item total",
      "2 orders with a partner's code from before their start date, not counted",
      "1 order already credited in another program, left alone",
      "FELIX (Felix Marsh): 2 orders after the code stopped earning, latest December 4, 2026. Not credited, so turn the Etsy coupon off",
      "SUMMER10 (4 orders): not a partner code, ignored",
      "WELCOME (1 order): not a partner code, ignored",
    ]);
  });

  it("mentions orders matched to synced Etsy orders", () => {
    expect(
      previewNotes({
        ...result,
        updatedConversions: 0,
        unchangedConversions: 0,
        beforeStart: 0,
        otherProgramOrders: 0,
        refundedConversions: 0,
        reducedConversions: 0,
        usedAfterEnd: [],
        unmatchedCodes: [],
        verifiedAgainstSync: 2,
      }),
    ).toEqual(["2 orders match orders synced from Etsy"]);
  });
});

describe("filesProblem", () => {
  const csv = (size: number, name = "EtsySoldOrders2026-11.csv") => ({
    name,
    size,
  });

  it("needs at least one file", () => {
    expect(filesProblem([])).toBe("Choose at least one Etsy Orders file");
  });

  it("takes only CSV files", () => {
    expect(filesProblem([csv(10), csv(10, "orders.xlsx")])).toBe(
      "orders.xlsx is not a CSV file. Download the Orders CSV from Etsy",
    );
  });

  it("refuses more than 10 MB in total", () => {
    expect(
      filesProblem([
        csv(MAX_IMPORT_BYTES),
        csv(1, "EtsySoldOrders2026-12.csv"),
      ]),
    ).toBe(
      "These files are larger than 10 MB in total. Import fewer at a time",
    );
  });

  it("accepts CSV files within the limit", () => {
    expect(filesProblem([csv(2048), csv(4096, "MORE.CSV")])).toBeNull();
  });
});
