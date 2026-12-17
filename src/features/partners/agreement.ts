import { formatDate } from "@/features/invoices/types/invoice";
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
 * A new program's starting partner agreement (markdown): the canonical
 * template every program starts from. Its blanks are filled for each partner
 * when onboarding is sent, from the workspace settings (legal name, state of
 * formation, entity type, privacy policy), the program (discount, rate, hold,
 * minimum, shop, version) and the partner (name, code, start, payment method).
 * A starting point to review, not legal advice
 */
export const DEFAULT_AGREEMENT = [
  "# [BRAND] Partner Agreement",
  "",
  "This agreement is between **[COMPANY NAME]**, a [STATE OF FORMATION] [ENTITY TYPE]",
  '("[BRAND]"), and **[PARTNER NAME]** ("you"), starting **[START DATE]**. If you sign for a',
  'business, "you" means that business, and you confirm you can sign for it.',
  "",
  "Share [BRAND] pieces you actually like, and earn on every order your audience makes.",
  "",
  "## What you get",
  "",
  "- **Your code:** `[CODE]` gives your audience **[DISCOUNT] off** at [SHOP], and",
  "  anywhere else [BRAND] accepts it.",
  "- **Your link:** [LINK] applies the code",
  "  automatically.",
  "- **Your commission:** [RATE] of the item total (after the discount, not counting shipping or",
  "  tax) on every order that uses your code, for as long as this agreement runs.",
  "- **Free samples:** [BRAND] sends you pieces you pick to show, yours to keep. How many and",
  "  how often is up to [BRAND].",
  "- **Room to grow:** partners who drive steady sales can be offered a higher rate.",
  "",
  "## When you get paid",
  "",
  "- Each order is held **[HOLD DAYS] days** to cover returns and cancellations. Refunded or cancelled",
  "  orders earn no commission.",
  "- [BRAND] pays once a month, by **[PAYMENT METHOD]**, when your balance reaches **[MINIMUM]**.",
  "  Smaller balances carry over to the next month. [BRAND] covers any transfer fees.",
  "- When this agreement ends, [BRAND] pays your remaining balance once the last hold clears,",
  "  even if it is under [MINIMUM].",
  "- You get a statement with each payment listing the orders it covers.",
  "- Before your first payment, you complete a **Form W-9** through [BRAND]'s secure signing",
  "  link, never by email.",
  "  [BRAND] issues tax forms as the law requires. You are responsible for your own taxes.",
  "",
  "## What we ask of you",
  "",
  "- **Say you're paid.** Every post or video about [BRAND] pieces clearly says you earn a",
  '  commission or got free product (for example "#ad" or "I earn from purchases with my code"),',
  "  as US advertising rules require, even when it doesn't share your code.",
  "- **Be honest.** Only say true things about [BRAND] products, and only about pieces you have",
  "  actually used.",
  "- **Follow platform rules.** Keep to the rules of the platforms you post on, and of the",
  "  marketplaces where [BRAND] sells.",
  "- **Don't** post your code on coupon or deal sites, use it on your own orders, run paid ads on",
  "  [BRAND]'s name, use the name in your own domains or account names, send spam, or present",
  "  yourself as [BRAND].",
  "- Orders tied to anything that breaks these rules earn no commission. While [BRAND] looks",
  "  into a possible problem, it may pause your code and hold the commissions involved, and it",
  "  tells you why.",
  "",
  "## Everything else",
  "",
  "- You're an independent partner, not an employee or agent of [BRAND], and you are at",
  "  least 18.",
  "- You may use [BRAND]'s name, logo, and product photos only to promote [BRAND].",
  "- This is non-exclusive: you can work with other brands, and [BRAND] with other partners.",
  "- Your code belongs to [BRAND], and [BRAND] may turn it off when this agreement ends.",
  "- If something on a statement looks wrong, tell [BRAND] within 60 days of receiving it.",
  "- Each side keeps private what it learns about the other that isn't public, such as unreleased",
  "  products and each other's personal and payment details. [BRAND] handles your details as",
  "  its privacy policy describes ([PRIVACY URL]).",
  "- Either side can end this anytime by message. You still get paid for orders made before it",
  "  ended, once they clear the hold.",
  "- **Your content:** you keep ownership of the posts, photos, and videos you make featuring",
  "  [BRAND] pieces. You give [BRAND] a free, non-exclusive, worldwide, perpetual, and",
  "  irrevocable right to use, reshare, edit, and caption that content, with your name and",
  "  likeness, on any of its channels (social accounts, website, shop listings, and emails),",
  "  with credit to you where practical. While this agreement runs, that includes paid ads.",
  "  After it ends, [BRAND] keeps using what it already has but starts no new paid ads",
  "  featuring you. You confirm you have the rights to everything in your content, such as",
  "  music and people who appear in it.",
  "- [BRAND] may update these terms, including the rate, with 30 days' notice by message.",
  "  Orders made before a change keep the terms they were made under. If you don't agree to a",
  "  change, you can end this agreement before it takes effect.",
  "- Messages under this agreement go to the email addresses each side has on file.",
  "- Each side is responsible for its own content and conduct. Neither side is liable to the other",
  "  for indirect or lost-profit damages, and [BRAND]'s total liability is limited to the",
  "  commissions owed to you.",
  "- This is the whole agreement. If any part can't be enforced, the rest still applies.",
  "- Neither side can transfer this agreement without the other's OK, except that [BRAND] may",
  "  transfer it to a business that takes over its business.",
  "- Payment for orders already earned, the content rights, privacy, and the limits on liability",
  "  continue after this agreement ends.",
  "- Electronic signatures count as originals.",
  "- [STATE OF FORMATION] law governs this agreement. Both sides will try to resolve any dispute by talking",
  "  first.",
  "",
  "Version [VERSION]",
  "",
  "**[COMPANY NAME]**: ____________________  Date: __________",
  "",
  "**[PARTNER NAME]**: ____________________  Date: __________",
  "",
].join("\n");

/**
 * A signature blank such as `**Jane Doe**: ______  Date: ______`, which Signet
 * replaces with its own signature and date lines
 */
const SIGNATURE_BLANK = /^[^\n:]+:\s*_{3,}\s+Date:\s*_{3,}[ \t]*$/gim;

/**
 * An agreement as Signet receives it (without its signature blanks), the
 * form a partner's sent agreement is kept in, so the two can be compared
 */
export const coverText = (agreement: string): string =>
  `${agreement
    .replace(SIGNATURE_BLANK, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim()}\n`;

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

/**
 * Which version of the program's agreement a partner was sent, and whether
 * the program has moved past it. Null when Mantle has no copy of what they
 * were sent
 */
export const agreementVersionStatus = (
  sentVersion: number | null | undefined,
  programVersion: number | null | undefined,
): { label: string; outdated: boolean } | null =>
  sentVersion == null
    ? null
    : {
        label: `Version ${sentVersion}`,
        outdated: programVersion != null && sentVersion < programVersion,
      };

/** The agreement a partner was sent, as Mantle keeps it */
export interface SentAgreement {
  text: string;
  version?: string | null;
  /** When it was sent, as an ISO time */
  sentAt?: string | null;
}

/** A timestamp as its calendar day, e.g. "December 7, 2026" */
const formatDay = (iso: string): string =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

/**
 * What the partner page's Agreement card shows: the agreement the partner
 * was sent (and may have signed) when Mantle kept it, with when it was sent
 * and its version, else the program's current terms filled in for them.
 * `changed` says the program's agreement no longer matches the one sent
 */
export const agreementView = ({
  current,
  sent,
  signedOn,
}: {
  /** The program's terms filled in for the partner, null without terms */
  current: string | null;
  sent: SentAgreement | null;
  /** The day they signed, when they have */
  signedOn?: string | null;
}): {
  text: string | null;
  caption: string | null;
  fromSnapshot: boolean;
  changed: boolean;
} => {
  if (sent?.text) {
    const parts = [
      sent.sentAt ? `Sent ${formatDay(sent.sentAt)}` : "Sent",
      sent.version ? `Version ${sent.version}` : null,
      signedOn ? `Signed ${formatDate(signedOn)}` : null,
    ].filter(Boolean);
    return {
      text: sent.text,
      caption: parts.join(" · "),
      fromSnapshot: true,
      changed: !!current && coverText(current) !== sent.text,
    };
  }

  return {
    text: current,
    caption: current
      ? signedOn
        ? "Current program terms. No copy of what they signed is kept in Mantle."
        : "Current program terms, not yet sent"
      : null,
    fromSnapshot: false,
    changed: false,
  };
};
