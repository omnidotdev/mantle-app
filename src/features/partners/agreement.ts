import { formatDate } from "@/features/invoices/types/invoice";
import { programCodeChannel } from "@/features/partners/codeChannel";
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
  'This agreement is between **[COMPANY NAME]**, a [STATE OF FORMATION] [ENTITY TYPE] ("[BRAND]", "we" or "us"), and **[PARTNER NAME]** ("you"). It starts on [START DATE]. If you\'re signing for a business, "you" means that business, and you confirm you\'re allowed to sign for it.',
  "",
  "## 1. Your code and commission",
  "",
  "Your code is `[CODE]`. It gives your audience [DISCOUNT] off at [SHOP] and anywhere else we accept it. This link applies it for them: [LINK]",
  "",
  "You earn [RATE] of the item total on every order that uses your code, for as long as this agreement runs. The item total is what the buyer pays for the items after the discount, without shipping or tax. If your code brings in steady sales, we may offer you a higher rate.",
  "",
  "We also send you free pieces from our shop to show, and they're yours to keep. You pick them, and we decide how many and how often. Free pieces can count as taxable income at their retail value, and we include that value when we report what we paid you.",
  "",
  "## 2. Getting paid",
  "",
  "Each order is held for [HOLD DAYS] days after it's placed, to cover returns and cancellations. Cancelled, fully refunded, and charged-back orders earn nothing, and a partly refunded order earns on the item total left after the refund. If an order is refunded or charged back after we've paid you for it, or we pay you too much by mistake, we take the difference out of a later payment. If there's no later payment, you pay it back within 30 days of our request.",
  "",
  "We pay once a month in US dollars by [PAYMENT METHOD] when your balance reaches [MINIMUM]. Anything less carries over to the next month. We cover any transfer fees, and every payment comes with a statement listing the orders it covers. A payment sent to the payment details you gave us counts as paid, so keep them current.",
  "",
  "If this agreement ends, we pay whatever is left once the last hold clears, even if it's under [MINIMUM].",
  "",
  "You fill out a Form W-9 through the secure signing link we send you, and we can't pay you until we have it. We file tax forms as the law requires, and you're responsible for your own taxes.",
  "",
  "## 3. Posting about [BRAND]",
  "",
  'Anything you post about us (posts, videos, stories, livestreams) has to say clearly that you earn a commission or got free product. Put it in the post itself where people see it right away, without tapping "more". In a video or livestream, also say it out loud or show it on screen. When the platform has a paid-partnership label, turn it on. "#ad" works, and so does "I earn from purchases with my code". The FTC\'s Endorsement Guides (16 CFR Part 255) require this, even when the post doesn\'t include your code.',
  "",
  "Only say true things about our products, and only about pieces you've actually used. Don't make claims about our products that we don't make ourselves, especially about health or safety. Follow the rules of the platforms you post on and of the marketplaces where we sell. Ask us before running a giveaway or contest with our products. Don't leave reviews of our shop or pieces on Etsy or anywhere else.",
  "",
  "Don't post your code on coupon or deal sites, use it on orders for yourself or your household, bid on our name in search ads, use our name in your own domains or account names, send spam, or pretend to be [BRAND].",
  "",
  "If we ask you to fix or take down a post that breaks these rules, you'll do it within 2 days.",
  "",
  "Orders that come from breaking any of these rules earn nothing. If we think a rule may have been broken, we can pause your code and hold the commissions involved while we look into it. We'll tell you why and finish looking into it within 30 days.",
  "",
  "## 4. Your content",
  "",
  "You own the posts, photos, and videos you make featuring our pieces. You give us a free, non-exclusive, worldwide, perpetual, and irrevocable right to use, reshare, trim, crop, and caption that content, with your name and likeness, on any of our channels (social accounts, website, shop listings, and emails), crediting you where we can. While this agreement runs, that includes paid ads. After it ends, we can keep using content we already have, and we stop any paid ads featuring you within 30 days. Our edits won't change what you said, and we won't use AI to make new images, video, or voice of you, or train AI on your content. If you tell us you no longer use or like a piece, we'll stop new uses of content that features it.",
  "",
  "You confirm you have the rights to everything in your content, including music and anyone who appears in it. In posts about us, only use music you own or music the platform offers for branded content. When we reuse your content, we may remove or replace the music.",
  "",
  "## 5. General",
  "",
  "- You're an independent contractor, at least 18, and a US taxpayer. You decide what, when, and whether to post. You aren't our employee or agent.",
  "- While this agreement runs, you can use our name, logo, and product photos, only to promote [BRAND].",
  "- You can work with other brands, and we can work with other partners.",
  "- Your code belongs to us. We can replace it at any time, for example if it leaks, and we'll tell you the new one. We turn it off when this agreement ends.",
  "- If something on a statement looks wrong, tell us within 60 days of getting it.",
  "- Each side keeps the other's non-public information private, like unreleased products and personal and payment details. We handle your details as our privacy policy describes ([PRIVACY URL]).",
  "- Either side can end this agreement at any time by email. You still get paid for orders made before it ended, once they clear the hold.",
  "- We can change these terms, including the rate, with 30 days' notice by email. A change in your favor, like a higher rate, can start sooner. Orders made before a change keep the terms they were made under. If you don't agree to a change, you can end this agreement before it takes effect. Both sides can also agree to a change in writing, and email counts.",
  "- Notices under this agreement go to the email addresses each side has on file.",
  "- Each side is responsible for its own content and conduct. If someone makes a claim against us because of your content or because you broke this agreement, you cover our resulting costs, including reasonable legal fees. If someone makes a claim against you about our products themselves, we cover yours the same way.",
  "- Neither side is liable to the other for indirect damages or lost profits, and our total liability is capped at the commissions we owe you. These limits don't apply to intentional misconduct or to either side's promise to cover claims.",
  "- This is the whole agreement. If part of it can't be enforced, the rest still stands.",
  "- Neither side can transfer this agreement without the other's OK, except that we can transfer it to whoever takes over our business.",
  "- Earned payments, the content rights, privacy, each side's promise to cover claims, and the liability limits continue after this agreement ends.",
  "- Electronic signatures count as originals.",
  "- [STATE OF FORMATION] law governs this agreement, and any lawsuit goes to the state or federal courts in [STATE OF FORMATION]. If there's a dispute, both sides try to work it out by talking first.",
  "",
  "Signature: ____________________  Date: __________\\",
  "[SIGNER NAME]\\",
  "[SIGNER TITLE]\\",
  "[COMPANY NAME]",
  "",
  "Signature: ____________________  Date: __________\\",
  "[PARTNER NAME]",
  "",
].join("\n");

/**
 * The starting agreement for a program that credits sign-ups through a
 * referral link and pays on subscriptions (a link site with no Etsy shop or
 * Halo store): the standard agreement with its commission, payment and
 * posting sections written for invoices. Keep it in step with
 * `DEFAULT_AGREEMENT`. A starting point to review, not legal advice
 */
export const LINK_AGREEMENT = [
  "# [BRAND] Partner Agreement",
  "",
  'This agreement is between **[COMPANY NAME]**, a [STATE OF FORMATION] [ENTITY TYPE] ("[BRAND]", "we" or "us"), and **[PARTNER NAME]** ("you"). It starts on [START DATE]. If you\'re signing for a business, "you" means that business, and you confirm you\'re allowed to sign for it.',
  "",
  "## 1. Your link and commission",
  "",
  "Your code is `[CODE]`, and your link is [LINK]. Any page on [SHOP] works the same way with your code added as `?ref=`, and we can give you links to the pages you want to share.",
  "",
  "Someone becomes your customer when they click your link and create a new [BRAND] account within 30 days. If they click another partner's link after yours, the latest click counts. An account made before the click, or made without the link, isn't yours. We decide which link a customer came through from our records.",
  "",
  "You earn [RATE] of what each of your customers pays for [BRAND] plan subscriptions, on every invoice they pay in the first [MONTHS] months after their first paid invoice, for as long as this agreement runs. That covers plans for the customer's own account and for workspaces they own. The amount is the plan price they actually pay after discounts and credits, without tax. Usage-based charges (such as overage, bandwidth, and credit purchases) and anything else outside a plan subscription earn nothing. If your link brings in steady customers, we may offer you a higher rate.",
  "",
  "If we give you free access to a paid plan to show, it can count as taxable income at its regular price.",
  "",
  "## 2. Getting paid",
  "",
  "Each paid invoice is held for [HOLD DAYS] days to cover refunds and chargebacks. Fully refunded and charged-back invoices earn nothing, and a partly refunded invoice earns on what's left after the refund. If an invoice is refunded or charged back after we've paid you for it, or we pay you too much by mistake, we take the difference out of a later payment. If there's no later payment, you pay it back within 30 days of our request.",
  "",
  "We pay once a month in US dollars by [PAYMENT METHOD] when your balance reaches [MINIMUM]. Anything less carries over to the next month. We cover any transfer fees, and every payment comes with a statement listing the invoices it covers. A payment sent to the payment details you gave us counts as paid, so keep them current.",
  "",
  "If this agreement ends, we pay whatever is left once the last hold clears, even if it's under [MINIMUM].",
  "",
  "You fill out a Form W-9 through the secure signing link we send you, and we can't pay you until we have it. We file tax forms as the law requires, and you're responsible for your own taxes.",
  "",
  "## 3. Posting about [BRAND]",
  "",
  'Anything you post about us (posts, videos, stories, livestreams, newsletters) has to say clearly that you earn a commission or got free access. Put it in the post itself where people see it right away, without tapping "more". In a video or livestream, also say it out loud or show it on screen. When the platform has a paid-partnership label, turn it on. "#ad" works, and so does "I earn a commission if you sign up through my link". The FTC\'s Endorsement Guides (16 CFR Part 255) require this, even when the post doesn\'t include your link.',
  "",
  "Only say true things about [BRAND], and only about products you've actually used. Don't make claims about our products that we don't make ourselves, especially about security, privacy, compliance, uptime, pricing, or what a plan includes. Follow the rules of the platforms you post on. Ask us before running a giveaway or contest with our products. Don't post reviews of [BRAND] on review sites or app stores.",
  "",
  "Don't post your link on coupon or deal sites, use it to sign up yourself, your household, or accounts you control, bid on our name in search ads, use our name in your own domains or account names, send spam, send people through your link without them choosing to click it (for example with hidden redirects or pop-ups), or pretend to be [BRAND].",
  "",
  "If we ask you to fix or take down a post that breaks these rules, you'll do it within 2 days.",
  "",
  "Customers who come from breaking any of these rules earn nothing. If we think a rule may have been broken, we can pause your link and hold the commissions involved while we look into it. We'll tell you why and finish looking into it within 30 days.",
  "",
  "## 4. Your content",
  "",
  "You own the posts, photos, and videos you make featuring [BRAND]. You give us a free, non-exclusive, worldwide, perpetual, and irrevocable right to use, reshare, trim, crop, and caption that content, with your name and likeness, on any of our channels (social accounts, websites, and emails), crediting you where we can. While this agreement runs, that includes paid ads. After it ends, we can keep using content we already have, and we stop any paid ads featuring you within 30 days. Our edits won't change what you said, and we won't use AI to make new images, video, or voice of you, or train AI on your content. If you tell us you no longer use or like one of our products, we'll stop new uses of content that features it.",
  "",
  "You confirm you have the rights to everything in your content, including music and anyone who appears in it. In posts about us, only use music you own or music the platform offers for branded content. When we reuse your content, we may remove or replace the music.",
  "",
  "## 5. General",
  "",
  "- You're an independent contractor, at least 18, and a US taxpayer. You decide what, when, and whether to post. You aren't our employee or agent.",
  "- While this agreement runs, you can use our name, logo, and product images, only to promote [BRAND].",
  "- You can work with other brands, and we can work with other partners.",
  "- Your code and link belong to us. We can replace them at any time, for example if they leak, and we'll tell you the new ones. We turn them off when this agreement ends.",
  "- If something on a statement looks wrong, tell us within 60 days of getting it.",
  "- Each side keeps the other's non-public information private, like unreleased products, customer details, and personal and payment details. We handle your details as our privacy policy describes ([PRIVACY URL]).",
  "- Either side can end this agreement at any time by email. You still get paid for invoices paid before it ended, once they clear the hold.",
  "- We can change these terms, including the rate, with 30 days' notice by email. A change in your favor, like a higher rate, can start sooner. Invoices paid before a change keep the terms they were paid under. If you don't agree to a change, you can end this agreement before it takes effect. Both sides can also agree to a change in writing, and email counts.",
  "- Notices under this agreement go to the email addresses each side has on file.",
  "- Each side is responsible for its own content and conduct. If someone makes a claim against us because of your content or because you broke this agreement, you cover our resulting costs, including reasonable legal fees. If someone makes a claim against you about our products themselves, we cover yours the same way.",
  "- Neither side is liable to the other for indirect damages or lost profits, and our total liability is capped at the commissions we owe you. These limits don't apply to intentional misconduct or to either side's promise to cover claims.",
  "- This is the whole agreement. If part of it can't be enforced, the rest still stands.",
  "- Neither side can transfer this agreement without the other's OK, except that we can transfer it to whoever takes over our business.",
  "- Earned payments, the content rights, privacy, each side's promise to cover claims, and the liability limits continue after this agreement ends.",
  "- Electronic signatures count as originals.",
  "- [STATE OF FORMATION] law governs this agreement, and any lawsuit goes to the state or federal courts in [STATE OF FORMATION]. If there's a dispute, both sides try to work it out by talking first.",
  "",
  "Signature: ____________________  Date: __________\\",
  "[SIGNER NAME]\\",
  "[SIGNER TITLE]\\",
  "[COMPANY NAME]",
  "",
  "Signature: ____________________  Date: __________\\",
  "[PARTNER NAME]",
  "",
].join("\n");

/**
 * The standard agreement for a program: the link-program one when partners
 * earn through a referral link, else the shop one
 */
export const standardAgreement = (program: {
  etsyShop?: string | null;
  haloStoreId?: string | null;
  linkSite?: string | null;
}): { kind: "link" | "shop"; terms: string } =>
  programCodeChannel(program) === "link"
    ? { kind: "link", terms: LINK_AGREEMENT }
    : { kind: "shop", terms: DEFAULT_AGREEMENT };

/**
 * Every blank Mantle fills in an agreement, by where its value comes from.
 * Mirrors `AGREEMENT_PLACEHOLDERS` in mantle-api `src/lib/partners/agreement.ts`
 * (less `[10]`, the legacy name of the discount's number)
 */
export const AGREEMENT_BLANKS = {
  workspace: [
    "[COMPANY NAME]",
    "[BRAND]",
    "[STATE OF FORMATION]",
    "[ENTITY TYPE]",
    "[PRIVACY URL]",
  ],
  program: [
    "[DISCOUNT]",
    "[RATE]",
    "[MONTHS]",
    "[HOLD DAYS]",
    "[MINIMUM]",
    "[SHOP]",
    "[LINK]",
    "[VERSION]",
  ],
  partner: ["[PARTNER NAME]", "[CODE]", "[START DATE]", "[PAYMENT METHOD]"],
  signer: ["[SIGNER NAME]", "[SIGNER TITLE]", "[SIGNER]"],
} as const;

/**
 * A signature blank such as `**Jane Doe**: ______  Date: ______`, which Signet
 * replaces with its own signature and date lines
 */
const SIGNATURE_BLANK = /^[^\n:]+:\s*_{3,}\s+Date:\s*_{3,}[ \t]*$/gim;

/**
 * A stacked signature block: `Signature: ______  Date: ______` (the label is
 * optional), then the
 * signer's lines under it (name, title, company) up to the next blank line
 */
const SIGNATURE_BLOCK =
  /^(?:Signature:[ \t]*)?_{3,}[ \t]+Date:[ \t]*_{3,}[ \t]*\\?[ \t]*(?:\n(?![ \t]*\n)[^\n]*)*/gm;

/**
 * An agreement as Signet receives it (without its signature blanks), the
 * form a partner's sent agreement is kept in, so the two can be compared
 */
export const coverText = (agreement: string): string =>
  `${agreement
    .replace(SIGNATURE_BLOCK, "")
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
