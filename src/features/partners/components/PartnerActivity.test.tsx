import { describe, expect, test } from "bun:test";

import { renderToStaticMarkup } from "react-dom/server";

import {
  ConversionsTable,
  PayoutsTable,
  conversionLabel,
  conversionStatus,
} from "./PartnerActivity";

import type { ConversionRow, PayoutRow } from "./PartnerActivity";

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

describe("conversionLabel", () => {
  test("names an Etsy order, and a referred customer's subscription invoice", () => {
    expect(conversionLabel(row())).toBe("Order 3542318806");
    expect(conversionLabel(row({ channel: "etsy" }))).toBe("Order 3542318806");
    expect(
      conversionLabel(row({ channel: "omni", externalOrderId: "in_123" })),
    ).toBe("Subscription in_123");
  });

  test("shows subscription invoices alongside orders", () => {
    const html = renderToStaticMarkup(
      <ConversionsTable
        rows={[
          row(),
          row({ rowId: "c2", channel: "omni", externalOrderId: "in_123" }),
        ]}
      />,
    );
    expect(html).toContain("3542318806");
    expect(html).toContain("Subscription in_123");
  });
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

describe("PayoutsTable", () => {
  const payout = (patch: Partial<PayoutRow> = {}): PayoutRow => ({
    rowId: "po1",
    amount: "32.40",
    currency: "USD",
    paidOn: "2026-12-05",
    method: "PayPal",
    reference: null,
    origin: "mantle",
    statementSentAt: "2026-12-05T16:00:00.000Z",
    voidedAt: null,
    ...patch,
  });

  test("a payment whose statement was not sent says so, with a way to send it", () => {
    const html = renderToStaticMarkup(
      <PayoutsTable
        rows={[payout({ statementSentAt: null })]}
        onSendStatement={() => undefined}
      />,
    );

    expect(html).toContain("Statement not sent");
    expect(html).toContain("Send statement");
  });

  test("a sent, voided, or earlier payment asks for nothing", () => {
    const html = renderToStaticMarkup(
      <PayoutsTable
        rows={[
          payout(),
          payout({
            rowId: "po2",
            statementSentAt: null,
            voidedAt: "2026-12-06",
          }),
          payout({ rowId: "po3", statementSentAt: null, origin: "phase0" }),
        ]}
        onSendStatement={() => undefined}
      />,
    );

    expect(html).not.toContain("Statement not sent");
    expect(html).not.toContain("Send statement");
  });

  test("members see the status without the send action", () => {
    const html = renderToStaticMarkup(
      <PayoutsTable rows={[payout({ statementSentAt: null })]} />,
    );

    expect(html).toContain("Statement not sent");
    expect(html).not.toContain("Send statement");
  });
});
