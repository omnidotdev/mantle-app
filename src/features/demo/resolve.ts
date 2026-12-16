import {
  INVOICE_NOTES,
  createDemoDb,
  localDateKey,
  nextId,
} from "@/features/demo/fixtures";

import type { DemoDb, Row } from "@/features/demo/fixtures";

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
  ],
  commissionRules: [
    "organizationId",
    "programId",
    "partnerId",
    "kind",
    "rate",
    "levels",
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
  ],
  referralCodes: ["organizationId", "partnerId", "code", "channel", "active"],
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
  referralCodes: { channel: "etsy", active: true },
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

/** The workspace's modules as the API lists them: core always on, Partners off */
const DEMO_MODULES = [
  ["people", "People", "core"],
  ["invoices", "Invoices", "core"],
  ["quotes", "Quotes & Contracts", "core"],
  ["inventory", "Inventory", "core"],
  ["campaigns", "Campaigns", "core"],
  ["partners", "Partners", "optional"],
] as const;

// Optional modules the visitor switched on, kept until a reload like the data
const demoEnabledModules = new Set<string>();

const demoModule = ([id, label, mode]: (typeof DEMO_MODULES)[number]) => ({
  id,
  label,
  mode,
  enabled: mode === "core" || demoEnabledModules.has(id),
  available: true,
  unavailableReason: null,
});

const partnerView = (partner: Row) => ({
  ...partner,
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
  const { partnerPrograms, commissionRules, partners, conversions } = getDb();
  const program = partnerPrograms.find((row) => row.rowId === programId);
  const today = localDateKey();
  const ruleRate = (partnerId: unknown) =>
    String(
      commissionRules.find((rule) => rule.partnerId === partnerId)?.rate ??
        commissionRules.find(
          (rule) => rule.programId === programId && !rule.partnerId,
        )?.rate ??
        "0",
    );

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
      const owed = earned - paid;
      const person = personRef(partner.personId);

      return {
        partnerId: partner.rowId,
        partnerName: person
          ? `${person.firstName} ${person.lastName ?? ""}`.trim()
          : "",
        lifetimeSales: dollars(sum(counted, "baseAmount")),
        levelSales: String(partner.levelSales ?? "0.00"),
        currentRate: Number(ruleRate(partner.rowId)).toFixed(4),
        earned: dollars(earned),
        paid: dollars(paid),
        owed: dollars(owed),
        payNow: owed > 0 && owed >= cents(program?.minimumPayout),
        pendingCount: pending.length,
        pendingAmount: dollars(sum(pending, "amount")),
        dueCount: pending.filter((c) => String(c.holdUntil) <= today).length,
        reviewCount: mine(conversions).filter((c) => c.state === "review")
          .length,
        conversionCount: counted.length,
      };
    });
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
  CreatePartnerProgram: (vars) => ({
    createPartnerProgram: create("partnerPrograms", "partnerProgram")(vars),
  }),
  UpdatePartnerProgram: (vars) => ({
    updatePartnerProgram: {
      partnerProgram: update(
        "partnerPrograms",
        input(vars).rowId,
        input(vars).patch,
      ),
    },
  }),
  CommissionRules: () => ({ commissionRules: nodes(getDb().commissionRules) }),
  CreateCommissionRule: (vars) => ({
    createCommissionRule: create("commissionRules", "commissionRule")(vars),
  }),
  UpdateCommissionRule: (vars) => ({
    updateCommissionRule: {
      commissionRule: update(
        "commissionRules",
        input(vars).rowId,
        input(vars).patch,
      ),
    },
  }),
  DeleteCommissionRule: (vars) => {
    const { rowId } = input(vars);
    remove("commissionRules", rowId);

    return { deleteCommissionRule: { deletedCommissionRuleId: rowId } };
  },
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
  UpdatePartner: (vars) => ({
    updatePartner: {
      partner: update("partners", input(vars).rowId, input(vars).patch),
    },
  }),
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
    if (getDb().referralCodes.some((row) => row.code === values.code)) {
      throw new Error("This code is already in use");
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
    remove("referralCodes", rowId);
    detach("conversions", "referralCodeId", rowId);

    return { deleteReferralCode: { deletedReferralCodeId: rowId } };
  },
  PartnerStatements: ({ programId }) => ({
    partnerStatements: partnerStatements(programId),
  }),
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
