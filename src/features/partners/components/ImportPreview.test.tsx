import { describe, expect, test } from "bun:test";

import { renderToStaticMarkup } from "react-dom/server";

import ImportPreview from "./ImportPreview";

import type { ImportResult } from "./ImportPreview";

const result = (patch: Partial<ImportResult> = {}): ImportResult => ({
  dryRun: true,
  parsedRows: 42,
  codedRows: 9,
  newConversions: 3,
  updatedConversions: 0,
  unchangedConversions: 4,
  beforeStart: 1,
  usedAfterEnd: [],
  otherProgramOrders: 0,
  refundedConversions: 0,
  reducedConversions: 0,
  unmatchedCodes: [{ code: "SUMMER10", orders: 2 }],
  review: [
    {
      externalOrderId: "1003",
      partnerId: "p2",
      partnerName: "Sam Lee",
      reason: "refunded",
    },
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
      newBase: "40.00",
      newCommission: "6.00",
    },
  ],
  verifiedAgainstSync: 0,
  missingCommissionRule: false,
  ...patch,
});

const render = (r: ImportResult) =>
  renderToStaticMarkup(
    <ImportPreview
      result={r}
      currency="USD"
      setupLink={<a href="/program">Set the rate</a>}
    />,
  );

describe("ImportPreview", () => {
  test("shows each partner's new orders, base and commission, with a total", () => {
    const html = render(result());

    expect(html).toContain("Jane Doe");
    expect(html).toContain("$90.00");
    expect(html).toContain("$13.50");
    expect(html).toContain("Total");
    expect(html).toContain("$130.00");
    expect(html).toContain("$19.50");
  });

  test("lists orders held for review with their reason", () => {
    const html = render(result());

    expect(html).toContain("Held for review (1)");
    expect(html).toContain("1003");
    expect(html).toContain("Refunded");
  });

  test("explains ignored codes, earlier imports and orders before a partner's start", () => {
    const html = render(result());

    expect(html).toContain("SUMMER10 (2 orders): not a partner code, ignored");
    expect(html).toContain("4 orders already imported, unchanged");
    expect(html).toContain(
      "1 order with a partner&#x27;s code from before their start date, not counted",
    );
  });

  test("says plainly when the program has no rate, with a link to set it", () => {
    const html = render(result({ missingCommissionRule: true }));

    expect(html).toContain("Your program has no commission rate yet");
    expect(html).toContain('href="/program"');
    expect(render(result())).not.toContain("no commission rate");
  });

  test("says when there is nothing new", () => {
    const html = render(
      result({ newConversions: 0, perPartner: [], review: [] }),
    );

    expect(html).toContain("No new orders with a partner&#x27;s code.");
    expect(html).not.toContain("Held for review");
  });
});
