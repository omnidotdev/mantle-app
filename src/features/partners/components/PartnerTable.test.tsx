import { describe, expect, test } from "bun:test";

import { renderToStaticMarkup } from "react-dom/server";

import PartnerTable from "./PartnerTable";

import type { PartnerListRow } from "@/features/partners/list";

const row = (patch: Partial<PartnerListRow>): PartnerListRow => ({
  id: "a",
  name: "Nora Quill",
  status: "approved",
  codes: ["NORA"],
  lifetimeSales: 486,
  currentRate: 0.15,
  conversionCount: 6,
  pendingCount: 1,
  pendingAmount: 9.45,
  owed: 31.05,
  payNow: true,
  finalPayment: false,
  reviewCount: 0,
  ...patch,
});

describe("PartnerTable", () => {
  test("shows earnings in dollars and cents, and who to pay now", () => {
    const html = renderToStaticMarkup(
      <PartnerTable rows={[row({})]} onOpen={() => {}} />,
    );

    expect(html).toContain("Nora Quill");
    expect(html).toContain("NORA");
    expect(html).toContain("$486.00");
    expect(html).toContain("15%");
    expect(html).toContain("$31.05");
    expect(html).toContain("Pay now");
    expect(html).toContain("Active");
  });

  test("flags orders to review", () => {
    const html = renderToStaticMarkup(
      <PartnerTable
        rows={[row({ payNow: false, reviewCount: 2 })]}
        onOpen={() => {}}
      />,
    );

    expect(html).toContain("2 orders to review");
    expect(html).not.toContain("Pay now");
  });

  test("labels a removed partner's last balance as their final payment", () => {
    const html = renderToStaticMarkup(
      <PartnerTable
        rows={[
          row({
            status: "removed",
            owed: 6.3,
            payNow: true,
            finalPayment: true,
          }),
        ]}
        onOpen={() => {}}
      />,
    );

    expect(html).toContain("Final payment");
    expect(html).not.toContain("Pay now");
  });
});
