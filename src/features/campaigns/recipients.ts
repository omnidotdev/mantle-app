/**
 * How a campaign recipient is doing, and the campaign-wide totals built from
 * them. The API stores the delivery status (`pending`, `queued`, `delivered`,
 * `bounced`, `complained`, `failed`) and engagement times separately; the app
 * folds them into one state per recipient
 */

export interface RecipientProgress {
  status: string;
  sentAt?: string | null;
  deliveredAt?: string | null;
  openedAt?: string | null;
  repliedAt?: string | null;
}

/** One recipient's state, most advanced first */
export const RECIPIENT_STATES = [
  "pending",
  "sent",
  "delivered",
  "opened",
  "replied",
  "bounced",
  "complained",
  "failed",
] as const;

export type RecipientState = (typeof RECIPIENT_STATES)[number];

export const RECIPIENT_STATE_LABELS: Record<RecipientState, string> = {
  pending: "Pending",
  sent: "Sent",
  delivered: "Delivered",
  opened: "Opened",
  replied: "Replied",
  bounced: "Bounced",
  complained: "Marked as spam",
  failed: "Failed",
};

const PROBLEM_STATUSES = new Set(["bounced", "complained", "failed"]);

/**
 * The delivery status a Herald copy's state stands for, so Herald email reads
 * like a campaign recipient here. Herald folds opens and replies into the
 * state; their times say the rest
 */
export const heraldCopyStatus = (state: string): string => {
  if (state === "sent") return "queued";
  if (state === "opened" || state === "replied") return "delivered";
  return state;
};

/**
 * A recipient's state. A reply wins over everything (it proves the message
 * arrived), then a delivery problem, then an open, then plain delivery
 */
export const recipientState = (
  recipient: RecipientProgress,
): RecipientState => {
  if (recipient.repliedAt) return "replied";
  if (PROBLEM_STATUSES.has(recipient.status)) {
    return recipient.status as RecipientState;
  }
  if (recipient.openedAt) return "opened";
  if (recipient.status === "delivered" || recipient.deliveredAt) {
    return "delivered";
  }
  if (recipient.status === "queued") return "sent";
  return "pending";
};

/** Whether a message went out to this recipient */
const wasSent = (recipient: RecipientProgress) =>
  !!recipient.sentAt ||
  ["queued", "delivered", "bounced", "complained"].includes(recipient.status);

export interface RecipientSummary {
  total: number;
  pending: number;
  sent: number;
  delivered: number;
  opened: number;
  replied: number;
  bounced: number;
  complained: number;
  failed: number;
}

/**
 * Campaign totals. Counts nest: a recipient who opened also counts as
 * delivered and sent, so each rate reads against the step before it
 */
export const summarizeRecipients = (
  recipients: RecipientProgress[],
): RecipientSummary => {
  const summary: RecipientSummary = {
    total: recipients.length,
    pending: 0,
    sent: 0,
    delivered: 0,
    opened: 0,
    replied: 0,
    bounced: 0,
    complained: 0,
    failed: 0,
  };

  for (const recipient of recipients) {
    const state = recipientState(recipient);
    if (recipient.status === "pending") summary.pending++;
    if (wasSent(recipient)) summary.sent++;
    if (state === "bounced") summary.bounced++;
    if (state === "complained") summary.complained++;
    if (state === "failed") summary.failed++;
    // A spam report means the message reached the inbox
    if (
      state === "delivered" ||
      state === "opened" ||
      state === "replied" ||
      state === "complained"
    ) {
      summary.delivered++;
    }
    if (recipient.openedAt || state === "replied") summary.opened++;
    if (recipient.repliedAt) summary.replied++;
  }

  return summary;
};

/** `part` as a share of `whole`, or null when there is nothing to divide */
export const rate = (part: number, whole: number): number | null =>
  whole > 0 ? part / whole : null;

/** A rate as a whole percentage (e.g. "42%"), or an empty string */
export const formatRate = (value: number | null): string =>
  value === null ? "" : `${Math.round(value * 100)}%`;
