import { describe, expect, it } from "bun:test";

import { heraldSends } from "./heraldSends";

import type { HeraldCopy } from "@/features/people/network";

const copy = (overrides: Partial<HeraldCopy>): HeraldCopy => ({
  messageId: crypto.randomUUID(),
  personId: crypto.randomUUID(),
  broadcastId: "b1",
  broadcastName: "Press pitch",
  state: "delivered",
  sentAt: "2026-12-01T10:00:00.000Z",
  ...overrides,
});

describe("heraldSends", () => {
  it("totals each broadcast like a campaign, newest first", () => {
    const sends = heraldSends([
      copy({ state: "replied", repliedAt: "2026-12-02T09:00:00.000Z" }),
      copy({ state: "opened", openedAt: "2026-12-01T12:00:00.000Z" }),
      copy({ state: "bounced" }),
      copy({ state: "sent", sentAt: "2026-12-01T10:05:00.000Z" }),
      copy({
        broadcastId: "b2",
        broadcastName: "Investor update",
        sentAt: "2026-12-05T08:00:00.000Z",
      }),
      copy({ broadcastId: null, broadcastName: null }),
    ]);

    expect(sends.map((send) => send.id)).toEqual(["b2", "b1"]);
    const [, pitch] = sends;
    expect(pitch?.name).toBe("Press pitch");
    expect(pitch?.sentAt).toBe("2026-12-01T10:05:00.000Z");
    expect(pitch?.summary).toMatchObject({
      total: 4,
      sent: 4,
      delivered: 2,
      opened: 2,
      replied: 1,
      bounced: 1,
    });
  });
});
