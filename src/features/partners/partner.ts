import { normalizeCode } from "@/features/partners/links";
import { personName } from "@/features/people/types";

export const PARTNER_STATUSES = [
  "applied",
  "approved",
  "paused",
  "removed",
] as const;

export type PartnerStatus = (typeof PARTNER_STATUSES)[number];

export const PARTNER_STATUS_LABELS: Record<string, string> = {
  applied: "Applied",
  approved: "Active",
  paused: "Paused",
  removed: "Removed",
};

export const TAX_FORM_STATUSES = ["missing", "requested", "received"] as const;

export const TAX_FORM_LABELS: Record<string, string> = {
  missing: "Not received",
  requested: "Requested",
  received: "Received",
};

/** A partner's name: their contact, else their company */
export const partnerDisplayName = ({
  person,
  company,
}: {
  person?: { firstName?: string | null; lastName?: string | null } | null;
  company?: { name?: string | null } | null;
}): string =>
  (person && personName(person)) || company?.name?.trim() || "Unnamed partner";

const DAY_MS = 86_400_000;

/** A `YYYY-MM-DD` date moved by whole days */
const addDays = (key: string, days: number) =>
  new Date(Date.parse(`${key}T00:00:00.000Z`) + days * DAY_MS)
    .toISOString()
    .slice(0, 10);

/** Today's local calendar date as `YYYY-MM-DD` */
export const todayKey = (date = new Date()) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

/**
 * The end date for a partner removed today: sales from today on stop counting.
 * The end must come after the start, so a partner who starts today or later
 * ends the day after their start
 */
export const removalEndDate = (startedOn: string, today: string): string =>
  today > startedOn ? today : addDays(startedOn, 1);

/** Buyer ids typed as a list (commas, spaces, or lines), without repeats */
export const parseBuyerIds = (text: string): string[] => [
  ...new Set(
    text
      .split(/[\s,]+/)
      .map((id) => id.trim())
      .filter(Boolean),
  ),
];

/** A typed percent ("15") as the API's rate fraction ("0.1500"), or null */
export const percentToRate = (percent: string): string | null => {
  if (!percent.trim()) return null;
  const value = Number(percent);
  if (!Number.isFinite(value)) return null;

  return (value / 100).toFixed(4);
};

/** A rate fraction ("0.1500") as a percent to edit ("15") */
export const rateToPercent = (
  rate: string | number | null | undefined,
): string =>
  rate == null || rate === ""
    ? ""
    : String(Math.round(Number(rate) * 10_000) / 100);

/** A `YYYY-MM-DD` date for a GraphQL `Date` input */
export const dateInput = (key: string) => new Date(`${key}T00:00:00.000Z`);

/** The add and edit partner form, as typed */
export interface PartnerDraft {
  /** Pick a contact, or create one with the partner */
  contactMode: "existing" | "new";
  personId: string;
  firstName: string;
  lastName: string;
  email: string;
  /** Their first code (adding only; codes are managed on their page after) */
  code: string;
  startedOn: string;
  endedOn: string;
  status: string;
  payoutMethod: string;
  taxFormStatus: string;
  /** A custom deal's rate in percent, or empty for the program's rate */
  customRatePercent: string;
  ownBuyerIds: string;
  notes: string;
  /** When they signed the partner agreement, or empty when not yet */
  agreementSignedOn: string;
}

export const emptyPartnerDraft = (today: string): PartnerDraft => ({
  contactMode: "existing",
  personId: "",
  firstName: "",
  lastName: "",
  email: "",
  code: "",
  startedOn: today,
  endedOn: "",
  status: "approved",
  payoutMethod: "",
  taxFormStatus: "missing",
  customRatePercent: "",
  ownBuyerIds: "",
  notes: "",
  agreementSignedOn: "",
});

const isDateKey = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value);

/** What to fix before saving a partner, in plain words, or null */
export const validatePartnerDraft = (
  draft: PartnerDraft,
  {
    mode,
    takenCodes = new Set(),
    partnerPersonIds = new Set(),
  }: {
    mode: "create" | "edit";
    /** Codes already used in the workspace */
    takenCodes?: ReadonlySet<string>;
    /** Contacts already partners in the program */
    partnerPersonIds?: ReadonlySet<string>;
  },
): string | null => {
  if (mode === "create") {
    if (draft.contactMode === "existing") {
      if (!draft.personId) return "Choose a contact";
      if (partnerPersonIds.has(draft.personId)) {
        return "This contact is already a partner";
      }
    } else if (!draft.firstName.trim()) {
      return "Enter the contact's first name";
    }

    const { code, error } = normalizeCode(draft.code);
    if (error) return error;
    if (takenCodes.has(code)) return `The code ${code} is already in use`;
  }

  if (!isDateKey(draft.startedOn)) return "Choose a start date";

  if (
    draft.endedOn &&
    (!isDateKey(draft.endedOn) || draft.endedOn <= draft.startedOn)
  ) {
    return "The end date must be after the start date";
  }

  if (draft.agreementSignedOn && !isDateKey(draft.agreementSignedOn)) {
    return "Choose the date the agreement was signed";
  }

  if (draft.customRatePercent.trim()) {
    const rate = Number(draft.customRatePercent);
    if (!(rate > 0 && rate <= 100)) {
      return "Enter a custom rate above 0% and at most 100%";
    }
  }

  return null;
};

/** The partner's own fields as the API stores them (no contact, no code) */
export const partnerFields = (draft: PartnerDraft) => ({
  startedOn: dateInput(draft.startedOn),
  payoutMethod: draft.payoutMethod.trim() || null,
  taxFormStatus: draft.taxFormStatus,
  ownBuyerIds: parseBuyerIds(draft.ownBuyerIds),
  notes: draft.notes.trim() || null,
});

/**
 * When the partner signed their agreement, as the API stores it. Only owners
 * and admins may write it (it unlocks emailing and paying the partner), so
 * nothing is sent for anyone else
 */
export const agreementFields = (
  draft: Pick<PartnerDraft, "agreementSignedOn">,
  canManage: boolean,
): { agreementSignedOn?: Date | null } =>
  canManage
    ? {
        agreementSignedOn: draft.agreementSignedOn
          ? dateInput(draft.agreementSignedOn)
          : null,
      }
    : {};

/** What keeps a partner from emails and payments */
export type PartnerBlock = "agreement" | "tax_form";

/**
 * What keeps a partner from being paid: no signed agreement (which also
 * stops every email to them) or no tax form
 */
export const partnerBlocks = ({
  agreementSignedOn,
  taxFormStatus,
}: {
  agreementSignedOn: string | null;
  taxFormStatus: string;
}): PartnerBlock[] => [
  ...(agreementSignedOn ? [] : (["agreement"] as const)),
  ...(taxFormStatus === "received" ? [] : (["tax_form"] as const)),
];

/**
 * The partner's codes that orders used: kept to credit those orders, so they
 * can be switched off but never deleted. An order points at its code, or
 * carries the code's text when the code row was replaced
 */
export const usedCodeIds = (
  codes: { rowId: string; code: string }[],
  conversions: { referralCodeId: string | null; code: string }[],
): Set<string> => {
  const ids = new Set(conversions.map((c) => c.referralCodeId));
  const texts = new Set(conversions.map((c) => c.code.toUpperCase()));

  return new Set(
    codes
      .filter((c) => ids.has(c.rowId) || texts.has(c.code))
      .map((c) => c.rowId),
  );
};

/** A saved partner (and their custom deal, if any) back in the form */
export const partnerDraftFromRecord = (
  partner: {
    status: string;
    startedOn: string;
    endedOn: string | null;
    payoutMethod: string | null;
    taxFormStatus: string;
    ownBuyerIds: (string | null)[];
    notes: string | null;
    agreementSignedOn?: string | null;
  },
  customRate: string | null | undefined,
): PartnerDraft => ({
  ...emptyPartnerDraft(partner.startedOn),
  status: partner.status,
  endedOn: partner.endedOn ?? "",
  payoutMethod: partner.payoutMethod ?? "",
  taxFormStatus: partner.taxFormStatus,
  customRatePercent: rateToPercent(customRate),
  ownBuyerIds: partner.ownBuyerIds.filter(Boolean).join(", "),
  notes: partner.notes ?? "",
  agreementSignedOn: partner.agreementSignedOn ?? "",
});

export const REVIEW_REASON_LABELS: Record<string, string> = {
  adjusted: "Order total adjusted",
  cancelled: "Order cancelled",
  refunded: "Refunded",
  self_referral: "Their own order",
  currency: "Different currency",
  partner_paused: "Partner paused",
};

export const REVERSAL_REASON_LABELS: Record<string, string> = {
  refund: "refunded",
  adjusted: "order adjusted",
  fraud: "fraud",
  self_referral: "their own order",
  other: "other",
};

/** A file name for a partner's agreement, e.g. `partner-agreement-jane-doe.md` */
export const agreementFileName = (partnerName: string) =>
  `partner-agreement-${
    partnerName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "partner"
  }.md`;
