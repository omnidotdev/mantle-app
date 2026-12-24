import { describe, expect, it } from "bun:test";

import {
  TURN_OFF_REASON_LABELS,
  alertChannel,
  alertChannels,
  importReminder,
  lateUseSummary,
  senderProblem,
} from "./alerts";

describe("importReminder", () => {
  it("says nothing when no coupon order waits", () => {
    expect(
      importReminder({
        lastImportAt: "2026-12-01T10:00:00.000Z",
        lastImportedOrderOn: "2026-11-30",
        unimportedCouponOrders: 0,
      }),
    ).toBeNull();
  });

  it("counts coupon orders since the last imported sale", () => {
    expect(
      importReminder({
        lastImportAt: "2026-12-01T10:00:00.000Z",
        lastImportedOrderOn: "2026-11-30",
        unimportedCouponOrders: 5,
      }),
    ).toEqual({
      title: "5 coupon orders since your last import",
      detail:
        "Etsy synced 5 orders with a coupon after November 30, 2026. Import the Etsy Orders CSV so partners get credit for theirs. Some may be shop-wide promotions.",
    });
  });

  it("speaks of one order, and of no import yet", () => {
    expect(
      importReminder({
        lastImportAt: null,
        lastImportedOrderOn: null,
        unimportedCouponOrders: 1,
      }),
    ).toEqual({
      title: "1 coupon order not imported yet",
      detail:
        "Etsy synced 1 order with a coupon. Import the Etsy Orders CSV so partners get credit for theirs. Some may be shop-wide promotions.",
    });
  });
});

describe("lateUseSummary", () => {
  it("gives the count and the latest date", () => {
    expect(lateUseSummary({ orders: 3, latestOn: "2026-12-04" })).toBe(
      "3 orders after it stopped earning, latest December 4, 2026",
    );
    expect(lateUseSummary({ orders: 1, latestOn: "2026-11-20" })).toBe(
      "1 order after it stopped earning, latest November 20, 2026",
    );
  });
});

describe("TURN_OFF_REASON_LABELS", () => {
  it("names every reason the API gives", () => {
    expect(Object.keys(TURN_OFF_REASON_LABELS).sort()).toEqual([
      "code_off",
      "partner_ended",
      "partner_paused",
      "partner_removed",
    ]);
  });
});

describe("senderProblem", () => {
  it("is fine when the workspace email's domain is verified", () => {
    expect(
      senderProblem({
        email: "hello@Example.com",
        connected: true,
        domains: ["example.com"],
      }),
    ).toBeNull();
  });

  it("asks to connect Herald first", () => {
    expect(
      senderProblem({
        email: "hello@example.com",
        connected: false,
        domains: [],
      }),
    ).toBe("not_connected");
  });

  it("asks for a workspace email", () => {
    expect(
      senderProblem({ email: "  ", connected: true, domains: ["example.com"] }),
    ).toBe("no_email");
    expect(
      senderProblem({ email: null, connected: true, domains: ["example.com"] }),
    ).toBe("no_email");
  });

  it("flags an email on a domain Herald has not verified", () => {
    expect(
      senderProblem({
        email: "hello@gmail.com",
        connected: true,
        domains: ["example.com"],
      }),
    ).toBe("unverified_domain");
  });
});

describe("alertChannels", () => {
  it("names the one channel a list of codes lives on", () => {
    expect(alertChannels([{ channel: "etsy" }, { channel: "etsy" }])).toBe(
      "etsy",
    );
    expect(alertChannels([{ channel: "halo" }])).toBe("halo");
  });

  it("is mixed when codes live on Etsy and Halo", () => {
    expect(alertChannels([{ channel: "etsy" }, { channel: "halo" }])).toBe(
      "mixed",
    );
  });

  it("reads a code with no channel as an Etsy coupon", () => {
    expect(alertChannel(undefined)).toBe("etsy");
    expect(alertChannels([])).toBe("etsy");
  });
});
