import { describe, expect, test } from "bun:test";

import { renderToStaticMarkup } from "react-dom/server";

import { ConversionsTable, conversionStatus } from "./PartnerActivity";

import type { ConversionRow } from "./PartnerActivity";

const row = (patch: Partial<ConversionRow> = {}): ConversionRow => ({
  rowId: "c1",
  externalOrderId: "3542318806",
  occurredOn: "2026-11-12",
  baseAmount: "63.00",
  currency: "USD",
  state: "counted",
  reviewReason: null,
  commission: {
    amount: "9.45",
    rate: "0.1500",
    status: "pending",
    holdUntil: "2026-12-12",
    reversalReason: null,
  },
  ...patch,
});

describe("conversionStatus", () => {
  test("a sale on hold says until when", () => {
    expect(conversionStatus(row()).label).toBe(
      "On hold until December 12, 2026",
    );
  });

  test("held orders, reversals, and payments read plainly", () => {
    expect(
      conversionStatus(
        row({ state: "review", reviewReason: "refunded", commission: null }),
      ).label,
    ).toBe("To review");
    expect(
      conversionStatus(
        row({
          commission: {
            ...(row().commission as NonNullable<ConversionRow["commission"]>),
            status: "reversed",
            reversalReason: "refund",
          },
        }),
      ).label,
    ).toBe("Reversed (refunded)");
  });
});

describe("ConversionsTable", () => {
  test("shows the base, rate, and commission in dollars and cents", () => {
    const html = renderToStaticMarkup(<ConversionsTable rows={[row()]} />);

    expect(html).toContain("3542318806");
    expect(html).toContain("$63.00");
    expect(html).toContain("15%");
    expect(html).toContain("$9.45");
  });

  test("names why an order is held", () => {
    const html = renderToStaticMarkup(
      <ConversionsTable
        rows={[
          row({
            state: "review",
            reviewReason: "self_referral",
            commission: null,
          }),
        ]}
      />,
    );

    expect(html).toContain("Their own order");
  });
});
