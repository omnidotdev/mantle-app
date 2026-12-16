import { formatCurrency, formatDate } from "@/features/invoices/types/invoice";
import { formatRate, levelsSummary } from "@/features/partners/levels";

import type { Level } from "@/features/partners/levels";

/** How the program pays: one rate, or levels by approved sales */
export type AgreementRule = { rate: number } | { levels: Level[] };

/** "Northwind Goods LLC" -> "Northwind Goods", for the short name in the terms */
export const shortCompanyName = (name: string): string =>
  name
    .trim()
    .replace(/,?\s+(LLC|L\.L\.C\.|Inc\.?|Co\.?|Ltd\.?|Corp\.?)$/i, "")
    .trim();

/** The commission line, matching how the program's rule pays */
const commissionLine = (rule: AgreementRule) =>
  "rate" in rule
    ? `${formatRate(rule.rate)} of the item total (after the discount, not counting shipping or tax) on every order that uses your code. Refunded or cancelled orders earn no commission and do not count.`
    : `a share of the item total (after the discount, not counting shipping or tax) on every order that uses your code: ${levelsSummary(rule.levels)} in approved sales. A new level applies from your next order. A level once reached is kept. Refunded or cancelled orders earn no commission and do not count toward a level.`;

/**
 * A program's starting partner agreement (markdown), with the workspace's
 * company and the program's terms filled in. Partner details stay as
 * placeholders for `fillAgreement`: `[PARTNER NAME]`, `[CODE]`, `[START DATE]`,
 * `[PAYMENT METHOD]`, and `[10]` for the buyer discount
 */
export const defaultAgreement = ({
  companyName,
  etsyShop,
  holdDays,
  minimumPayout,
  rule,
}: {
  companyName: string | null | undefined;
  etsyShop: string | null | undefined;
  holdDays: number;
  minimumPayout: string;
  rule: AgreementRule;
}): string => {
  const full = companyName?.trim() || "[COMPANY NAME]";
  const short = shortCompanyName(full) || full;
  const shop = etsyShop?.trim().toLowerCase();
  const minimum = formatCurrency(minimumPayout);

  const lines = [
    `# ${short} Partner Agreement`,
    "",
    `This agreement is between **${full}**${short === full ? "" : ` ("${short}")`} and **[PARTNER NAME]** ("you"),`,
    "starting **[START DATE]**.",
    "",
    "## What you get",
    "",
    `- **Your code:** \`[CODE]\` gives your audience **[10]% off** at the ${short}${shop ? " Etsy" : ""} shop.`,
    ...(shop
      ? [
          `- **Your link:** \`https://${shop}.etsy.com?coupon=[CODE]\` applies the code`,
          "  automatically.",
        ]
      : []),
    `- **Your commission:** ${commissionLine(rule)}`,
    `- **Free samples:** ${short} sends you pieces of your choice to show, yours to keep.`,
    "",
    "## When you get paid",
    "",
    `- Each order is held **${holdDays} days** to cover returns and cancellations. Refunded or cancelled`,
    "  orders earn no commission. Commissions already approved never change.",
    `- ${short} pays once a month, by **[PAYMENT METHOD]**, when your balance reaches **${minimum}**.`,
    "  Smaller balances carry over to the next month.",
    "- You get a statement with each payment listing the orders it covers.",
    "- Before your first payment, US partners send a completed **Form W-9** (others, a **W-8BEN**).",
    `  ${short} issues tax forms as the law requires. You are responsible for your own taxes.`,
    "",
    "## What we ask of you",
    "",
    "- **Say you're paid.** Every post or video that shares your code or link clearly says you earn",
    '  a commission or got free product (for example "#ad" or "I earn from purchases with my code"),',
    "  as US advertising rules require.",
    `- **Be honest.** Only say true things about ${short} products.`,
    "- **Don't** post your code on coupon or deal sites, use it on your own orders, run paid ads on",
    `  ${short}'s name, send spam, or present yourself as ${short}.`,
    "",
    "## Everything else",
    "",
    `- You're an independent partner, not an employee or agent of ${short}.`,
    `- You may use ${short}'s name, logo, and product photos only to promote ${short}.`,
    "- Either side can end this anytime by message. You still get paid for orders made before it",
    "  ended, once they clear the hold.",
    `- ${short} may change the rate with 30 days' notice. Orders already made keep the old rate.`,
    "",
    `**${full}**: ____________________  Date: __________`,
    "",
    "**[PARTNER NAME]**: ____________________  Date: __________",
    "",
  ];

  return lines.join("\n");
};

/**
 * Fill a partner's details into the program's terms. A placeholder whose value
 * is missing stays in place, so it is easy to spot before sending
 */
export const fillAgreement = (
  terms: string,
  {
    partnerName,
    code,
    startDate,
    paymentMethod,
    discountPercent,
  }: {
    partnerName: string | null | undefined;
    code: string | null | undefined;
    startDate: string | null | undefined;
    paymentMethod: string | null | undefined;
    discountPercent: number | null | undefined;
  },
): string => {
  const values: [string, string | null | undefined][] = [
    ["[PARTNER NAME]", partnerName?.trim()],
    ["[CODE]", code?.trim()],
    ["[START DATE]", startDate ? formatDate(startDate) : null],
    ["[PAYMENT METHOD]", paymentMethod?.trim()],
    ["[10]", discountPercent == null ? null : String(discountPercent)],
  ];

  return values.reduce(
    (text, [placeholder, value]) =>
      value ? text.replaceAll(placeholder, value) : text,
    terms,
  );
};

/**
 * Swap the standard commission line for one rule with the line for another,
 * e.g. when the program's rate changes or for a partner's custom deal.
 * `replaced` is false when the terms no longer hold the standard line (they
 * were edited), so the page can ask for a check by hand
 */
export const replaceCommission = (
  terms: string,
  from: AgreementRule,
  to: AgreementRule,
): { terms: string; replaced: boolean } => {
  const standard = commissionLine(from);
  if (!terms.includes(standard)) return { terms, replaced: false };

  return { terms: terms.replace(standard, commissionLine(to)), replaced: true };
};

/** A partner's custom deal stated in place of the program's commission */
export const withCustomRate = (
  terms: string,
  {
    programRule,
    customRate,
  }: { programRule: AgreementRule; customRate: number },
) => replaceCommission(terms, programRule, { rate: customRate });
