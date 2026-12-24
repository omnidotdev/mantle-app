import { pluralize } from "@/features/dashboard/lib/metrics";
import { formatDate } from "@/features/invoices/types/invoice";

/**
 * Where a listed code is created and turned off by hand, as
 * `partnerCodeAlerts` gives it: an Etsy coupon, or a Halo discount code. A
 * referral link's code is never listed, since switching it off in Mantle is
 * all it takes
 */
export type AlertChannel = "etsy" | "halo";

/** A listed code's channel; Etsy when the API names no other */
export const alertChannel = (
  channel: string | null | undefined,
): AlertChannel => (channel === "halo" ? "halo" : "etsy");

/** How a channel's codes are named: the place and what a code is there */
export const CHANNEL_COPY: Record<
  AlertChannel,
  { place: string; noun: string }
> = {
  etsy: { place: "Etsy", noun: "coupon" },
  halo: { place: "Halo", noun: "discount code" },
};

/**
 * Which channels a list of codes lives on: one of them, or `mixed` when it
 * has both, so the copy above it names the right place
 */
export const alertChannels = (
  codes: readonly { channel?: string | null }[],
): AlertChannel | "mixed" => {
  const channels = new Set(codes.map((c) => alertChannel(c.channel)));

  return channels.size > 1
    ? "mixed"
    : (channels.values().next().value ?? "etsy");
};

/** Why an Etsy coupon is listed to turn off, as `partnerCodeAlerts` gives it */
export const TURN_OFF_REASON_LABELS: Record<string, string> = {
  code_off: "Code switched off",
  partner_paused: "Partner paused",
  partner_removed: "Partner removed",
  partner_ended: "Partner's end date passed",
};

interface ImportStatus {
  lastImportAt: string | null;
  lastImportedOrderOn: string | null;
  unimportedCouponOrders: number;
}

/**
 * The reminder to import Etsy orders, or null when no coupon order waits.
 * Etsy does not say which code an order used, so the count may include
 * shop-wide promotions
 */
export const importReminder = ({
  lastImportedOrderOn,
  unimportedCouponOrders: count,
}: ImportStatus): { title: string; detail: string } | null => {
  if (count <= 0) return null;

  const orders = pluralize(count, "coupon order");

  return {
    title: lastImportedOrderOn
      ? `${orders} since your last import`
      : `${orders} not imported yet`,
    detail: `Etsy synced ${pluralize(count, "order")} with a coupon${
      lastImportedOrderOn ? ` after ${formatDate(lastImportedOrderOn)}` : ""
    }. Import the Etsy Orders CSV so partners get credit for theirs. Some may be shop-wide promotions.`,
  };
};

/** A code's uses after it stopped earning, e.g. "3 orders after it stopped earning, latest December 4, 2026" */
export const lateUseSummary = (
  { orders, latestOn }: { orders: number; latestOn: string },
  subject = "it",
) =>
  `${pluralize(orders, "order")} after ${subject} stopped earning, latest ${formatDate(latestOn)}`;

/** Why partner emails cannot go out from the workspace */
export type SenderProblem = "not_connected" | "no_email" | "unverified_domain";

/**
 * Why the monthly digest and partner statements cannot be sent, or null when
 * they can: they go from the workspace's email (Settings), through its
 * Herald, and only from a domain Herald has verified
 */
export const senderProblem = ({
  email,
  connected,
  domains,
}: {
  email: string | null | undefined;
  connected: boolean;
  domains: readonly string[];
}): SenderProblem | null => {
  if (!connected) return "not_connected";

  const address = email?.trim() ?? "";
  if (!address) return "no_email";

  const domain = address.split("@")[1]?.toLowerCase() ?? "";
  const verified = domains.map((d) => d.toLowerCase());

  return verified.includes(domain) ? null : "unverified_domain";
};
