import { GraphQLError } from "graphql";
import { ClientError } from "graphql-request";
import Papa from "papaparse";

import {
  INVOICE_NOTES,
  createDemoDb,
  demoImportStatus,
  localDateKey,
  nextId,
} from "@/features/demo/fixtures";
import { formatCurrency, formatDate } from "@/features/invoices/types/invoice";
import { shortCompanyName } from "@/features/partners/agreement";
import { codeChannel } from "@/features/partners/codeChannel";
import { formatRate } from "@/features/partners/levels";
import { normalizeCode } from "@/features/partners/links";
import { splitsCommissionProblem } from "@/features/partners/payouts";
import {
  LINK_MONTHS_REQUIRED,
  needsRecurringMonths,
} from "@/features/partners/program";
import {
  customDeal,
  followsDefault,
  noticeDate,
  scopeRules,
  toRuleView,
} from "@/features/partners/rules";

import type { DemoDb, Row } from "@/features/demo/fixtures";
import type { RuleView } from "@/features/partners/rules";

/**
 * In-memory GraphQL resolver for the public demo. `graphqlFetch` hands it each
 * operation while the demo is open; it answers by operation name from the
 * sample data and applies mutations to that data, so the real screens and
 * flows work without an API. State lives in this module, so a reload starts
 * the sample workspace fresh
 */

type Vars = Record<string, unknown>;

type Table = keyof DemoDb;

let db: DemoDb | null = null;

const getDb = () => {
  db ??= createDemoDb();

  return db;
};

let importStatus: ReturnType<typeof demoImportStatus> | null = null;

/** The sample shop's import status, moved on by imports until a reload */
const getImportStatus = () => {
  importStatus ??= demoImportStatus();

  return importStatus;
};

const nodes = <T>(list: T[]) => ({ nodes: list });

const nowIso = () => new Date().toISOString();

/** Calendar date columns; every other date value is a timestamp */
const DATE_COLUMNS = new Set([
  "issueDate",
  "dueDate",
  "paidAt",
  "validUntil",
  "startedOn",
  "endedOn",
  "occurredOn",
  "paidOn",
  "holdUntil",
  "pausedOn",
  "agreementSignedOn",
  "onboardingSentOn",
  "welcomeSentOn",
  "dispatchHeldOn",
  "effectiveOn",
]);

/**
 * Normalize mutation input the way the wire would: drop `undefined`, and turn
 * `Date` values into the strings the API returns for that column
 */
const normalize = (input: Record<string, unknown>) => {
  const out: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(input)) {
    if (value === undefined) continue;

    if (value instanceof Date) {
      out[key] = DATE_COLUMNS.has(key)
        ? value.toISOString().slice(0, 10)
        : value.toISOString();
      continue;
    }

    out[key] =
      DATE_COLUMNS.has(key) && typeof value === "string" && value.length > 10
        ? value.slice(0, 10)
        : value;
  }

  return out;
};

/** Every column a screen reads, so a newly created row is complete */
const COLUMNS: Record<Table, string[]> = {
  companies: [
    "organizationId",
    "name",
    "website",
    "industry",
    "phone",
    "email",
    "addressLine1",
    "addressLine2",
    "city",
    "state",
    "postalCode",
    "country",
    "notes",
    "customFields",
  ],
  people: [
    "organizationId",
    "firstName",
    "middleName",
    "lastName",
    "emails",
    "phone",
    "internal",
    "emailConsent",
    "avatarUrl",
    "tags",
    "notes",
    "customFields",
  ],
  companyMembers: ["companyId", "personId", "title", "isPrimary"],
  invoices: [
    "organizationId",
    "invoiceNumber",
    "companyId",
    "contactId",
    "billTo",
    "status",
    "issueDate",
    "dueDate",
    "notes",
    "subtotal",
    "taxRate",
    "taxAmount",
    "total",
    "currency",
    "paidAt",
    "paymentReference",
    "paymentLinkUrl",
  ],
  invoiceLineItems: [
    "invoiceId",
    "productId",
    "description",
    "quantity",
    "unitPrice",
    "amount",
    "sortOrder",
  ],
  payments: ["invoiceId", "amount", "paidAt", "reference", "method"],
  quotes: [
    "organizationId",
    "quoteNumber",
    "companyId",
    "contactId",
    "clientName",
    "clientEmail",
    "additionalItemsLabel",
    "title",
    "description",
    "status",
    "validUntil",
    "projectType",
    "timeRange",
    "terms",
    "additionalTerms",
    "notes",
    "subtotal",
    "taxRate",
    "taxAmount",
    "total",
    "currency",
    "convertedInvoiceId",
  ],
  quoteLineItems: [
    "quoteId",
    "productId",
    "description",
    "subtitle",
    "quantity",
    "unitPrice",
    "amount",
    "pricingType",
    "estimatedHours",
    "hourlyRate",
    "weeklyCapHours",
    "monthlyCapHours",
    "maxCapHours",
    "minimumBillingMinutes",
    "royaltyPercentage",
    "royaltyTimeframe",
    "royaltyTimeframeUnit",
    "royaltyThreshold",
    "royaltyBuyoutAmount",
    "sortOrder",
    "deliverables",
    "acceptanceCriteria",
  ],
  products: [
    "organizationId",
    "name",
    "description",
    "sku",
    "unitPrice",
    "currentQuantity",
    "lowStockThreshold",
    "isActive",
    "collections",
  ],
  inventoryAdjustments: [
    "productId",
    "quantityChange",
    "reason",
    "referenceId",
  ],
  organizationSettings: [
    "organizationId",
    "accentColor",
    "companyName",
    "contactName",
    "contactTitle",
    "signerTitle",
    "stateOfFormation",
    "entityType",
    "privacyUrl",
    "timezone",
    "email",
    "phone",
    "website",
    "addressLine1",
    "addressLine2",
    "city",
    "state",
    "postalCode",
    "country",
    "logoUrl",
    "registrationState",
    "hiddenFields",
  ],
  documentNumberingConfigs: [
    "organizationId",
    "companyId",
    "documentType",
    "globalPrefix",
    "prefix",
    "separator",
    "dateFormat",
    "idStrategy",
    "sequentialPadding",
    "randomLength",
    "nextSequentialNumber",
  ],
  creditTransactions: [
    "organizationId",
    "currency",
    "amount",
    "kind",
    "invoiceId",
    "paymentId",
    "note",
  ],
  customFields: [
    "organizationId",
    "entity",
    "label",
    "type",
    "options",
    "position",
  ],
  savedViews: ["organizationId", "entity", "name", "filters", "position"],
  emailCampaigns: [
    "organizationId",
    "name",
    "fromAddress",
    "replyTo",
    "subject",
    "html",
    "text",
    "status",
    "sentAt",
  ],
  emailRecipients: [
    "campaignId",
    "personId",
    "email",
    "variables",
    "status",
    "heraldMessageId",
    "error",
    "sentAt",
    "deliveredAt",
    "openedAt",
    "openCount",
    "clickedAt",
    "repliedAt",
  ],
  partnerPrograms: [
    "organizationId",
    "name",
    "status",
    "currency",
    "holdDays",
    "minimumPayout",
    "etsyShop",
    "buyerDiscountPercent",
    "terms",
    "partnerSenderEmail",
    "welcomeSubject",
    "welcomeMessage",
    "linkSite",
    "recurringMonths",
    "haloStoreId",
    "haloStoreUrl",
    "guideSite",
    "guideAccent",
    "guideLogo",
    "guidePages",
    "guideNotes",
    "guidePosting",
  ],
  commissionRules: [
    "organizationId",
    "programId",
    "partnerId",
    "kind",
    "rate",
    "levels",
    "effectiveOn",
  ],
  partners: [
    "organizationId",
    "programId",
    "personId",
    "companyId",
    "status",
    "startedOn",
    "endedOn",
    "payoutMethod",
    "taxFormStatus",
    "ownBuyerIds",
    "levelSales",
    "notes",
    "pausedOn",
    "pauseReason",
    "agreementSignedOn",
    "onboardingDocumentId",
    "onboardingSentOn",
    "welcomeSentOn",
    "dispatchHeldOn",
  ],
  referralCodes: [
    "organizationId",
    "partnerId",
    "code",
    "channel",
    "active",
    "etsyCouponOffAt",
    "etsyCouponPending",
    "lateUses",
  ],
  partnerApplications: [
    "organizationId",
    "programId",
    "name",
    "email",
    "channels",
    "audienceSize",
    "message",
    "source",
    "status",
    "partnerId",
    "reviewedAt",
    "reviewedBy",
  ],
  partnerCodeRequests: [
    "organizationId",
    "partnerId",
    "code",
    "status",
    "reviewedAt",
    "reviewedBy",
  ],
  conversions: [
    "organizationId",
    "programId",
    "partnerId",
    "referralCodeId",
    "code",
    "externalOrderId",
    "occurredOn",
    "baseAmount",
    "currency",
    "state",
    "reviewReason",
  ],
  commissions: [
    "organizationId",
    "conversionId",
    "partnerId",
    "amount",
    "rate",
    "currency",
    "status",
    "holdUntil",
    "payoutId",
    "reversalReason",
  ],
  payouts: [
    "organizationId",
    "partnerId",
    "amount",
    "currency",
    "paidOn",
    "method",
    "reference",
    "note",
    "origin",
    "statementSentAt",
    "voidedAt",
    "voidReason",
  ],
};

/** Defaults the database would fill in on insert */
const DEFAULTS: Partial<Record<Table, Record<string, unknown>>> = {
  people: {
    emails: [],
    tags: [],
    internal: false,
    emailConsent: false,
    customFields: {},
  },
  companies: { customFields: {} },
  invoices: { status: "draft", currency: "USD", taxAmount: "0.00" },
  quotes: { status: "draft", currency: "USD", additionalTerms: [] },
  quoteLineItems: { deliverables: [], acceptanceCriteria: [] },
  products: { currentQuantity: 0, isActive: true },
  companyMembers: { isPrimary: false },
  documentNumberingConfigs: { nextSequentialNumber: 1 },
  emailCampaigns: { status: "draft", html: "", text: "" },
  emailRecipients: { status: "pending", variables: {}, openCount: 0 },
  partnerPrograms: {
    status: "active",
    currency: "USD",
    holdDays: 30,
    minimumPayout: "25.00",
    buyerDiscountPercent: 10,
  },
  commissionRules: { kind: "percent" },
  partners: {
    status: "approved",
    taxFormStatus: "missing",
    ownBuyerIds: [],
    levelSales: "0.00",
  },
  referralCodes: {
    channel: "etsy",
    active: true,
    etsyCouponPending: false,
    lateUses: {},
  },
  partnerApplications: { status: "new", channels: [] },
  partnerCodeRequests: { status: "new" },
};

const ID_PREFIX: Record<Table, string> = {
  companies: "c0a1",
  people: "b0e1",
  companyMembers: "a0e1",
  invoices: "10e1",
  invoiceLineItems: "11e1",
  payments: "12e1",
  quotes: "20e1",
  quoteLineItems: "21e1",
  products: "30e1",
  inventoryAdjustments: "31e1",
  organizationSettings: "40e1",
  documentNumberingConfigs: "50e1",
  creditTransactions: "60e1",
  customFields: "cf01",
  savedViews: "5a01",
  emailCampaigns: "e0c1",
  emailRecipients: "e0d1",
  partnerPrograms: "70e1",
  commissionRules: "71e1",
  partners: "72e1",
  referralCodes: "73e1",
  partnerApplications: "77e1",
  partnerCodeRequests: "78e1",
  conversions: "74e1",
  commissions: "75e1",
  payouts: "76e1",
};

const insert = (table: Table, input: Record<string, unknown>): Row => {
  const blank = Object.fromEntries(
    COLUMNS[table].map((column) => [column, null]),
  );
  const now = nowIso();
  const row: Row = {
    ...blank,
    ...DEFAULTS[table],
    ...normalize(input),
    rowId: nextId(ID_PREFIX[table]),
    createdAt: now,
    updatedAt: now,
  };
  getDb()[table].push(row);

  return row;
};

const find = (table: Table, rowId: unknown) =>
  getDb()[table].find((row) => row.rowId === rowId);

const update = (table: Table, rowId: unknown, patch: unknown): Row => {
  const row = find(table, rowId);
  if (!row) throw new Error("Record not found");

  Object.assign(row, normalize((patch ?? {}) as Record<string, unknown>), {
    updatedAt: nowIso(),
  });

  return row;
};

const remove = (table: Table, rowId: unknown) => {
  const rows = getDb()[table];
  const index = rows.findIndex((row) => row.rowId === rowId);
  if (index === -1) throw new Error("Record not found");

  rows.splice(index, 1);
};

/** Drop child rows whose parent was deleted (the database cascades) */
const cascade = (table: Table, column: string, rowId: unknown) => {
  getDb()[table] = getDb()[table].filter((row) => row[column] !== rowId);
};

/** Clear references to a deleted row (the database sets them null) */
const detach = (table: Table, column: string, rowId: unknown) => {
  for (const row of getDb()[table]) {
    if (row[column] === rowId) row[column] = null;
  }
};

const companyRef = (companyId: unknown) => {
  const company = find("companies", companyId);

  return company ? { rowId: company.rowId, name: company.name } : null;
};

const personRef = (personId: unknown) => {
  const person = find("people", personId);

  return person
    ? {
        rowId: person.rowId,
        firstName: person.firstName,
        lastName: person.lastName,
      }
    : null;
};

const bySortOrder = (a: Row, b: Row) =>
  Number(a.sortOrder ?? 0) - Number(b.sortOrder ?? 0);

const invoiceView = (invoice: Row) => ({
  ...invoice,
  company: companyRef(invoice.companyId),
  contact: personRef(invoice.contactId),
  invoiceLineItems: nodes(
    getDb()
      .invoiceLineItems.filter((item) => item.invoiceId === invoice.rowId)
      .sort(bySortOrder),
  ),
  payments: nodes(
    getDb().payments.filter((payment) => payment.invoiceId === invoice.rowId),
  ),
});

const quoteView = (quote: Row) => ({
  ...quote,
  company: companyRef(quote.companyId),
  contact: personRef(quote.contactId),
  quoteLineItems: nodes(
    getDb()
      .quoteLineItems.filter((item) => item.quoteId === quote.rowId)
      .sort(bySortOrder),
  ),
});

const campaignRecipients = (campaignId: unknown) =>
  getDb().emailRecipients.filter((row) => row.campaignId === campaignId);

const campaignView = (campaign: Row) => ({
  ...campaign,
  emailRecipientsByCampaignId: nodes(campaignRecipients(campaign.rowId)),
});

/** The demo workspace sends from its own domain; nothing leaves the browser */
const DEMO_EMAIL_SENDING = {
  connected: true,
  domains: ["basaltstudio.co"],
  contactsLinked: true,
};

/**
 * The workspace's modules as the API lists them. Core modules are always on;
 * the demo has no Settings page, so its sample workspace starts with
 * Partners on
 */
const DEMO_MODULES = [
  ["people", "People", "core"],
  ["invoices", "Invoices", "core"],
  ["quotes", "Quotes & Contracts", "core"],
  ["inventory", "Inventory", "core"],
  ["campaigns", "Campaigns", "core"],
  ["partners", "Partners", "optional"],
] as const;

// Optional modules turned on, kept until a reload like the data
const demoEnabledModules = new Set<string>(["partners"]);

const demoModule = ([id, label, mode]: (typeof DEMO_MODULES)[number]) => ({
  id,
  label,
  mode,
  enabled: mode === "core" || demoEnabledModules.has(id),
  available: true,
  unavailableReason: null,
});

/** A blank in an agreement, e.g. [CODE]; a markdown link's text is not one */
const AGREEMENT_BLANK = /\[[A-Z0-9][A-Z0-9 ]*\](?!\()/g;

/**
 * The sample partner's agreement filled in the way the API fills it (the
 * workspace settings, the program and the partner), with the blanks left
 */
const demoAgreementDraft = (partner: Row) => {
  const db = getDb();
  const program = db.partnerPrograms.find(
    (row) => row.rowId === partner.programId,
  );
  const terms = typeof program?.terms === "string" ? program.terms : "";
  if (!program || !terms.trim()) return null;

  const settings = db.organizationSettings[0] ?? {};
  const text = (value: unknown) =>
    typeof value === "string" && value.trim() ? value.trim() : null;
  const company = text(settings.companyName);
  const brand = (company && shortCompanyName(company)) || text(program.name);
  const shop = text(program.etsyShop)?.toLowerCase() ?? null;
  const code =
    text(
      db.referralCodes.find(
        (row) => row.partnerId === partner.rowId && row.active,
      )?.code,
    ) ?? null;
  const person = db.people.find((row) => row.rowId === partner.personId);
  const name = [person?.firstName, person?.middleName, person?.lastName]
    .map(text)
    .filter(Boolean)
    .join(" ");
  const views = demoRuleViews(program.rowId);
  const today = localDateKey();
  const own = customDeal(
    scopeRules(
      views.filter((rule) => rule.partnerId === partner.rowId),
      today,
    ).current,
  );
  const rule =
    own ??
    scopeRules(
      views.filter((rule) => !rule.partnerId),
      today,
      { coversEarlier: true },
    ).current;
  const discount =
    program.buyerDiscountPercent == null
      ? null
      : String(program.buyerDiscountPercent);
  const minimum = Number(program.minimumPayout ?? 0);

  const values: Record<string, string | null> = {
    "[BRAND]": brand,
    "[COMPANY NAME]": company,
    "[STATE OF FORMATION]": text(settings.stateOfFormation),
    "[ENTITY TYPE]": text(settings.entityType),
    "[PARTNER NAME]": name || null,
    "[START DATE]": text(partner.startedOn)
      ? formatDate(String(partner.startedOn))
      : null,
    "[CODE]": code,
    "[DISCOUNT]": discount && `${discount}%`,
    "[SHOP]": brand && `the ${brand}${shop ? " Etsy" : ""} shop`,
    "[LINK]":
      shop && code ? `\`https://${shop}.etsy.com?coupon=${code}\`` : null,
    "[RATE]": rule?.rate
      ? formatRate(rule.rate)
      : rule?.levels?.[0]
        ? `${formatRate(rule.levels[0].rate)} and up`
        : null,
    "[HOLD DAYS]": program.holdDays == null ? null : String(program.holdDays),
    "[PAYMENT METHOD]": text(partner.payoutMethod),
    "[MINIMUM]": Number.isInteger(minimum)
      ? `$${minimum}`
      : formatCurrency(minimum.toFixed(2)),
    "[PRIVACY URL]": text(settings.privacyUrl),
    "[VERSION]": program.termsVersionDate
      ? `${program.termsVersion} (${formatDate(String(program.termsVersionDate))})`
      : null,
    "[SIGNER]": text(settings.contactName)
      ? [text(settings.contactName), text(settings.signerTitle)]
          .filter(Boolean)
          .join(", ")
      : null,
    "[SIGNER NAME]": text(settings.contactName),
    "[SIGNER TITLE]": text(settings.signerTitle),
    "[10]": discount,
  };
  const filled = Object.entries(values).reduce(
    (acc, [blank, value]) => (value ? acc.replaceAll(blank, value) : acc),
    terms,
  );

  return {
    text: filled,
    blanks: [...new Set(filled.match(AGREEMENT_BLANK) ?? [])],
  };
};

const partnerView = (partner: Row) => ({
  ...partner,
  agreementDraft: demoAgreementDraft(partner),
  person: personRef(partner.personId),
  company: companyRef(partner.companyId),
  referralCodes: nodes(
    getDb().referralCodes.filter((code) => code.partnerId === partner.rowId),
  ),
});

const cents = (value: unknown) => Math.round(Number(value ?? 0) * 100);

const dollars = (amountCents: number) => (amountCents / 100).toFixed(2);

/**
 * Each partner's balance, the way the API works it out: earned is approved
 * and paid commissions, paid is payments not voided, and the sample program
 * pays one rate (a partner's own rule overrides it)
 */
const partnerStatements = (programId: unknown) => {
  const { partnerPrograms, partners, conversions } = getDb();
  const program = partnerPrograms.find((row) => row.rowId === programId);
  const today = localDateKey();

  return partners
    .filter((partner) => partner.programId === programId)
    .map((partner) => {
      const mine = <T extends Row>(rows: T[]) =>
        rows.filter((row) => row.partnerId === partner.rowId);
      const counted = mine(conversions).filter((c) => c.state === "counted");
      const commissions = mine(getDb().commissions);
      const pending = commissions.filter((c) => c.status === "pending");
      const sum = (rows: Row[], key: string) =>
        rows.reduce((total, row) => total + cents(row[key]), 0);
      const earned = sum(
        commissions.filter(
          (c) => c.status === "approved" || c.status === "paid",
        ),
        "amount",
      );
      const paid = sum(
        mine(getDb().payouts).filter((p) => !p.voidedAt),
        "amount",
      );
      // Paid commissions reversed later net against the next payment; a
      // removed partner's negative balance is written off
      const clawedBack = sum(
        commissions.filter((c) => c.status === "reversed" && c.payoutId),
        "amount",
      );
      const balance = earned - paid;
      const removed = partner.status === "removed";
      const writtenOff = removed && balance < 0 ? -balance : 0;
      const owed = balance + writtenOff;
      const reviewCount = mine(conversions).filter(
        (c) => c.state === "review",
      ).length;
      // Once an ended partner's last hold clears, the rest is paid even
      // below the minimum (the end date is their last day of sales)
      const ended =
        removed || (!!partner.endedOn && String(partner.endedOn) < today);
      const finalPayment =
        ended && owed > 0 && pending.length === 0 && reviewCount === 0;
      const person = personRef(partner.personId);

      return {
        partnerId: partner.rowId,
        partnerName: person
          ? `${person.firstName} ${person.lastName ?? ""}`.trim()
          : "",
        lifetimeSales: dollars(sum(counted, "baseAmount")),
        levelSales: String(partner.levelSales ?? "0.00"),
        currentRate: partnerRate(programId, partner.rowId, today).toFixed(4),
        earned: dollars(earned),
        paid: dollars(paid),
        owed: dollars(owed),
        clawedBack: dollars(clawedBack),
        writtenOff: dollars(writtenOff),
        payNow:
          (owed > 0 && owed >= cents(program?.minimumPayout)) || finalPayment,
        finalPayment,
        pendingCount: pending.length,
        pendingAmount: dollars(sum(pending, "amount")),
        dueCount: pending.filter((c) => String(c.holdUntil) <= today).length,
        reviewCount,
        conversionCount: counted.length,
      };
    });
};

/**
 * Codes to create in Etsy or Halo, Etsy coupons and Halo discount codes to
 * turn off, and codes used after they stopped earning, the way the API lists
 * them: each under the channel it really lives on, and a referral link's
 * code never
 */
const partnerCodeAlerts = () => {
  const { referralCodes, partnerPrograms } = getDb();
  const today = localDateKey();
  const partnerOf = (code: Row) => find("partners", code.partnerId);
  const channelOf = (code: Row) => {
    const partner = partnerOf(code);
    const program = partnerPrograms.find((p) => p.rowId === partner?.programId);
    return codeChannel(code.channel as string | null, {
      etsyShop: program?.etsyShop as string | null | undefined,
      haloStoreId: program?.haloStoreId as string | null | undefined,
      linkSite: program?.linkSite as string | null | undefined,
    });
  };
  const listedCodes = referralCodes.flatMap((code) => {
    const channel = channelOf(code);
    return channel === "link" ? [] : [{ code, channel }];
  });

  const couponsToCreate = listedCodes.flatMap(({ code, channel }) =>
    code.etsyCouponPending && code.active
      ? [
          {
            referralCodeId: code.rowId,
            code: code.code,
            channel,
            partnerId: code.partnerId,
            partnerName: demoPartnerName(code.partnerId),
          },
        ]
      : [],
  );

  const couponsToTurnOff = listedCodes.flatMap(({ code, channel }) => {
    const partner = partnerOf(code);
    if (!partner || code.etsyCouponOffAt) return [];

    const reason = !code.active
      ? "code_off"
      : partner.status === "removed"
        ? "partner_removed"
        : partner.status === "paused"
          ? "partner_paused"
          : partner.endedOn && String(partner.endedOn) < today
            ? "partner_ended"
            : null;

    return reason
      ? [
          {
            referralCodeId: code.rowId,
            code: code.code,
            channel,
            partnerId: partner.rowId,
            partnerName: demoPartnerName(partner.rowId),
            reason,
          },
        ]
      : [];
  });

  const codesUsedAfterEnd = listedCodes.flatMap(({ code, channel }) => {
    const days = Object.values((code.lateUses ?? {}) as Record<string, string>);
    const latestOn = days.sort().at(-1);
    const offOn = code.etsyCouponOffAt
      ? String(code.etsyCouponOffAt).slice(0, 10)
      : null;
    if (!latestOn || (offOn && latestOn < offOn)) return [];

    return [
      {
        referralCodeId: code.rowId,
        code: code.code,
        channel,
        partnerId: code.partnerId,
        partnerName: demoPartnerName(code.partnerId),
        orders: days.length,
        latestOn,
      },
    ];
  });

  return { couponsToCreate, couponsToTurnOff, codesUsedAfterEnd };
};

/**
 * A refusal shaped like the API's, so the screens show the same plain message
 * for its code
 */
const demoError = (message: string, code: string) =>
  new ClientError(
    {
      status: 200,
      headers: new Headers(),
      body: "",
      errors: [new GraphQLError(message, { extensions: { code } })],
    },
    { query: "" },
  );

/** A program's commission rules as rule views */
const demoRuleViews = (programId: unknown): RuleView[] =>
  getDb()
    .commissionRules.filter((rule) => rule.programId === programId)
    .map((rule) =>
      toRuleView({
        rowId: String(rule.rowId),
        partnerId: rule.partnerId ? String(rule.partnerId) : null,
        rate: rule.rate == null ? null : String(rule.rate),
        levels: rule.levels,
        effectiveOn: rule.effectiveOn ? String(rule.effectiveOn) : null,
        createdAt: rule.createdAt ? String(rule.createdAt) : null,
      }),
    );

/**
 * The rule a partner earns under on a sale date, as the API picks it: their
 * own rule in force that day, else the program's default in force that day
 */
const demoRuleOn = (
  programId: unknown,
  partnerId: unknown,
  day: string,
): RuleView | null => {
  const views = demoRuleViews(programId);
  const own = scopeRules(
    views.filter((rule) => rule.partnerId === partnerId),
    day,
  ).current;
  if (own && !followsDefault(own)) return own;

  return scopeRules(
    views.filter((rule) => !rule.partnerId),
    day,
    { coversEarlier: true },
  ).current;
};

/** The rate a partner earns on a day: the rule in force (its first level) */
const partnerRate = (
  programId: unknown,
  partnerId: unknown,
  day: string = localDateKey(),
): number => {
  const rule = demoRuleOn(programId, partnerId, day);
  if (!rule) return 0;
  if (rule.rate != null) return Number(rule.rate);

  return Number(rule.levels?.[0]?.rate ?? 0);
};

/** `n` days after a `YYYY-MM-DD` date */
const daysAfter = (key: string, n: number) =>
  new Date(Date.parse(`${key}T00:00:00.000Z`) + n * 86_400_000)
    .toISOString()
    .slice(0, 10);

/** Etsy writes dates as MM/DD/YY or MM/DD/YYYY */
const etsyDate = (value: string) => {
  const iso = /^\d{4}-\d{2}-\d{2}/.exec(value);
  if (iso) return iso[0];

  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{2,4})/.exec(value);
  if (!m) throw demoError(`Unrecognized date "${value}"`, "INVALID_FILE");
  const [, mm = "", dd = "", yy = ""] = m;

  return `${yy.length === 2 ? `20${yy}` : yy}-${mm.padStart(2, "0")}-${dd.padStart(2, "0")}`;
};

const ETSY_COLUMNS = ["Sale Date", "Order ID", "Coupon Code", "Order Value"];

const etsyMoney = (value: string | undefined) =>
  Number((value ?? "").replace(/[^0-9.-]/g, "")) || 0;

/**
 * The Etsy import, as the API runs it: coded orders become conversions with
 * pending commissions, doubtful ones are held for review, and orders already
 * imported change nothing. Buyer columns are never read
 */
const importEtsyOrders = (vars: Vars) => {
  const { programId, files, dryRun } = input(vars) as {
    programId: string;
    files: string[];
    dryRun: boolean;
  };
  const program = find("partnerPrograms", programId);
  if (!program) throw demoError("Program not found", "NOT_FOUND");
  if (!files?.length)
    throw demoError("Add at least one Etsy Orders export", "INVALID_FILE");

  let parsedRows = 0;
  const orders = new Map<
    string,
    {
      id: string;
      date: string;
      code: string;
      base: number;
      adjusted: boolean;
      currency: string;
    }
  >();

  files.forEach((text, index) => {
    const rows = Papa.parse<Record<string, string>>(text.trim(), {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header) => header.trim(),
    }).data;
    const first = rows[0];
    const missing = first ? ETSY_COLUMNS.filter((c) => !(c in first)) : [];
    if (missing.length) {
      throw demoError(
        `${files.length > 1 ? `File ${index + 1}: ` : ""}Not an Etsy Orders export: missing ${missing.join(", ")}. Download Orders, not Order Items`,
        "INVALID_FILE",
      );
    }
    parsedRows += rows.length;

    for (const row of rows) {
      const id = row["Order ID"]?.trim();
      const code = row["Coupon Code"]?.trim().toUpperCase();
      if (!id || !code) continue;
      const total = etsyMoney(row["Order Total"]);
      const adjustedTotal = row["Adjusted Order Total"]?.trim();

      orders.set(id, {
        id,
        date: etsyDate(row["Sale Date"] ?? ""),
        code,
        base: Math.max(
          0,
          Math.round(
            (etsyMoney(row["Order Value"]) -
              etsyMoney(row["Discount Amount"])) *
              100,
          ),
        ),
        adjusted:
          !!adjustedTotal && Math.abs(etsyMoney(adjustedTotal) - total) > 0.005,
        currency: (row.Currency?.trim() || "USD").toUpperCase(),
      });
    }
  });

  const db = getDb();
  const programPartners = db.partners.filter((p) => p.programId === programId);
  const partnerIds = new Set<unknown>(programPartners.map((p) => p.rowId));
  const codes = new Map(
    db.referralCodes
      .filter((c) => partnerIds.has(c.partnerId))
      .map((c) => [String(c.code), c]),
  );
  const partnerName = (partnerId: unknown) => {
    const partner = find("partners", partnerId);
    const person = partner ? personRef(partner.personId) : null;

    return person ? `${person.firstName} ${person.lastName ?? ""}`.trim() : "";
  };

  const unmatched = new Map<string, number>();
  const review: Record<string, unknown>[] = [];
  const perPartner = new Map<
    string,
    { newCount: number; base: number; commission: number }
  >();
  let newConversions = 0;
  let unchangedConversions = 0;
  let beforeStart = 0;
  // Codes used after they stopped earning: switched off, or on or after the
  // partner's end date
  const late = new Map<Row, { orders: number; latestOn: string }>();

  for (const order of orders.values()) {
    const code = codes.get(order.code);
    if (!code) {
      unmatched.set(order.code, (unmatched.get(order.code) ?? 0) + 1);
      continue;
    }
    if (db.conversions.some((c) => c.externalOrderId === order.id)) {
      unchangedConversions++;
      continue;
    }

    const partner = find("partners", code.partnerId);
    if (!partner || order.date < String(partner.startedOn)) {
      beforeStart++;
      continue;
    }
    if (
      !code.active ||
      (partner.endedOn && order.date > String(partner.endedOn))
    ) {
      const uses = late.get(code) ?? { orders: 0, latestOn: order.date };
      uses.orders++;
      if (order.date > uses.latestOn) uses.latestOn = order.date;
      late.set(code, uses);
      if (!dryRun)
        code.lateUses = {
          ...((code.lateUses ?? {}) as Record<string, string>),
          [order.id]: order.date,
        };
      continue;
    }

    const reason =
      partner.pausedOn && order.date >= String(partner.pausedOn)
        ? "partner_paused"
        : order.adjusted
          ? "adjusted"
          : order.currency !== program.currency
            ? "currency"
            : null;
    const rate = partnerRate(programId, partner.rowId, order.date);
    const commission = reason ? 0 : Math.round(order.base * rate);
    const totals = perPartner.get(String(partner.rowId)) ?? {
      newCount: 0,
      base: 0,
      commission: 0,
    };
    totals.newCount++;
    if (!reason) {
      totals.base += order.base;
      totals.commission += commission;
    }
    perPartner.set(String(partner.rowId), totals);
    newConversions++;
    if (reason)
      review.push({
        externalOrderId: order.id,
        partnerId: partner.rowId,
        partnerName: partnerName(partner.rowId),
        reason,
      });

    if (dryRun) continue;

    const conversion = insert("conversions", {
      organizationId: program.organizationId,
      programId,
      partnerId: partner.rowId,
      referralCodeId: code.rowId,
      code: order.code,
      externalOrderId: order.id,
      occurredOn: order.date,
      baseAmount: dollars(order.base),
      currency: order.currency,
      state: reason ? "review" : "counted",
      reviewReason: reason,
    });
    if (!reason && rate > 0) {
      insert("commissions", {
        organizationId: program.organizationId,
        conversionId: conversion.rowId,
        partnerId: partner.rowId,
        amount: dollars(commission),
        rate: rate.toFixed(4),
        currency: program.currency,
        status: "pending",
        holdUntil: daysAfter(order.date, Number(program.holdDays ?? 0)),
      });
    }
  }

  const hasDefault = db.commissionRules.some(
    (r) => r.programId === programId && !r.partnerId,
  );

  if (!dryRun) {
    const status = getImportStatus();
    const latest = [...orders.values()]
      .map((o) => o.date)
      .sort()
      .at(-1);
    Object.assign(status, {
      lastImportAt: nowIso(),
      lastImportedOrderOn:
        latest && latest > String(status.lastImportedOrderOn ?? "")
          ? latest
          : status.lastImportedOrderOn,
      unimportedCouponOrders: 0,
    });
  }

  return {
    importEtsyPartnerOrders: {
      dryRun: !!dryRun,
      parsedRows,
      codedRows: orders.size,
      newConversions,
      updatedConversions: 0,
      unchangedConversions,
      beforeStart,
      usedAfterEnd: [...late].map(([code, uses]) => ({
        code: code.code,
        partnerId: code.partnerId,
        partnerName: partnerName(code.partnerId),
        orders: uses.orders,
        latestOn: uses.latestOn,
      })),
      otherProgramOrders: 0,
      refundedConversions: 0,
      reducedConversions: 0,
      unmatchedCodes: [...unmatched].map(([code, count]) => ({
        code,
        orders: count,
      })),
      review,
      perPartner: [...perPartner].map(([partnerId, t]) => ({
        partnerId,
        partnerName: partnerName(partnerId),
        newCount: t.newCount,
        newBase: dollars(t.base),
        newCommission: dollars(t.commission),
      })),
      verifiedAgainstSync: 0,
      missingCommissionRule:
        !hasDefault &&
        programPartners.some(
          (p) =>
            !db.commissionRules.some(
              (r) =>
                r.partnerId === p.rowId && (r.rate != null || r.levels != null),
            ),
        ),
    },
  };
};

/** Count or exclude an order held for review */
const resolveConversion = (vars: Vars) => {
  const { conversionId, decision, baseAmount } = input(vars);
  const conversion = find("conversions", conversionId);
  if (!conversion) throw demoError("Conversion not found", "NOT_FOUND");
  const program = find("partnerPrograms", conversion.programId);
  const commission = getDb().commissions.find(
    (c) => c.conversionId === conversion.rowId,
  );
  const now = nowIso();

  if (decision === "EXCLUDE") {
    Object.assign(conversion, {
      state: "excluded",
      decidedAt: now,
      updatedAt: now,
    });
    if (commission && commission.status !== "reversed")
      Object.assign(commission, {
        status: "reversed",
        reversalReason:
          conversion.reviewReason === "refunded" ? "refund" : "other",
        reversedAt: now,
        updatedAt: now,
      });

    return { resolvePartnerConversion: { conversion } };
  }

  const otherCurrency = conversion.currency !== program?.currency;
  if (otherCurrency && !baseAmount)
    throw demoError(
      `This order is in ${conversion.currency}. Enter its base amount in ${program?.currency} to count it`,
      "INVALID_AMOUNT",
    );

  // As the API: a partial refund on record leaves a base that may include
  // what was refunded, so the owner enters the base left
  const facts = (conversion.facts ?? {}) as { refunded?: number | null };
  if (
    conversion.state === "review" &&
    conversion.reviewReason === "refunded" &&
    (facts.refunded ?? 0) > 0 &&
    !baseAmount
  )
    throw demoError(
      "This sale was partly refunded. Enter the base left after the refund (the covered items or plan, without shipping or tax) to count it",
      "INVALID_AMOUNT",
    );

  const base = baseAmount ? cents(baseAmount) : cents(conversion.baseAmount);
  Object.assign(conversion, {
    state: "counted",
    baseAmount: dollars(base),
    currency: program?.currency ?? conversion.currency,
    decidedAt: now,
    updatedAt: now,
  });
  const rate = partnerRate(conversion.programId, conversion.partnerId);

  if (commission && commission.status === "reversed" && !commission.payoutId) {
    Object.assign(commission, {
      status: "pending",
      amount: dollars(Math.round(base * Number(commission.rate))),
      reversedAt: null,
      reversalReason: null,
      updatedAt: now,
    });
  } else if (!commission && rate > 0) {
    insert("commissions", {
      organizationId: conversion.organizationId,
      conversionId: conversion.rowId,
      partnerId: conversion.partnerId,
      amount: dollars(Math.round(base * rate)),
      rate: rate.toFixed(4),
      currency: conversion.currency,
      status: "pending",
      holdUntil: daysAfter(
        String(conversion.occurredOn),
        Number(program?.holdDays ?? 0),
      ),
    });
  }

  return { resolvePartnerConversion: { conversion } };
};

/** A partner's display name, from their contact */
const demoPartnerName = (partnerId: unknown) => {
  const partner = find("partners", partnerId);
  const person = partner ? personRef(partner.personId) : null;

  return person ? `${person.firstName} ${person.lastName ?? ""}`.trim() : "";
};

/** Mantle's welcome email, as the API gives it */
const DEMO_WELCOME = {
  subject: "Welcome to the [BRAND] partner program",
  message: `Hey [NAME]!

I'd love to have you as a [BRAND] partner.

Your code [CODE] gets your people [DISCOUNT] off anything in the shop, and you earn [RATE] of every order that uses it. Here's the link with the code already applied: [LINK]

You get paid monthly once you're past [MINIMUM] (each order waits [HOLD DAYS] days in case of returns).

I just sent you the agreement and a W-9 through a secure signing link. It takes a few minutes.

[SENDER]
[BRAND]`,
  blanks: [
    "[NAME]",
    "[FULL NAME]",
    "[CODE]",
    "[LINK]",
    "[DISCOUNT]",
    "[RATE]",
    "[MINIMUM]",
    "[HOLD DAYS]",
    "[BRAND]",
    "[SENDER]",
  ],
};

/**
 * Refuse a program whose partners share a link without recurring months, as
 * the API does (mantle-api `linkProgramMonthsRefusal`)
 */
const assertDemoLinkMonths = (program: Record<string, unknown>) => {
  const channels = {
    etsyShop: program.etsyShop as string | null | undefined,
    haloStoreId: program.haloStoreId as string | null | undefined,
    linkSite: program.linkSite as string | null | undefined,
  };
  const months = Number(program.recurringMonths ?? 0);
  if (needsRecurringMonths(channels) && !(months >= 1))
    throw demoError(LINK_MONTHS_REQUIRED, "RECURRING_MONTHS_REQUIRED");
};

/** A code typed in a request, normalized, or null when none was given */
const askedDemoCode = (value: unknown): string | null => {
  if (typeof value !== "string" || !value.trim()) return null;
  const typed = normalizeCode(value);
  if (typed.error) {
    throw demoError(
      "A code is 1 to 20 letters and digits, e.g. AUDREY.",
      "INVALID_CODE",
    );
  }

  return typed.code;
};

/**
 * A partner's active code, else a new one named after them (or the one
 * asked for). On an Etsy program a new code waits to be created in Etsy
 */
const ensureDemoCode = (
  partner: Row,
  name: string,
  asked: string | null,
): { code: string; pending: boolean } => {
  const db = getDb();
  const held = db.referralCodes.find(
    (row) => row.partnerId === partner.rowId && row.active,
  );
  if (held)
    return { code: String(held.code), pending: !!held.etsyCouponPending };

  const base = (
    name
      .split(/\s+/)[0]
      ?.toUpperCase()
      .replace(/[^A-Z0-9]/g, "") || "PARTNER"
  ).slice(0, 18);
  const taken = (candidate: string) =>
    db.referralCodes.some((row) => row.code === candidate);
  const candidates = asked
    ? [asked]
    : [base, ...Array.from({ length: 8 }, (_, i) => `${base}${i + 2}`)];

  const code = candidates.find((candidate) => !taken(candidate));
  if (!code) {
    throw demoError(
      asked
        ? `${asked} is already another partner's code. Choose another code`
        : "No code named after them is free. Choose a code of your own.",
      "CODE_TAKEN",
    );
  }

  const pending = !!find("partnerPrograms", partner.programId)?.etsyShop;
  insert("referralCodes", {
    organizationId: partner.organizationId,
    partnerId: partner.rowId,
    code,
    etsyCouponPending: pending,
  });

  return { code, pending };
};

/**
 * Send a partner's welcome and onboarding in the demo: nothing leaves the
 * browser, the partner is only marked the way a real send marks them
 */
const sendDemoDispatch = (partner: Row, code: string) => {
  const today = localDateKey();
  const onboardingSent = !(
    partner.agreementSignedOn || partner.onboardingDocumentId
  );
  const welcomeSent = !partner.welcomeSentOn;

  update("partners", partner.rowId, {
    ...(onboardingSent
      ? {
          onboardingDocumentId: `demo-${partner.rowId}`,
          onboardingSentOn: today,
        }
      : {}),
    ...(welcomeSent ? { welcomeSentOn: today } : {}),
    dispatchHeldOn: null,
  });

  return { status: "sent", code, welcomeSent, onboardingSent };
};

/**
 * Dispatch a partner the way the API does: refused for an inactive partner,
 * one with no email, or one already dispatched; held while their Etsy code is
 * not live
 */
const dispatchDemoPartner = (values: Record<string, unknown>) => {
  const partner = find("partners", values.partnerId);
  if (!partner) throw demoError("Partner not found", "NOT_FOUND");
  if (partner.status === "removed" || partner.status === "paused") {
    throw demoError(
      `This partner is ${partner.status}. Bring them back before dispatching.`,
      "PARTNER_INACTIVE",
    );
  }
  const person = find("people", partner.personId);
  if (!((person?.emails ?? []) as string[]).length) {
    throw demoError(
      "Add an email to their contact before dispatching.",
      "PARTNER_NO_EMAIL",
    );
  }
  if (
    partner.welcomeSentOn &&
    (partner.agreementSignedOn || partner.onboardingDocumentId)
  ) {
    throw demoError(
      "They were already dispatched: the welcome and the agreement went out.",
      "ALREADY_DISPATCHED",
    );
  }

  const { code, pending } = ensureDemoCode(
    partner,
    demoPartnerName(partner.rowId),
    askedDemoCode(values.code),
  );

  const dispatch = pending
    ? (() => {
        update("partners", partner.rowId, {
          dispatchHeldOn: partner.dispatchHeldOn ?? localDateKey(),
        });
        return {
          status: "held",
          code,
          welcomeSent: false,
          onboardingSent: false,
        };
      })()
    : sendDemoDispatch(partner, code);

  return {
    dispatchPartner: { partner: find("partners", partner.rowId), dispatch },
  };
};

/** Mark a code live in Etsy, and send its partner's held dispatch if asked */
const confirmDemoCoupon = (values: Record<string, unknown>) => {
  const referralCode = update("referralCodes", values.referralCodeId, {
    etsyCouponPending: false,
  });
  const partner = find("partners", referralCode.partnerId);
  const dispatch =
    values.dispatch && partner?.dispatchHeldOn
      ? sendDemoDispatch(partner, String(referralCode.code))
      : null;

  return {
    confirmEtsyCoupon: {
      referralCode,
      partner: partner ? find("partners", partner.rowId) : null,
      dispatch,
    },
  };
};

/**
 * Approve an application the way the API does: their contact (by email, else
 * a new one), their partner record in the program, and a code named after
 * them (or the one asked for), listed to create in Etsy. Sends nothing
 */
const approveDemoApplication = (values: Record<string, unknown>) => {
  const application = find("partnerApplications", values.applicationId);
  if (!application) throw demoError("Application not found", "NOT_FOUND");
  if (application.status === "declined") {
    throw demoError(
      "This application was declined. Ask them to apply again.",
      "APPLICATION_DECLINED",
    );
  }

  const asked = askedDemoCode(values.code);

  const db = getDb();
  const name = String(application.name);
  const email = String(application.email).toLowerCase();

  const person =
    db.people.find((row) =>
      ((row.emails ?? []) as string[]).some((e) => e.toLowerCase() === email),
    ) ??
    insert("people", {
      organizationId: application.organizationId,
      firstName: name.split(/\s+/)[0] ?? name,
      lastName: name.split(/\s+/).slice(1).join(" "),
      emails: [email],
      tags: ["partner"],
    });

  const partner =
    db.partners.find(
      (row) =>
        row.programId === application.programId &&
        row.personId === person.rowId,
    ) ??
    insert("partners", {
      organizationId: application.organizationId,
      programId: application.programId,
      personId: person.rowId,
      startedOn: localDateKey(),
    });

  const { code } = ensureDemoCode(partner, name, asked);

  return {
    approvePartnerApplication: {
      code,
      partner: { rowId: partner.rowId },
      partnerApplication: update("partnerApplications", application.rowId, {
        status: "approved",
        partnerId: partner.rowId,
        reviewedAt: application.reviewedAt ?? nowIso(),
      }),
    },
  };
};

/**
 * Review a code a partner asked for: approved, it is added beside theirs and
 * listed to create in Etsy; declined, nothing else changes. Sends nothing
 */
const reviewDemoCodeRequest = (values: Record<string, unknown>) => {
  const request = find("partnerCodeRequests", values.requestId);
  if (!request) throw demoError("Request not found", "NOT_FOUND");
  if (request.status !== "new")
    throw demoError("This request was already reviewed", "ALREADY_REVIEWED");

  const partner = find("partners", request.partnerId);
  const pending =
    !!values.approve && !!find("partnerPrograms", partner?.programId)?.etsyShop;
  if (values.approve)
    insert("referralCodes", {
      organizationId: request.organizationId,
      partnerId: request.partnerId,
      code: request.code,
      etsyCouponPending: pending,
    });
  update("partnerCodeRequests", request.rowId, {
    status: values.approve ? "approved" : "declined",
    reviewedAt: nowIso(),
  });

  return {
    reviewPartnerCodeRequest: {
      partnerId: request.partnerId,
      code: request.code,
      pending,
    },
  };
};

/** Approved commissions in sale order, the order a payment pays them in */
const approvedOldestFirst = (partnerId: unknown) => {
  const { commissions } = getDb();
  const occurred = (c: Row) =>
    String(find("conversions", c.conversionId)?.occurredOn ?? "");

  return commissions
    .filter((c) => c.partnerId === partnerId && c.status === "approved")
    .sort((a, b) => occurred(a).localeCompare(occurred(b)));
};

/** Approve every pending commission whose hold has ended, as the API does */
const approveDemoCommissions = (vars: Vars) => {
  const { programId } = input(vars);
  const today = localDateKey();
  const partnerIds = new Set<unknown>(
    getDb()
      .partners.filter((p) => p.programId === programId)
      .map((p) => p.rowId),
  );
  const due = getDb().commissions.filter(
    (c) =>
      partnerIds.has(c.partnerId) &&
      c.status === "pending" &&
      String(c.holdUntil) <= today &&
      find("conversions", c.conversionId)?.state === "counted",
  );
  const now = nowIso();

  for (const commission of due)
    Object.assign(commission, {
      status: "approved",
      approvedAt: now,
      updatedAt: now,
    });

  return {
    approvePartnerCommissions: {
      approvedCount: due.length,
      approvedAmount: dollars(
        due.reduce((total, c) => total + cents(c.amount), 0),
      ),
    },
  };
};

/** Record a payment made outside Mantle, refusing what the API refuses */
const recordDemoPayout = (vars: Vars) => {
  const values = input(vars);
  const partner = find("partners", values.partnerId);
  if (!partner) throw new Error("Record not found");

  const name = demoPartnerName(partner.rowId);
  const program = find("partnerPrograms", partner.programId);
  const statement = partnerStatements(partner.programId).find(
    (s) => s.partnerId === partner.rowId,
  );
  const owed = cents(statement?.owed);
  const minimum = cents(program?.minimumPayout);
  const explicit = values.amount != null && values.amount !== "";
  const amount = explicit ? cents(values.amount) : owed;

  if (!partner.agreementSignedOn)
    throw demoError(
      "Record when they signed the partner agreement before paying",
      "AGREEMENT_UNSIGNED",
    );
  if (partner.taxFormStatus !== "received")
    throw demoError("Record their W-9 before paying", "TAX_FORM_MISSING");
  if (values.disclosureChecked !== true)
    throw demoError(
      "Confirm their recent posts say they earn from their code",
      "DISCLOSURE_UNCHECKED",
    );
  if (owed <= 0)
    throw demoError(`Nothing is owed to ${name} right now`, "NOTHING_OWED");
  if (explicit && (amount <= 0 || amount > owed))
    throw demoError(
      `Enter an amount above $0.00 and no more than the $${dollars(owed)} owed`,
      "INVALID_AMOUNT",
    );
  if (!explicit && owed < minimum && !statement?.finalPayment)
    throw demoError(
      `Owed $${dollars(owed)} is below the $${dollars(minimum)} minimum; it carries over`,
      "BELOW_MINIMUM",
    );
  // Money paid earlier but no longer matched to a paid commission (e.g. one
  // reversed after it was paid), which the next payment draws on
  const { payouts, commissions } = getDb();
  const credit = Math.max(
    0,
    payouts
      .filter((p) => p.partnerId === partner.rowId && !p.voidedAt)
      .reduce((sum, p) => sum + cents(p.amount), 0) -
      commissions
        .filter((c) => c.partnerId === partner.rowId && c.status === "paid")
        .reduce((sum, c) => sum + cents(c.amount), 0),
  );
  // A typed amount pays whole commissions, oldest first, as the API requires
  if (explicit) {
    const problem = splitsCommissionProblem({
      amountCents: amount,
      owedCents: owed,
      approved: approvedOldestFirst(partner.rowId).map((c) => String(c.amount)),
      unmatchedCents: credit,
      format: (value) => `$${dollars(value)}`,
    });
    if (problem) throw demoError(problem, "SPLITS_COMMISSION");
  }

  const payout = insert("payouts", {
    organizationId: partner.organizationId,
    partnerId: partner.rowId,
    amount: dollars(amount),
    currency: program?.currency ?? "USD",
    paidOn: values.paidOn,
    method: values.method ?? partner.payoutMethod ?? null,
    reference: values.reference ?? null,
    note: values.note ?? null,
    origin: "mantle",
    disclosureChecked: true,
    statementSentAt: partner.agreementSignedOn ? nowIso() : null,
  });
  let left = amount + credit;
  const now = nowIso();

  for (const commission of approvedOldestFirst(partner.rowId)) {
    const value = cents(commission.amount);
    if (value > left) break;
    left -= value;
    Object.assign(commission, {
      status: "paid",
      paidAt: now,
      payoutId: payout.rowId,
      updatedAt: now,
    });
  }

  return { recordPartnerPayout: { payout } };
};

/** Void a payment: its commissions go back to approved, and voiding twice does nothing */
const voidDemoPayout = (vars: Vars) => {
  const { payoutId, reason } = input(vars);
  const payout = find("payouts", payoutId);
  if (!payout) throw new Error("Record not found");

  if (!payout.voidedAt) {
    const now = nowIso();
    Object.assign(payout, {
      voidedAt: now,
      voidReason: reason ?? null,
      updatedAt: now,
    });
    for (const commission of getDb().commissions.filter(
      (c) => c.payoutId === payout.rowId,
    ))
      Object.assign(commission, {
        status: "approved",
        paidAt: null,
        payoutId: null,
        updatedAt: now,
      });
  }

  return { voidPartnerPayout: { payout } };
};

/** Reverse a commission by hand; its sale stops counting */
const reverseDemoCommission = (vars: Vars) => {
  const { commissionId, reason, note } = input(vars);
  const commission = find("commissions", commissionId);
  if (!commission) throw new Error("Record not found");

  const now = nowIso();
  if (commission.status !== "reversed")
    Object.assign(commission, {
      status: "reversed",
      reversedAt: now,
      reversalReason: String(reason ?? "other").toLowerCase(),
      note: note ?? null,
      updatedAt: now,
    });
  const conversion = find("conversions", commission.conversionId);
  if (conversion)
    Object.assign(conversion, { state: "excluded", decidedAt: now });

  return { reversePartnerCommission: { commission } };
};

/** Next free number for a document type, after the highest one in use */
const nextDocumentNumber = (documentType: unknown) => {
  const isQuote = documentType === "quote";
  const rows = isQuote ? getDb().quotes : getDb().invoices;
  const column = isQuote ? "quoteNumber" : "invoiceNumber";
  const highest = Math.max(
    0,
    ...rows.map((row) => Number(/(\d+)$/.exec(String(row[column]))?.[1] ?? 0)),
  );

  return `${isQuote ? "Q" : "INV"}-${String(highest + 1).padStart(4, "0")}`;
};

/** Thirty days after a `YYYY-MM-DD` date */
const thirtyDaysAfter = (key: string) =>
  new Date(Date.parse(`${key}T00:00:00.000Z`) + 30 * 86_400_000)
    .toISOString()
    .slice(0, 10);

const input = (vars: Vars) => (vars.input ?? {}) as Record<string, unknown>;

/** The rule rows of a scope: a partner's own, or the program's default */
const inScope = (rule: Row, programId: unknown, partnerId: unknown) =>
  rule.programId === programId &&
  (partnerId ? rule.partnerId === partnerId : !rule.partnerId);

/** A rule row's first sale date */
const ruleDay = (rule: Row) =>
  toRuleView({
    rowId: String(rule.rowId),
    effectiveOn: rule.effectiveOn ? String(rule.effectiveOn) : null,
    createdAt: rule.createdAt ? String(rule.createdAt) : null,
  }).effectiveOn;

/**
 * Set a commission rule from a day on, as the API does: never in place, a
 * change from today on (earlier only before any sale it would cover), and
 * replacing what is still scheduled in the same scope
 */
const setDemoCommissionRule = (values: Record<string, unknown>) => {
  const { organizationId, programId, rate, levels, followDefault } = values;
  const partnerId = values.partnerId ?? null;
  const kinds =
    Number(rate != null) + Number(levels != null) + Number(!!followDefault);
  if (kinds !== 1 || (followDefault && !partnerId))
    throw demoError(
      "Give either a fixed rate or levels, or return the partner to the program's default",
      "INVALID_COMMISSION_RULE",
    );

  const db = getDb();
  const today = localDateKey();
  const existing = db.commissionRules.some((rule) =>
    inScope(rule, programId, partnerId),
  );
  const effectiveOn = values.effectiveOn
    ? normalize({ effectiveOn: values.effectiveOn }).effectiveOn
    : existing
      ? noticeDate(today)
      : today;
  const day = String(effectiveOn);

  if (
    day <= today &&
    db.conversions.some(
      (c) =>
        c.programId === programId &&
        (!partnerId || c.partnerId === partnerId) &&
        String(c.occurredOn) >= day,
    )
  )
    throw demoError(
      "Sales were already made on or after that day, and they keep the terms they were made under. Choose a later day",
      "RULE_CHANGE_BACKDATED",
    );

  db.commissionRules = db.commissionRules.filter(
    (rule) =>
      !inScope(rule, programId, partnerId) ||
      (ruleDay(rule) < day && ruleDay(rule) <= today),
  );

  return insert("commissionRules", {
    organizationId,
    programId,
    partnerId,
    rate: rate == null ? null : Number(rate).toFixed(4),
    levels:
      levels == null
        ? null
        : (levels as { from: unknown; rate: unknown }[]).map((level) => ({
            from: Number(level.from),
            rate: Number(level.rate),
          })),
    effectiveOn: day,
  });
};

/** Cancel the changes still scheduled in a scope, as the API does */
const cancelDemoRuleChange = (values: Record<string, unknown>) => {
  const db = getDb();
  const today = localDateKey();
  const before = db.commissionRules.length;
  db.commissionRules = db.commissionRules.filter(
    (rule) =>
      !inScope(rule, values.programId, values.partnerId ?? null) ||
      ruleDay(rule) <= today,
  );

  return { cancelledCount: before - db.commissionRules.length };
};

/** Send a payment's statement again, refusing what the API refuses */
const resendDemoStatement = (values: Record<string, unknown>) => {
  const payout = find("payouts", values.payoutId);
  if (!payout) throw demoError("Payment not found", "NOT_FOUND");
  if (payout.voidedAt)
    throw demoError(
      "This payment was voided, so it has no statement",
      "STATEMENT_NOT_SENT",
    );
  if (!find("partners", payout.partnerId)?.agreementSignedOn)
    throw demoError(
      "Record when they signed the partner agreement before sending them anything",
      "STATEMENT_NOT_SENT",
    );

  return update("payouts", payout.rowId, { statementSentAt: nowIso() });
};

const create =
  (table: Table, field: string, inputKey = field) =>
  (vars: Vars) => {
    const values = (input(vars)[inputKey] ?? {}) as Record<string, unknown>;

    return { [field]: insert(table, values) };
  };

const handlers: Record<string, (vars: Vars) => unknown> = {
  // Queries
  AllCompanies: () => ({ companies: nodes(getDb().companies) }),
  AllPeople: () => ({ people: nodes(getDb().people) }),
  CustomFields: () => ({ customFields: nodes(getDb().customFields) }),
  CreateCustomField: (vars) => ({
    createCustomField: create("customFields", "customField")(vars),
  }),
  UpdateCustomField: (vars) => ({
    updateCustomField: {
      customField: update("customFields", input(vars).rowId, input(vars).patch),
    },
  }),
  DeleteCustomField: (vars) => {
    const { rowId } = input(vars);
    remove("customFields", rowId);

    return { deleteCustomField: { deletedCustomFieldId: rowId } };
  },
  SavedViews: () => ({ savedViews: nodes(getDb().savedViews) }),
  CreateSavedView: (vars) => ({
    createSavedView: create("savedViews", "savedView")(vars),
  }),
  UpdateSavedView: (vars) => ({
    updateSavedView: {
      savedView: update("savedViews", input(vars).rowId, input(vars).patch),
    },
  }),
  DeleteSavedView: (vars) => {
    const { rowId } = input(vars);
    remove("savedViews", rowId);

    return { deleteSavedView: { deletedSavedViewId: rowId } };
  },
  AllInvoices: () => ({ invoices: nodes(getDb().invoices.map(invoiceView)) }),
  PaidInvoiceTotals: () => ({
    invoices: nodes(
      getDb()
        .invoices.filter((row) => row.status === "paid")
        .map(invoiceView),
    ),
  }),
  CompanyInvoices: ({ companyId }) => ({
    invoices: nodes(
      getDb()
        .invoices.filter((row) => row.companyId === companyId)
        .map(invoiceView),
    ),
  }),
  ContactInvoices: ({ contactId }) => ({
    invoices: nodes(
      getDb()
        .invoices.filter((row) => row.contactId === contactId)
        .map(invoiceView),
    ),
  }),
  AllQuotes: () => ({ quotes: nodes(getDb().quotes.map(quoteView)) }),
  AllProducts: () => ({ products: nodes(getDb().products) }),
  InventoryAdjustments: ({ productId }) => ({
    inventoryAdjustments: nodes(
      getDb().inventoryAdjustments.filter((row) => row.productId === productId),
    ),
  }),
  CompanyMembersByCompany: ({ companyId }) => ({
    companyMembers: nodes(
      getDb()
        .companyMembers.filter((member) => member.companyId === companyId)
        .map((member) => ({ ...member, person: personRef(member.personId) })),
    ),
  }),
  WorkspaceCompanyMembers: () => ({
    companyMembers: nodes(getDb().companyMembers),
  }),
  CompanyMembersByPerson: ({ personId }) => ({
    companyMembers: nodes(
      getDb()
        .companyMembers.filter((member) => member.personId === personId)
        .map((member) => ({
          ...member,
          company: companyRef(member.companyId),
        })),
    ),
  }),
  WorkspaceCredits: () => ({
    creditTransactions: nodes(getDb().creditTransactions),
  }),
  DocumentNumberingConfigs: () => ({
    documentNumberingConfigs: nodes(getDb().documentNumberingConfigs),
  }),
  WorkspaceProfile: () => ({
    organizationSettings: nodes(getDb().organizationSettings.slice(0, 1)),
  }),
  WorkspaceHiddenFields: () => ({
    organizationSettings: nodes(getDb().organizationSettings.slice(0, 1)),
  }),
  WorkspacePlan: () => ({
    workspacePlan: { tier: "free", source: "free", limits: [] },
  }),
  WorkspaceModules: () => ({ workspaceModules: DEMO_MODULES.map(demoModule) }),
  SetWorkspaceModule: (vars) => {
    const { moduleId, enabled } = input(vars);
    const entry = DEMO_MODULES.find(([id]) => id === moduleId);
    if (!entry || entry[2] === "core") {
      throw new Error("This action is not available in the demo");
    }
    if (enabled) demoEnabledModules.add(entry[0]);
    else demoEnabledModules.delete(entry[0]);

    return { setWorkspaceModule: { module: demoModule(entry) } };
  },

  // Partners
  PartnerPrograms: () => ({ partnerPrograms: nodes(getDb().partnerPrograms) }),
  // A link program needs recurring months, as the API refuses one without
  CreatePartnerProgram: (vars) => {
    assertDemoLinkMonths(
      (input(vars).partnerProgram ?? {}) as Record<string, unknown>,
    );

    return {
      createPartnerProgram: create("partnerPrograms", "partnerProgram")(vars),
    };
  },
  UpdatePartnerProgram: (vars) => {
    const { rowId } = input(vars);
    const patch = input(vars).patch as Record<string, unknown>;
    assertDemoLinkMonths({ ...find("partnerPrograms", rowId), ...patch });

    return {
      updatePartnerProgram: {
        partnerProgram: update("partnerPrograms", rowId, patch),
      },
    };
  },
  CommissionRules: () => ({ commissionRules: nodes(getDb().commissionRules) }),
  SetCommissionRule: (vars) => ({
    setCommissionRule: { commissionRule: setDemoCommissionRule(input(vars)) },
  }),
  CancelCommissionRuleChange: (vars) => ({
    cancelCommissionRuleChange: cancelDemoRuleChange(input(vars)),
  }),
  ResendPartnerStatement: (vars) => ({
    resendPartnerStatement: { payout: resendDemoStatement(input(vars)) },
  }),
  Partners: () => ({ partners: nodes(getDb().partners.map(partnerView)) }),
  Partner: ({ rowId }) => {
    const partner = find("partners", rowId);

    return { partner: partner ? partnerView(partner) : null };
  },
  ContactPartners: ({ personId, companyId }) => ({
    partners: nodes(
      getDb().partners.filter(
        (row) =>
          (!personId || row.personId === personId) &&
          (!companyId || row.companyId === companyId),
      ),
    ),
  }),
  CreatePartner: (vars) => {
    const values = (input(vars).partner ?? {}) as Record<string, unknown>;

    return {
      createPartner: {
        partner: insert("partners", { startedOn: localDateKey(), ...values }),
      },
    };
  },
  // Pausing needs a reason and records the day it starts, as the API does;
  // resuming clears both
  UpdatePartner: (vars) => {
    const { rowId } = input(vars);
    const patch = { ...(input(vars).patch as Record<string, unknown>) };
    const before = find("partners", rowId);
    const status = "status" in patch ? patch.status : before?.status;
    const reason =
      "pauseReason" in patch ? patch.pauseReason : before?.pauseReason;
    if (status === "paused" && !String(reason ?? "").trim())
      throw demoError(
        "Say why you are pausing this partner. Their code stops earning while paused, and you tell them the reason",
        "PAUSE_REASON_REQUIRED",
      );
    if (patch.status === "paused" && before?.status !== "paused")
      patch.pausedOn = localDateKey();
    else if (patch.status && patch.status !== "paused") {
      patch.pausedOn = null;
      patch.pauseReason = null;
    }

    return { updatePartner: { partner: update("partners", rowId, patch) } };
  },
  // A partner with sales or payments keeps them (the database restricts)
  DeletePartner: (vars) => {
    const { rowId } = input(vars);
    const { conversions, payouts } = getDb();
    if (
      conversions.some((row) => row.partnerId === rowId) ||
      payouts.some((row) => row.partnerId === rowId)
    ) {
      throw new Error("This partner has sales or payments");
    }
    remove("partners", rowId);
    cascade("referralCodes", "partnerId", rowId);
    cascade("commissionRules", "partnerId", rowId);

    return { deletePartner: { deletedPartnerId: rowId } };
  },
  CreateReferralCode: (vars) => {
    const values = (input(vars).referralCode ?? {}) as Record<string, unknown>;
    const held = getDb().referralCodes.find((row) => row.code === values.code);
    if (held) {
      throw demoError(
        held.partnerId === values.partnerId
          ? `This partner already has ${values.code}`
          : `${values.code} is already another partner's code. Choose another code`,
        "CODE_TAKEN",
      );
    }

    return {
      createReferralCode: { referralCode: insert("referralCodes", values) },
    };
  },
  UpdateReferralCode: (vars) => ({
    updateReferralCode: {
      referralCode: update(
        "referralCodes",
        input(vars).rowId,
        input(vars).patch,
      ),
    },
  }),
  DeleteReferralCode: (vars) => {
    const { rowId } = input(vars);
    const code = find("referralCodes", rowId);
    const orders = getDb().conversions.filter(
      (row) =>
        row.referralCodeId === rowId ||
        (code &&
          row.partnerId === code.partnerId &&
          String(row.code).toUpperCase() === code.code),
    ).length;
    if (code && orders) {
      throw demoError(
        `${code.code} was used by ${orders} ${orders === 1 ? "order" : "orders"}, so it is kept to credit them. Switch it off instead`,
        "CODE_IN_USE",
      );
    }
    remove("referralCodes", rowId);
    detach("conversions", "referralCodeId", rowId);

    return { deleteReferralCode: { deletedReferralCodeId: rowId } };
  },
  PartnerStatements: ({ programId }) => ({
    partnerStatements: partnerStatements(programId),
  }),
  PartnerCodeAlerts: () => ({ partnerCodeAlerts: partnerCodeAlerts() }),
  PartnerApplications: () => ({
    partnerApplications: nodes(getDb().partnerApplications),
  }),
  PartnerCodeRequests: () => ({
    partnerCodeRequests: nodes(
      getDb()
        .partnerCodeRequests.filter((row) => row.status === "new")
        .map((row) => {
          const partner = find("partners", row.partnerId);
          return { ...row, partner: partner ? partnerView(partner) : null };
        }),
    ),
  }),
  ReviewPartnerCodeRequest: (vars) => reviewDemoCodeRequest(input(vars)),
  PartnerGuide: () => {
    throw demoError(
      "Guides are not made in the demo. Sign up to download one.",
      "DEMO_ONLY",
    );
  },
  ApprovePartnerApplication: (vars) => approveDemoApplication(input(vars)),
  DispatchPartner: (vars) => dispatchDemoPartner(input(vars)),
  ConfirmEtsyCoupon: (vars) => confirmDemoCoupon(input(vars)),
  DefaultPartnerWelcome: () => ({ defaultPartnerWelcome: DEMO_WELCOME }),
  // Sends nothing, as the API does; an approved one stays approved
  DeclinePartnerApplication: (vars) => {
    const { applicationId, note } = input(vars);
    const application = find("partnerApplications", applicationId);
    if (!application) throw demoError("Application not found", "NOT_FOUND");
    if (application.status === "approved") {
      throw demoError(
        "This application was approved. Remove the partner instead.",
        "APPLICATION_APPROVED",
      );
    }

    return {
      declinePartnerApplication: {
        partnerApplication: update("partnerApplications", applicationId, {
          status: "declined",
          reviewedAt: nowIso(),
          declineNote: String(note ?? "").trim() || null,
        }),
      },
    };
  },
  DeletePartnerApplication: (vars) => {
    const { rowId } = input(vars);
    remove("partnerApplications", rowId);

    return {
      deletePartnerApplication: { deletedPartnerApplicationId: rowId },
    };
  },
  PartnerImportStatus: () => ({ partnerImportStatus: getImportStatus() }),
  // Featured products: the sample workspace has no Etsy listings to feature,
  // and site keys are real credentials, so the demo shows the empty panel
  PartnerProductPicks: () => ({ partnerProductPicks: { nodes: [] } }),
  PartnerFeedPreview: () => ({
    partnerFeed: { live: true, offReason: null, items: [] },
  }),
  PartnerSiteKeys: () => ({ apiKeys: { nodes: [] } }),
  // Non-cash items are tax records, so the demo keeps none and records none
  PartnerNonCashItems: () => ({ partnerNonCashItems: { nodes: [] } }),
  PartnerConversions: ({ partnerId }) => ({
    conversions: nodes(
      getDb()
        .conversions.filter((row) => row.partnerId === partnerId)
        .sort((a, b) =>
          String(b.occurredOn).localeCompare(String(a.occurredOn)),
        )
        .map((conversion) => ({
          ...conversion,
          commissions: nodes(
            getDb().commissions.filter(
              (row) => row.conversionId === conversion.rowId,
            ),
          ),
        })),
    ),
  }),
  ImportEtsyPartnerOrders: importEtsyOrders,
  ReviewConversions: () => ({
    conversions: nodes(
      getDb()
        .conversions.filter((row) => row.state === "review")
        .sort((a, b) =>
          String(b.occurredOn).localeCompare(String(a.occurredOn)),
        ),
    ),
  }),
  ResolvePartnerConversion: resolveConversion,
  StatusCommissions: ({ status }) => ({
    commissions: nodes(
      getDb()
        .commissions.filter((row) => row.status === status)
        .sort((a, b) => String(a.holdUntil).localeCompare(String(b.holdUntil)))
        .map((commission) => ({
          ...commission,
          conversion: find("conversions", commission.conversionId) ?? null,
        })),
    ),
  }),
  ApprovePartnerCommissions: approveDemoCommissions,
  WorkspacePayouts: () => ({
    payouts: nodes(
      [...getDb().payouts].sort((a, b) =>
        String(b.paidOn).localeCompare(String(a.paidOn)),
      ),
    ),
  }),
  RecordPartnerPayout: recordDemoPayout,
  VoidPartnerPayout: voidDemoPayout,
  ReversePartnerCommission: reverseDemoCommission,
  PartnerPayouts: ({ partnerId }) => ({
    payouts: nodes(
      getDb().payouts.filter((row) => row.partnerId === partnerId),
    ),
  }),

  // People
  CreatePerson: (vars) => ({
    createPerson: create("people", "person")(vars),
  }),
  UpdatePerson: (vars) => ({
    updatePerson: {
      person: update("people", input(vars).rowId, input(vars).patch),
    },
  }),
  DeletePerson: (vars) => {
    const { rowId } = input(vars);
    // A partner's contact cannot be deleted (the database restricts)
    if (getDb().partners.some((row) => row.personId === rowId)) {
      throw new Error("This contact is a partner");
    }
    remove("people", rowId);
    cascade("companyMembers", "personId", rowId);
    detach("invoices", "contactId", rowId);
    detach("quotes", "contactId", rowId);
    detach("emailRecipients", "personId", rowId);

    return { deletePerson: { deletedPersonId: rowId } };
  },
  CreateCompany: (vars) => ({
    createCompany: create("companies", "company")(vars),
  }),
  UpdateCompany: (vars) => ({
    updateCompany: {
      company: update("companies", input(vars).rowId, input(vars).patch),
    },
  }),
  DeleteCompany: (vars) => {
    const { rowId } = input(vars);
    remove("companies", rowId);
    cascade("companyMembers", "companyId", rowId);
    detach("invoices", "companyId", rowId);
    detach("quotes", "companyId", rowId);

    return { deleteCompany: { deletedCompanyId: rowId } };
  },
  CreateCompanyMember: (vars) => ({
    createCompanyMember: create("companyMembers", "companyMember")(vars),
  }),
  UpdateCompanyMember: (vars) => ({
    updateCompanyMember: {
      companyMember: update(
        "companyMembers",
        input(vars).rowId,
        input(vars).patch,
      ),
    },
  }),
  DeleteCompanyMember: (vars) => {
    const { rowId } = input(vars);
    remove("companyMembers", rowId);

    return { deleteCompanyMember: { deletedCompanyMemberId: rowId } };
  },

  // Invoices
  CreateInvoice: (vars) => ({
    createInvoice: create("invoices", "invoice")(vars),
  }),
  UpdateInvoice: (vars) => ({
    updateInvoice: {
      invoice: update("invoices", input(vars).rowId, input(vars).patch),
    },
  }),
  DeleteInvoice: (vars) => {
    const { rowId } = input(vars);
    remove("invoices", rowId);
    cascade("invoiceLineItems", "invoiceId", rowId);
    cascade("payments", "invoiceId", rowId);
    detach("quotes", "convertedInvoiceId", rowId);

    return { deleteInvoice: { deletedInvoiceId: rowId } };
  },
  CreateInvoiceLineItem: (vars) => ({
    createInvoiceLineItem: create("invoiceLineItems", "invoiceLineItem")(vars),
  }),
  DeleteInvoiceLineItem: (vars) => {
    const { rowId } = input(vars);
    remove("invoiceLineItems", rowId);

    return { deleteInvoiceLineItem: { deletedInvoiceLineItemId: rowId } };
  },
  CreatePayment: (vars) => ({
    createPayment: create("payments", "payment")(vars),
  }),
  DeletePayment: (vars) => {
    const { rowId } = input(vars);
    remove("payments", rowId);

    return { deletePayment: { deletedPaymentId: rowId } };
  },

  // Quotes
  CreateQuote: (vars) => ({
    createQuote: create("quotes", "quote")(vars),
  }),
  UpdateQuote: (vars) => ({
    updateQuote: {
      quote: update("quotes", input(vars).rowId, input(vars).patch),
    },
  }),
  DeleteQuote: (vars) => {
    const { rowId } = input(vars);
    remove("quotes", rowId);
    cascade("quoteLineItems", "quoteId", rowId);

    return { deleteQuote: { deletedQuoteId: rowId } };
  },
  CreateQuoteLineItem: (vars) => ({
    createQuoteLineItem: create("quoteLineItems", "quoteLineItem")(vars),
  }),
  DeleteQuoteLineItem: (vars) => {
    const { rowId } = input(vars);
    remove("quoteLineItems", rowId);

    return { deleteQuoteLineItem: { deletedQuoteLineItemId: rowId } };
  },
  ConvertQuoteToInvoice: (vars) => {
    const quote = find("quotes", input(vars).quoteId);
    if (!quote) throw new Error("Quote not found");
    if (quote.convertedInvoiceId) {
      throw new Error("This quote already has an invoice");
    }

    const lines = getDb()
      .quoteLineItems.filter((item) => item.quoteId === quote.rowId)
      .sort(bySortOrder);
    // Royalty terms have no fixed amount yet, so they stay off the invoice
    const skipped = lines.filter((item) => item.pricingType === "royalty");
    const billed = lines.filter((item) => item.pricingType !== "royalty");
    const total = billed.reduce((sum, item) => sum + Number(item.amount), 0);
    const today = localDateKey();

    const invoice = insert("invoices", {
      organizationId: quote.organizationId,
      invoiceNumber: nextDocumentNumber("invoice"),
      companyId: quote.companyId,
      contactId: quote.contactId,
      status: "draft",
      issueDate: today,
      dueDate: thirtyDaysAfter(today),
      notes: INVOICE_NOTES,
      subtotal: total.toFixed(2),
      taxRate: quote.taxRate,
      taxAmount: "0.00",
      total: total.toFixed(2),
      currency: quote.currency,
    });

    billed.forEach((item, sortOrder) => {
      insert("invoiceLineItems", {
        invoiceId: invoice.rowId,
        productId: item.productId,
        description: item.description,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        amount: item.amount,
        sortOrder,
      });
    });

    update("quotes", quote.rowId, {
      status: "converted",
      convertedInvoiceId: invoice.rowId,
    });

    return {
      convertQuoteToInvoice: {
        invoiceId: invoice.rowId,
        invoiceNumber: invoice.invoiceNumber,
        skippedLineItems: skipped.map((item) => ({
          rowId: item.rowId,
          description: item.description,
          pricingType: item.pricingType,
        })),
      },
    };
  },

  // Inventory
  CreateProduct: (vars) => ({
    createProduct: create("products", "product")(vars),
  }),
  UpdateProduct: (vars) => ({
    updateProduct: {
      product: update("products", input(vars).rowId, input(vars).patch),
    },
  }),
  DeleteProduct: (vars) => {
    const { rowId } = input(vars);
    remove("products", rowId);
    cascade("inventoryAdjustments", "productId", rowId);
    detach("invoiceLineItems", "productId", rowId);
    detach("quoteLineItems", "productId", rowId);

    return { deleteProduct: { deletedProductId: rowId } };
  },
  // The API applies the change to the product's stock in the same write
  CreateInventoryAdjustment: (vars) => {
    const adjustment = insert(
      "inventoryAdjustments",
      (input(vars).inventoryAdjustment ?? {}) as Record<string, unknown>,
    );
    const product = find("products", adjustment.productId);

    if (product) {
      product.currentQuantity =
        Number(product.currentQuantity ?? 0) +
        Number(adjustment.quantityChange);
      product.updatedAt = adjustment.createdAt;
    }

    return { createInventoryAdjustment: { inventoryAdjustment: adjustment } };
  },

  // Email campaigns
  EmailCampaigns: () => ({
    emailCampaigns: nodes(getDb().emailCampaigns.map(campaignView)),
  }),
  EmailCampaign: ({ rowId }) => {
    const campaign = find("emailCampaigns", rowId);

    return { emailCampaign: campaign ? campaignView(campaign) : null };
  },
  EmailRecipientsByPerson: ({ personId }) => ({
    emailRecipients: nodes(
      getDb()
        .emailRecipients.filter((row) => row.personId === personId)
        .map((row) => {
          const campaign = find("emailCampaigns", row.campaignId);

          return {
            ...row,
            campaign: campaign
              ? {
                  rowId: campaign.rowId,
                  name: campaign.name,
                  subject: campaign.subject,
                }
              : null,
          };
        }),
    ),
  }),
  WorkspaceEmailEngagement: () => ({
    emailRecipients: nodes(
      getDb().emailRecipients.filter((row) => row.personId),
    ),
  }),
  EmailSending: () => ({ emailSending: DEMO_EMAIL_SENDING }),
  ConnectHerald: () => ({ connectHerald: DEMO_EMAIL_SENDING }),
  LinkHeraldContacts: () => ({ linkHeraldContacts: DEMO_EMAIL_SENDING }),
  DeleteEmailCampaign: (vars) => {
    const { rowId } = input(vars);
    remove("emailCampaigns", rowId);
    cascade("emailRecipients", "campaignId", rowId);

    return { deleteEmailCampaign: { deletedEmailCampaignId: rowId } };
  },
  UpdateEmailRecipient: (vars) => ({
    updateEmailRecipient: {
      emailRecipient: update(
        "emailRecipients",
        input(vars).rowId,
        input(vars).patch,
      ),
    },
  }),

  // Numbering and workspace profile
  GenerateDocumentNumber: (vars) => ({
    generateDocumentNumber: {
      documentNumber: nextDocumentNumber(input(vars).documentType),
    },
  }),
  CreateDocumentNumberingConfig: (vars) => ({
    createDocumentNumberingConfig: create(
      "documentNumberingConfigs",
      "documentNumberingConfig",
    )(vars),
  }),
  UpdateDocumentNumberingConfig: (vars) => ({
    updateDocumentNumberingConfig: {
      documentNumberingConfig: update(
        "documentNumberingConfigs",
        input(vars).rowId,
        input(vars).patch,
      ),
    },
  }),
  DeleteDocumentNumberingConfig: (vars) => {
    const { rowId } = input(vars);
    remove("documentNumberingConfigs", rowId);

    return {
      deleteDocumentNumberingConfig: {
        deletedDocumentNumberingConfigId: rowId,
      },
    };
  },
  CreateWorkspaceProfile: (vars) => ({
    createOrganizationSetting: create(
      "organizationSettings",
      "organizationSetting",
    )(vars),
  }),
  CreateWorkspaceHiddenFields: (vars) => ({
    createOrganizationSetting: create(
      "organizationSettings",
      "organizationSetting",
    )(vars),
  }),
  UpdateWorkspaceHiddenFields: (vars) => ({
    updateOrganizationSetting: {
      organizationSetting: update(
        "organizationSettings",
        input(vars).rowId,
        input(vars).patch,
      ),
    },
  }),
  UpdateWorkspaceProfile: (vars) => ({
    updateOrganizationSetting: {
      organizationSetting: update(
        "organizationSettings",
        input(vars).rowId,
        input(vars).patch,
      ),
    },
  }),
};

/** The operation name of a GraphQL document (its first query or mutation) */
const operationName = (query: string) =>
  /\b(?:query|mutation)\s+(\w+)/.exec(query)?.[1] ?? "";

// A short pause, so saving and loading states show as they would for real
const LATENCY_MS = 120;

/**
 * Answer one GraphQL operation from the sample workspace. Results are deep
 * copies, so cached query data never changes underneath React Query
 */
export const resolveDemoOperation = async <TData>(
  query: string,
  variables: Vars = {},
): Promise<TData> => {
  await new Promise((resolve) => setTimeout(resolve, LATENCY_MS));

  const handler = handlers[operationName(query)];
  if (!handler) throw new Error("This action is not available in the demo");

  return structuredClone(handler(variables)) as TData;
};
