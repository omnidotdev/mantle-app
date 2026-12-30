/** The guide settings of a program, as typed */
export interface GuideDraft {
  /**
   * The brand's own site, for page links on an Etsy program (its pages read
   * `?partner=CODE`). Halo and link programs use their storefront or link site
   */
  guideSite: string;
  /** Brand color of the guide and dashboard, e.g. #7c1f4c */
  guideAccent: string;
  /** PNG logo as a data address */
  guideLogo: string;
  /** Example pages, one per line as `Label | /path` */
  guidePages: string;
  /** Extra lines under the page links, one per line */
  guideNotes: string;
  /** Posting rules of the brand's own, one per line, after Mantle's */
  guidePosting: string;
}

type GuideRecord = { [K in keyof GuideDraft]?: string | null };

/** What the API accepts */
const MAX_LOGO = 150_000;
const MAX_LIST = 2_000;
const MAX_POSTING = 4_000;

const LOGO_PREFIX = "data:image/png;base64,";

/** Guide settings of a saved program (or none), back in the form */
export const guideDraftOf = (record: GuideRecord = {}): GuideDraft => ({
  guideSite: record.guideSite ?? "",
  guideAccent: record.guideAccent ?? "",
  guideLogo: record.guideLogo ?? "",
  guidePages: record.guidePages ?? "",
  guideNotes: record.guideNotes ?? "",
  guidePosting: record.guidePosting ?? "",
});

const siteOf = (value: string) =>
  value.trim().toLowerCase().replace(/\/+$/, "");

const linesOf = (value: string) =>
  value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

/** What to fix in the guide settings, in plain words, or null */
export const validateGuideDraft = (draft: GuideDraft): string | null => {
  const site = siteOf(draft.guideSite);
  if (site && !/^https:\/\/[a-z0-9.-]+[a-z0-9]$/.test(site))
    return "Enter the guide's site as https://, e.g. https://example.com";

  const accent = draft.guideAccent.trim();
  if (accent && !/^#[0-9a-f]{6}$/i.test(accent))
    return "Enter the guide's color as # and six digits, e.g. #7c1f4c";

  const badPage = linesOf(draft.guidePages).find(
    (line) => !/^[^|]*[^|\s][^|]*\|\s*\/[^|]*$/.test(line),
  );
  if (badPage)
    return `Write each example page as "Label | /path". This one isn't: ${badPage}`;

  if (
    draft.guidePages.length > MAX_LIST ||
    draft.guideNotes.length > MAX_LIST ||
    draft.guidePosting.length > MAX_POSTING
  )
    return "The guide's text is too long. Shorten it and try again";

  return null;
};

/** The guide settings as the API stores them */
export const guideInput = (draft: GuideDraft) => ({
  guideSite: siteOf(draft.guideSite) || null,
  guideAccent: draft.guideAccent.trim().toLowerCase() || null,
  guideLogo: draft.guideLogo || null,
  guidePages: linesOf(draft.guidePages).join("\n") || null,
  guideNotes: linesOf(draft.guideNotes).join("\n") || null,
  guidePosting: linesOf(draft.guidePosting).join("\n") || null,
});

/** A chosen logo as the data address the API stores, or why it can't be used */
export const readGuideLogo = async (
  file: Blob,
): Promise<{ logo: string } | { error: string }> => {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const isPng = [0x89, 0x50, 0x4e, 0x47].every((byte, i) => bytes[i] === byte);
  if (!isPng) return { error: "Choose a PNG image" };
  if (LOGO_PREFIX.length + Math.ceil(bytes.length / 3) * 4 > MAX_LOGO)
    return { error: "That image is too large. Use a PNG under 100 KB" };

  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);

  return { logo: `${LOGO_PREFIX}${btoa(binary)}` };
};

/** A PDF the API returned as base64, ready to save */
export const guideFile = (base64: string): Blob =>
  new Blob([Uint8Array.from(atob(base64), (c) => c.charCodeAt(0))], {
    type: "application/pdf",
  });

/** A guide's file name, e.g. `partner-guide-audrey.pdf` */
export const guideFileName = (code: string | null | undefined) =>
  `partner-guide${code ? `-${code.toLowerCase()}` : ""}.pdf`;

/**
 * The code a partner shares now: the newest one live, as their guide and
 * welcome use it. Older codes keep earning beside it
 */
export const currentCode = <
  T extends {
    active: boolean;
    etsyCouponPending: boolean;
    createdAt?: string | null;
  },
>(
  codes: readonly T[],
): T | null =>
  codes
    .filter((c) => c.active && !c.etsyCouponPending)
    .sort((a, b) =>
      String(b.createdAt ?? "").localeCompare(String(a.createdAt ?? "")),
    )[0] ?? null;
