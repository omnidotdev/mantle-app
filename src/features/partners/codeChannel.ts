import type { AlertChannel } from "./alerts";

/**
 * Where a partner's code lives: an Etsy coupon, a Halo discount code, or the
 * code a referral link carries (a program with a link site and no Etsy shop
 * or Halo store), which lives in Mantle alone
 */
export type CodeChannel = "etsy" | "halo" | "link";

interface ProgramChannels {
  etsyShop?: string | null;
  haloStoreId?: string | null;
  linkSite?: string | null;
}

const named = (value: string | null | undefined) => !!value?.trim();

/**
 * The channel a program's new codes live on: Etsy when it names an Etsy
 * shop, else Halo when it names a Halo store, else a referral link when it
 * has a link site, else Etsy
 */
export const programCodeChannel = (
  program: ProgramChannels | null | undefined,
): CodeChannel => {
  if (named(program?.etsyShop)) return "etsy";
  if (named(program?.haloStoreId)) return "halo";
  if (named(program?.linkSite)) return "link";

  return "etsy";
};

/**
 * Where a stored code really lives. Codes made before referral links had
 * their own channel were stored as Etsy coupons, so a code stored as one is
 * read through its program, as Mantle's code alerts read it
 */
export const codeChannel = (
  stored: string | null | undefined,
  program: ProgramChannels | null | undefined,
): CodeChannel =>
  stored === "halo" || stored === "link" ? stored : programCodeChannel(program);

/**
 * What happens to a partner's code on its channel once they are paused,
 * removed or ended, as a clause, e.g. "their Etsy coupon is listed to turn
 * off". Null for a referral link's code: it stops earning in Mantle itself,
 * with nothing to turn off anywhere else
 */
export const codeOffClause = (channel: CodeChannel): string | null =>
  channel === "etsy"
    ? "their Etsy coupon is listed to turn off"
    : channel === "halo"
      ? "their discount code is listed to turn off"
      : null;

/**
 * Where a program's new codes are created by hand before they work: Etsy
 * (no coupon API) or Halo (until Mantle creates its discounts). Null when a
 * new code is live at once, as a referral link's code is, so nothing waits
 * on it
 */
export const manualCodeChannel = (
  program: ProgramChannels | null | undefined,
): AlertChannel | null => {
  if (named(program?.etsyShop)) return "etsy";
  if (named(program?.haloStoreId)) return "halo";

  return null;
};

/** Where a stored code is created by hand, or null for a referral link's */
export const manualChannelOf = (channel: CodeChannel): AlertChannel | null =>
  channel === "link" ? null : channel;
