import { describe, expect, it } from "bun:test";

import {
  formatRate,
  heraldCopyStatus,
  rate,
  recipientState,
  summarizeRecipients,
} from "./recipients";

const at = "2026-11-24T16:00:00.000Z";

describe("recipientState", () => {
  it("maps the stored status to the shown state", () => {
    expect(recipientState({ status: "pending" })).toBe("pending");
    expect(recipientState({ status: "queued", sentAt: at })).toBe("sent");
    expect(recipientState({ status: "delivered", deliveredAt: at })).toBe(
      "delivered",
    );
    expect(recipientState({ status: "bounced", sentAt: at })).toBe("bounced");
    expect(recipientState({ status: "complained" })).toBe("complained");
    expect(recipientState({ status: "failed" })).toBe("failed");
  });

  it("shows an open, and a reply over everything else", () => {
    expect(recipientState({ status: "delivered", openedAt: at })).toBe(
      "opened",
    );
    expect(
      recipientState({ status: "delivered", openedAt: at, repliedAt: at }),
    ).toBe("replied");
    expect(recipientState({ status: "bounced", repliedAt: at })).toBe(
      "replied",
    );
  });
});

describe("summarizeRecipients", () => {
  it("counts each step, nesting later steps into earlier ones", () => {
    const summary = summarizeRecipients([
      { status: "pending" },
      { status: "queued", sentAt: at },
      { status: "delivered", sentAt: at, deliveredAt: at },
      { status: "delivered", sentAt: at, deliveredAt: at, openedAt: at },
      {
        status: "delivered",
        sentAt: at,
        deliveredAt: at,
        openedAt: at,
        repliedAt: at,
      },
      { status: "bounced", sentAt: at },
      { status: "failed" },
    ]);

    expect(summary).toEqual({
      total: 7,
      pending: 1,
      sent: 5,
      delivered: 3,
      opened: 2,
      replied: 1,
      bounced: 1,
      complained: 0,
      failed: 1,
    });
  });

  it("is all zeros for an empty campaign", () => {
    const summary = summarizeRecipients([]);
    expect(summary.total).toBe(0);
    expect(summary.sent).toBe(0);
  });
});

describe("rate", () => {
  it("divides, or gives null with nothing to divide by", () => {
    expect(rate(1, 4)).toBe(0.25);
    expect(rate(0, 0)).toBeNull();
    expect(formatRate(rate(2, 3))).toBe("67%");
    expect(formatRate(null)).toBe("");
  });
});

describe("heraldCopyStatus", () => {
  it("reads a Herald copy like a campaign recipient", () => {
    const at = "2026-12-10T10:00:00.000Z";
    const read = (state: string, times = {}) =>
      recipientState({ status: heraldCopyStatus(state), ...times });
    expect(read("sent")).toBe("sent");
    expect(read("delivered")).toBe("delivered");
    expect(read("opened", { openedAt: at })).toBe("opened");
    expect(read("replied", { repliedAt: at })).toBe("replied");
    expect(read("bounced")).toBe("bounced");
    expect(read("complained")).toBe("complained");
    expect(read("failed")).toBe("failed");
  });
});
