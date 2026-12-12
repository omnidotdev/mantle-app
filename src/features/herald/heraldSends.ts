import {
  heraldCopyStatus,
  summarizeRecipients,
} from "@/features/campaigns/recipients";

import type { RecipientSummary } from "@/features/campaigns/recipients";
import type { HeraldCopy } from "@/features/people/network";

/** One Herald broadcast as it reached the workspace's contacts */
export interface HeraldSend {
  id: string;
  name: string;
  /** When its latest copy went out */
  sentAt: string;
  summary: RecipientSummary;
}

/**
 * Herald broadcasts that reached Mantle contacts, with the same totals a
 * campaign shows, newest first. Only copies sent to Mantle contacts count, so
 * a broadcast that also went to other audiences reads smaller here than in
 * Herald. Copies not from a broadcast (sequences, one-off sends) are left out
 */
export const heraldSends = (copies: HeraldCopy[]): HeraldSend[] => {
  const byId = new Map<string, { name: string; copies: HeraldCopy[] }>();
  for (const copy of copies) {
    if (!copy.broadcastId) continue;
    const send = byId.get(copy.broadcastId) ?? {
      name: copy.broadcastName ?? "Herald broadcast",
      copies: [],
    };
    send.copies.push(copy);
    byId.set(copy.broadcastId, send);
  }

  return [...byId.entries()]
    .map(([id, send]) => ({
      id,
      name: send.name,
      sentAt: send.copies.reduce(
        (latest, copy) => (copy.sentAt > latest ? copy.sentAt : latest),
        "",
      ),
      summary: summarizeRecipients(
        send.copies.map((copy) => ({
          status: heraldCopyStatus(copy.state),
          sentAt: copy.sentAt,
          openedAt: copy.openedAt,
          repliedAt: copy.repliedAt,
        })),
      ),
    }))
    .sort((a, b) => b.sentAt.localeCompare(a.sentAt));
};
