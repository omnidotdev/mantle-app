/** Longest code the API accepts */
const MAX_CODE_LENGTH = 20;

/**
 * A partner's Etsy link that applies their code at checkout, e.g.
 * `https://matterforgeco.etsy.com?coupon=AUDREY`, or null without a shop or
 * code. The shop is a host name, so it is lowercased
 */
export const etsyCouponLink = (
  shop: string | null | undefined,
  code: string | null | undefined,
): string | null => {
  const host = shop?.trim().toLowerCase();
  if (!host || !code) return null;

  // Etsy's own share link format: the code stays as created (Etsy codes are
  // case-sensitive), an exception to the lowercase URL rule
  return `https://${host}.etsy.com?coupon=${code}`;
};

/**
 * The steps to create a partner's code in Etsy, which has no way for Mantle to
 * create it
 */
export const etsyCodeSteps = ({
  code,
  discountPercent,
}: {
  code: string;
  discountPercent: number;
}): string[] => [
  "In Etsy, open Shop Manager > Marketing > Sales and discounts",
  "Choose New special offer, then Create a promo code",
  `Pick percentage off and set it to ${discountPercent}% off`,
  `Enter the code ${code}. Name codes after the partner, not the discount, so they keep working if the discount changes`,
  "Set no end date, then publish it",
  "Make sure no other shop offer beats a partner code",
];

/**
 * Normalize a typed referral code: trimmed and uppercased, letters and digits
 * only, up to 20. `error` says what to fix in plain words
 */
export const normalizeCode = (
  input: string,
): { code: string; error: string | null } => {
  const code = input.trim().toUpperCase();

  if (!code) return { code, error: "Enter a code" };
  if (!/^[A-Z0-9]+$/.test(code)) {
    return {
      code,
      error: "Use only letters and digits, no spaces or symbols",
    };
  }
  if (code.length > MAX_CODE_LENGTH) {
    return { code, error: "Keep the code to 20 characters or fewer" };
  }

  return { code, error: null };
};
