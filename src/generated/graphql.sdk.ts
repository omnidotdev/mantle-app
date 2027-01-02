// @ts-nocheck
import { GraphQLClient, type RequestOptions } from 'graphql-request';
import gql from 'graphql-tag';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ApplyInvoiceCreditInput = {
  amount: string;
  invoiceId: string;
  note?: string | null | undefined;
};

export type ApprovePartnerApplicationInput = {
  applicationId: string;
  /** The code to give them; one named after them when omitted */
  code?: string | null | undefined;
};

export type ApprovePartnerCommissionsInput = {
  /**
   * Approve what is past its hold on this day; the workspace's today, in
   * its time zone, when omitted
   */
  asOf?: Date | null | undefined;
  organizationId: string;
  programId: string;
};

export type CancelCommissionRuleChangeInput = {
  organizationId: string;
  /** A partner's own rule; the program's default when omitted */
  partnerId?: string | null | undefined;
  programId: string;
};

/** A commission level: its rate applies once approved sales reach from */
export type CommissionLevelInput = {
  /** Approved sales in dollars, the first level at 0 */
  from: string;
  /** Rate as a fraction, e.g. 0.15 for 15% */
  rate: string;
};

/** An input for mutations affecting `Company` */
export type CompanyInput = {
  addressLine1?: string | null | undefined;
  addressLine2?: string | null | undefined;
  city?: string | null | undefined;
  country?: string | null | undefined;
  createdAt?: Date | null | undefined;
  customFields?: unknown;
  email?: string | null | undefined;
  industry?: string | null | undefined;
  name: string;
  notes?: string | null | undefined;
  organizationId: string;
  phone?: string | null | undefined;
  postalCode?: string | null | undefined;
  rowId?: string | null | undefined;
  state?: string | null | undefined;
  updatedAt?: Date | null | undefined;
  website?: string | null | undefined;
};

/** An input for mutations affecting `CompanyMember` */
export type CompanyMemberInput = {
  companyId: string;
  createdAt?: Date | null | undefined;
  isPrimary?: boolean | null | undefined;
  personId: string;
  rowId?: string | null | undefined;
  title?: string | null | undefined;
};

/** Represents an update to a `CompanyMember`. Fields that are set will be updated. */
export type CompanyMemberPatch = {
  companyId?: string | null | undefined;
  createdAt?: Date | null | undefined;
  isPrimary?: boolean | null | undefined;
  personId?: string | null | undefined;
  rowId?: string | null | undefined;
  title?: string | null | undefined;
};

/** Represents an update to a `Company`. Fields that are set will be updated. */
export type CompanyPatch = {
  addressLine1?: string | null | undefined;
  addressLine2?: string | null | undefined;
  city?: string | null | undefined;
  country?: string | null | undefined;
  createdAt?: Date | null | undefined;
  customFields?: unknown;
  email?: string | null | undefined;
  industry?: string | null | undefined;
  name?: string | null | undefined;
  notes?: string | null | undefined;
  phone?: string | null | undefined;
  postalCode?: string | null | undefined;
  rowId?: string | null | undefined;
  state?: string | null | undefined;
  updatedAt?: Date | null | undefined;
  website?: string | null | undefined;
};

export type ConfirmEtsyCouponInput = {
  /**
   * Also send the partner's held dispatch (welcome and onboarding), if
   * one is waiting on this code
   */
  dispatch?: boolean | null | undefined;
  referralCodeId: string;
};

export type ConnectHeraldInput = {
  apiKey: string;
  organizationId: string;
};

export type ConvertQuoteToInvoiceInput = {
  quoteId: string;
  /**
   * The caller's IANA time zone (e.g. America/Chicago), for the invoice's
   * issue date and number when the workspace has no time zone set.
   * Defaults to UTC
   */
  timeZone?: string | null | undefined;
};

/** All input for the create `Company` mutation. */
export type CreateCompanyInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** The `Company` to be created by this mutation. */
  company: CompanyInput;
};

/** All input for the create `CompanyMember` mutation. */
export type CreateCompanyMemberInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** The `CompanyMember` to be created by this mutation. */
  companyMember: CompanyMemberInput;
};

/** All input for the create `CustomField` mutation. */
export type CreateCustomFieldInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** The `CustomField` to be created by this mutation. */
  customField: CustomFieldInput;
};

/** All input for the create `DocumentNumberingConfig` mutation. */
export type CreateDocumentNumberingConfigInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** The `DocumentNumberingConfig` to be created by this mutation. */
  documentNumberingConfig: DocumentNumberingConfigInput;
};

/** All input for the create `InventoryAdjustment` mutation. */
export type CreateInventoryAdjustmentInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** The `InventoryAdjustment` to be created by this mutation. */
  inventoryAdjustment: InventoryAdjustmentInput;
};

/** All input for the create `Invoice` mutation. */
export type CreateInvoiceInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** The `Invoice` to be created by this mutation. */
  invoice: InvoiceInput;
};

/** All input for the create `InvoiceLineItem` mutation. */
export type CreateInvoiceLineItemInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** The `InvoiceLineItem` to be created by this mutation. */
  invoiceLineItem: InvoiceLineItemInput;
};

/** All input for the create `OrganizationSetting` mutation. */
export type CreateOrganizationSettingInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** The `OrganizationSetting` to be created by this mutation. */
  organizationSetting: OrganizationSettingInput;
};

/** All input for the create `Partner` mutation. */
export type CreatePartnerInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** The `Partner` to be created by this mutation. */
  partner: PartnerInput;
};

/** All input for the create `PartnerNonCashItem` mutation. */
export type CreatePartnerNonCashItemInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** The `PartnerNonCashItem` to be created by this mutation. */
  partnerNonCashItem: PartnerNonCashItemInput;
};

/** All input for the create `PartnerProductPick` mutation. */
export type CreatePartnerProductPickInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** The `PartnerProductPick` to be created by this mutation. */
  partnerProductPick: PartnerProductPickInput;
};

/** All input for the create `PartnerProgram` mutation. */
export type CreatePartnerProgramInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** The `PartnerProgram` to be created by this mutation. */
  partnerProgram: PartnerProgramInput;
};

export type CreatePartnerSiteKeyInput = {
  partnerId: string;
};

/** All input for the create `Payment` mutation. */
export type CreatePaymentInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** The `Payment` to be created by this mutation. */
  payment: PaymentInput;
};

/** All input for the create `Person` mutation. */
export type CreatePersonInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** The `Person` to be created by this mutation. */
  person: PersonInput;
};

/** All input for the create `Product` mutation. */
export type CreateProductInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** The `Product` to be created by this mutation. */
  product: ProductInput;
};

/** All input for the create `Quote` mutation. */
export type CreateQuoteInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** The `Quote` to be created by this mutation. */
  quote: QuoteInput;
};

/** All input for the create `QuoteLineItem` mutation. */
export type CreateQuoteLineItemInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** The `QuoteLineItem` to be created by this mutation. */
  quoteLineItem: QuoteLineItemInput;
};

/** All input for the create `ReferralCode` mutation. */
export type CreateReferralCodeInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** The `ReferralCode` to be created by this mutation. */
  referralCode: ReferralCodeInput;
};

/** All input for the create `SavedView` mutation. */
export type CreateSavedViewInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** The `SavedView` to be created by this mutation. */
  savedView: SavedViewInput;
};

/** An input for mutations affecting `CustomField` */
export type CustomFieldInput = {
  createdAt?: Date | null | undefined;
  entity: string;
  label: string;
  options?: unknown;
  organizationId: string;
  position?: number | null | undefined;
  rowId?: string | null | undefined;
  type: string;
  updatedAt?: Date | null | undefined;
};

/** Represents an update to a `CustomField`. Fields that are set will be updated. */
export type CustomFieldPatch = {
  createdAt?: Date | null | undefined;
  label?: string | null | undefined;
  options?: unknown;
  position?: number | null | undefined;
  rowId?: string | null | undefined;
  updatedAt?: Date | null | undefined;
};

export type DeclinePartnerApplicationInput = {
  applicationId: string;
  /** Why, for the workspace only (up to 1,000 characters). Never sent to them */
  note?: string | null | undefined;
};

/** All input for the `deleteCompany` mutation. */
export type DeleteCompanyInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  rowId: string;
};

/** All input for the `deleteCompanyMember` mutation. */
export type DeleteCompanyMemberInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  rowId: string;
};

/** All input for the `deleteCustomField` mutation. */
export type DeleteCustomFieldInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  rowId: string;
};

/** All input for the `deleteDocumentNumberingConfig` mutation. */
export type DeleteDocumentNumberingConfigInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  rowId: string;
};

/** All input for the `deleteEmailCampaign` mutation. */
export type DeleteEmailCampaignInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  rowId: string;
};

/** All input for the `deleteInvoice` mutation. */
export type DeleteInvoiceInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  rowId: string;
};

/** All input for the `deleteInvoiceLineItem` mutation. */
export type DeleteInvoiceLineItemInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  rowId: string;
};

/** All input for the `deletePartnerApplication` mutation. */
export type DeletePartnerApplicationInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  rowId: string;
};

/** All input for the `deletePartner` mutation. */
export type DeletePartnerInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  rowId: string;
};

/** All input for the `deletePartnerNonCashItem` mutation. */
export type DeletePartnerNonCashItemInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  rowId: string;
};

/** All input for the `deletePartnerProductPick` mutation. */
export type DeletePartnerProductPickInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  rowId: string;
};

/** All input for the `deletePayment` mutation. */
export type DeletePaymentInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  rowId: string;
};

/** All input for the `deletePerson` mutation. */
export type DeletePersonInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  rowId: string;
};

/** All input for the `deleteProduct` mutation. */
export type DeleteProductInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  rowId: string;
};

/** All input for the `deleteQuote` mutation. */
export type DeleteQuoteInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  rowId: string;
};

/** All input for the `deleteQuoteLineItem` mutation. */
export type DeleteQuoteLineItemInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  rowId: string;
};

/** All input for the `deleteReferralCode` mutation. */
export type DeleteReferralCodeInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  rowId: string;
};

/** All input for the `deleteSavedView` mutation. */
export type DeleteSavedViewInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  rowId: string;
};

export type DispatchPartnerInput = {
  /** The code to give them when they have none; one named after them when omitted */
  code?: string | null | undefined;
  partnerId: string;
};

/** An input for mutations affecting `DocumentNumberingConfig` */
export type DocumentNumberingConfigInput = {
  companyId?: string | null | undefined;
  createdAt?: Date | null | undefined;
  dateFormat?: string | null | undefined;
  documentType: string;
  globalPrefix?: string | null | undefined;
  idStrategy?: string | null | undefined;
  nextSequentialNumber?: number | null | undefined;
  organizationId: string;
  prefix?: string | null | undefined;
  randomLength?: number | null | undefined;
  rowId?: string | null | undefined;
  separator?: string | null | undefined;
  sequentialPadding?: number | null | undefined;
  updatedAt?: Date | null | undefined;
};

/** Represents an update to a `DocumentNumberingConfig`. Fields that are set will be updated. */
export type DocumentNumberingConfigPatch = {
  companyId?: string | null | undefined;
  createdAt?: Date | null | undefined;
  dateFormat?: string | null | undefined;
  documentType?: string | null | undefined;
  globalPrefix?: string | null | undefined;
  idStrategy?: string | null | undefined;
  nextSequentialNumber?: number | null | undefined;
  prefix?: string | null | undefined;
  randomLength?: number | null | undefined;
  rowId?: string | null | undefined;
  separator?: string | null | undefined;
  sequentialPadding?: number | null | undefined;
  updatedAt?: Date | null | undefined;
};

/** Represents an update to a `EmailRecipient`. Fields that are set will be updated. */
export type EmailRecipientPatch = {
  createdAt?: Date | null | undefined;
  repliedAt?: Date | null | undefined;
  rowId?: string | null | undefined;
};

export type GenerateDocumentNumberInput = {
  companyId?: string | null | undefined;
  documentType: string;
  idStrategy?: string | null | undefined;
  organizationId: string;
  /**
   * The caller's IANA time zone (e.g. America/Chicago), so the date in
   * the number is the caller's day when the workspace has no time zone
   * set. Defaults to UTC
   */
  timeZone?: string | null | undefined;
};

export type ImportEtsyPartnerOrdersInput = {
  /** Report what the import would do and change nothing */
  dryRun: boolean;
  /** Etsy Orders exports as CSV text, at most 10 MB in total */
  files: Array<string>;
  organizationId: string;
  programId: string;
};

/** An input for mutations affecting `InventoryAdjustment` */
export type InventoryAdjustmentInput = {
  createdAt?: Date | null | undefined;
  productId: string;
  quantityChange: number;
  reason: string;
  referenceId?: string | null | undefined;
  rowId?: string | null | undefined;
};

export type InvitePartnerInput = {
  email: string;
  name: string;
  organizationId: string;
  /** How they will be paid, which they confirm, e.g. Zelle */
  payoutMethod: string;
  programId: string;
};

/** An input for mutations affecting `Invoice` */
export type InvoiceInput = {
  billTo?: string | null | undefined;
  companyId?: string | null | undefined;
  contactId?: string | null | undefined;
  createdAt?: Date | null | undefined;
  currency?: string | null | undefined;
  dueDate?: Date | null | undefined;
  invoiceNumber: string;
  issueDate: Date;
  notes?: string | null | undefined;
  organizationId: string;
  paidAt?: Date | null | undefined;
  paymentLinkUrl?: string | null | undefined;
  paymentReference?: string | null | undefined;
  rowId?: string | null | undefined;
  status?: string | null | undefined;
  subtotal?: string | null | undefined;
  taxAmount?: string | null | undefined;
  taxRate?: string | null | undefined;
  total?: string | null | undefined;
  updatedAt?: Date | null | undefined;
};

/** An input for mutations affecting `InvoiceLineItem` */
export type InvoiceLineItemInput = {
  amount: string;
  description: string;
  invoiceId: string;
  productId?: string | null | undefined;
  quantity: string;
  rowId?: string | null | undefined;
  sortOrder?: number | null | undefined;
  unitPrice: string;
};

/** Represents an update to a `Invoice`. Fields that are set will be updated. */
export type InvoicePatch = {
  billTo?: string | null | undefined;
  companyId?: string | null | undefined;
  contactId?: string | null | undefined;
  createdAt?: Date | null | undefined;
  currency?: string | null | undefined;
  dueDate?: Date | null | undefined;
  invoiceNumber?: string | null | undefined;
  issueDate?: Date | null | undefined;
  notes?: string | null | undefined;
  paidAt?: Date | null | undefined;
  paymentLinkUrl?: string | null | undefined;
  paymentReference?: string | null | undefined;
  rowId?: string | null | undefined;
  status?: string | null | undefined;
  subtotal?: string | null | undefined;
  taxAmount?: string | null | undefined;
  taxRate?: string | null | undefined;
  total?: string | null | undefined;
  updatedAt?: Date | null | undefined;
};

/** An input for mutations affecting `OrganizationSetting` */
export type OrganizationSettingInput = {
  accentColor?: string | null | undefined;
  addressLine1?: string | null | undefined;
  addressLine2?: string | null | undefined;
  city?: string | null | undefined;
  companyName?: string | null | undefined;
  contactName?: string | null | undefined;
  contactTitle?: string | null | undefined;
  country?: string | null | undefined;
  createdAt?: Date | null | undefined;
  email?: string | null | undefined;
  entityType?: string | null | undefined;
  hiddenFields?: unknown;
  logoUrl?: string | null | undefined;
  organizationId: string;
  peopleFromBlinkSignups?: boolean | null | undefined;
  peopleFromKeystoneForms?: boolean | null | undefined;
  peopleFromKeystoneNewsletter?: boolean | null | undefined;
  phone?: string | null | undefined;
  postalCode?: string | null | undefined;
  privacyUrl?: string | null | undefined;
  registrationState?: string | null | undefined;
  rowId?: string | null | undefined;
  signerTitle?: string | null | undefined;
  state?: string | null | undefined;
  stateOfFormation?: string | null | undefined;
  timezone?: string | null | undefined;
  updatedAt?: Date | null | undefined;
  website?: string | null | undefined;
};

/** Represents an update to a `OrganizationSetting`. Fields that are set will be updated. */
export type OrganizationSettingPatch = {
  accentColor?: string | null | undefined;
  addressLine1?: string | null | undefined;
  addressLine2?: string | null | undefined;
  city?: string | null | undefined;
  companyName?: string | null | undefined;
  contactName?: string | null | undefined;
  contactTitle?: string | null | undefined;
  country?: string | null | undefined;
  createdAt?: Date | null | undefined;
  email?: string | null | undefined;
  entityType?: string | null | undefined;
  hiddenFields?: unknown;
  logoUrl?: string | null | undefined;
  peopleFromBlinkSignups?: boolean | null | undefined;
  peopleFromKeystoneForms?: boolean | null | undefined;
  peopleFromKeystoneNewsletter?: boolean | null | undefined;
  phone?: string | null | undefined;
  postalCode?: string | null | undefined;
  privacyUrl?: string | null | undefined;
  registrationState?: string | null | undefined;
  rowId?: string | null | undefined;
  signerTitle?: string | null | undefined;
  state?: string | null | undefined;
  stateOfFormation?: string | null | undefined;
  timezone?: string | null | undefined;
  updatedAt?: Date | null | undefined;
  website?: string | null | undefined;
};

export enum PartnerCommissionReversalReason {
  Fraud = 'FRAUD',
  Other = 'OTHER'
}

export enum PartnerConversionDecision {
  Count = 'COUNT',
  Exclude = 'EXCLUDE'
}

/** An input for mutations affecting `Partner` */
export type PartnerInput = {
  agreementSignedOn?: Date | null | undefined;
  companyId?: string | null | undefined;
  createdAt?: Date | null | undefined;
  endedOn?: Date | null | undefined;
  notes?: string | null | undefined;
  organizationId: string;
  ownBuyerIds?: Array<string | null | undefined> | null | undefined;
  pauseReason?: string | null | undefined;
  pausedOn?: Date | null | undefined;
  payoutMethod?: string | null | undefined;
  personId?: string | null | undefined;
  programId: string;
  rowId?: string | null | undefined;
  startedOn?: Date | null | undefined;
  status?: string | null | undefined;
  taxFormStatus?: string | null | undefined;
  updatedAt?: Date | null | undefined;
};

/** An input for mutations affecting `PartnerNonCashItem` */
export type PartnerNonCashItemInput = {
  createdAt?: Date | null | undefined;
  description: string;
  givenOn: Date;
  kind: string;
  note?: string | null | undefined;
  organizationId: string;
  partnerId: string;
  retailValue: string;
  rowId?: string | null | undefined;
  updatedAt?: Date | null | undefined;
};

/** Represents an update to a `PartnerNonCashItem`. Fields that are set will be updated. */
export type PartnerNonCashItemPatch = {
  createdAt?: Date | null | undefined;
  description?: string | null | undefined;
  givenOn?: Date | null | undefined;
  kind?: string | null | undefined;
  note?: string | null | undefined;
  retailValue?: string | null | undefined;
  rowId?: string | null | undefined;
  updatedAt?: Date | null | undefined;
};

/** Represents an update to a `Partner`. Fields that are set will be updated. */
export type PartnerPatch = {
  agreementSignedOn?: Date | null | undefined;
  companyId?: string | null | undefined;
  createdAt?: Date | null | undefined;
  endedOn?: Date | null | undefined;
  notes?: string | null | undefined;
  ownBuyerIds?: Array<string | null | undefined> | null | undefined;
  pauseReason?: string | null | undefined;
  pausedOn?: Date | null | undefined;
  payoutMethod?: string | null | undefined;
  personId?: string | null | undefined;
  rowId?: string | null | undefined;
  startedOn?: Date | null | undefined;
  status?: string | null | undefined;
  taxFormStatus?: string | null | undefined;
  updatedAt?: Date | null | undefined;
};

/** An input for mutations affecting `PartnerProductPick` */
export type PartnerProductPickInput = {
  createdAt?: Date | null | undefined;
  kind: string;
  organizationId: string;
  partnerId: string;
  productId?: string | null | undefined;
  rowId?: string | null | undefined;
  value?: string | null | undefined;
};

/** An input for mutations affecting `PartnerProgram` */
export type PartnerProgramInput = {
  buyerDiscountPercent?: number | null | undefined;
  createdAt?: Date | null | undefined;
  currency?: string | null | undefined;
  etsyShop?: string | null | undefined;
  guideAccent?: string | null | undefined;
  guideLogo?: string | null | undefined;
  guideNotes?: string | null | undefined;
  guidePages?: string | null | undefined;
  guidePosting?: string | null | undefined;
  guideSite?: string | null | undefined;
  haloStoreId?: string | null | undefined;
  haloStoreUrl?: string | null | undefined;
  holdDays?: number | null | undefined;
  linkSite?: string | null | undefined;
  minimumPayout?: string | null | undefined;
  name: string;
  organizationId: string;
  partnerSenderEmail?: string | null | undefined;
  recurringMonths?: number | null | undefined;
  rowId?: string | null | undefined;
  status?: string | null | undefined;
  terms?: string | null | undefined;
  termsVersion?: number | null | undefined;
  termsVersionDate?: Date | null | undefined;
  updatedAt?: Date | null | undefined;
  welcomeMessage?: string | null | undefined;
  welcomeSubject?: string | null | undefined;
};

/** Represents an update to a `PartnerProgram`. Fields that are set will be updated. */
export type PartnerProgramPatch = {
  buyerDiscountPercent?: number | null | undefined;
  createdAt?: Date | null | undefined;
  currency?: string | null | undefined;
  etsyShop?: string | null | undefined;
  guideAccent?: string | null | undefined;
  guideLogo?: string | null | undefined;
  guideNotes?: string | null | undefined;
  guidePages?: string | null | undefined;
  guidePosting?: string | null | undefined;
  guideSite?: string | null | undefined;
  haloStoreId?: string | null | undefined;
  haloStoreUrl?: string | null | undefined;
  holdDays?: number | null | undefined;
  linkSite?: string | null | undefined;
  minimumPayout?: string | null | undefined;
  name?: string | null | undefined;
  partnerSenderEmail?: string | null | undefined;
  recurringMonths?: number | null | undefined;
  rowId?: string | null | undefined;
  status?: string | null | undefined;
  terms?: string | null | undefined;
  termsVersion?: number | null | undefined;
  termsVersionDate?: Date | null | undefined;
  updatedAt?: Date | null | undefined;
  welcomeMessage?: string | null | undefined;
  welcomeSubject?: string | null | undefined;
};

/** An input for mutations affecting `Payment` */
export type PaymentInput = {
  amount: string;
  invoiceId: string;
  method?: string | null | undefined;
  paidAt: Date;
  reference?: string | null | undefined;
  rowId?: string | null | undefined;
};

/** An input for mutations affecting `Person` */
export type PersonInput = {
  avatarUrl?: string | null | undefined;
  createdAt?: Date | null | undefined;
  customFields?: unknown;
  emailConsent?: boolean | null | undefined;
  emails?: Array<string | null | undefined> | null | undefined;
  firstName: string;
  internal?: boolean | null | undefined;
  lastName?: string | null | undefined;
  middleName?: string | null | undefined;
  notes?: string | null | undefined;
  organizationId: string;
  phone?: string | null | undefined;
  referredById?: string | null | undefined;
  rowId?: string | null | undefined;
  tags?: Array<string | null | undefined> | null | undefined;
  updatedAt?: Date | null | undefined;
};

/** Represents an update to a `Person`. Fields that are set will be updated. */
export type PersonPatch = {
  avatarUrl?: string | null | undefined;
  createdAt?: Date | null | undefined;
  customFields?: unknown;
  emailConsent?: boolean | null | undefined;
  emails?: Array<string | null | undefined> | null | undefined;
  firstName?: string | null | undefined;
  internal?: boolean | null | undefined;
  lastName?: string | null | undefined;
  middleName?: string | null | undefined;
  notes?: string | null | undefined;
  phone?: string | null | undefined;
  referredById?: string | null | undefined;
  rowId?: string | null | undefined;
  tags?: Array<string | null | undefined> | null | undefined;
  updatedAt?: Date | null | undefined;
};

/** An input for mutations affecting `Product` */
export type ProductInput = {
  category1?: string | null | undefined;
  category2?: string | null | undefined;
  channels?: Array<string | null | undefined> | null | undefined;
  collections?: Array<string | null | undefined> | null | undefined;
  costPrice?: string | null | undefined;
  createdAt?: Date | null | undefined;
  currentQuantity?: number | null | undefined;
  description?: string | null | undefined;
  fulfillmentType?: string | null | undefined;
  imageUrl?: string | null | undefined;
  imageUrl2?: string | null | undefined;
  imageUrl3?: string | null | undefined;
  isActive?: boolean | null | undefined;
  isRestricted?: boolean | null | undefined;
  listingTemplateId?: string | null | undefined;
  lowStockThreshold?: number | null | undefined;
  name: string;
  organizationId: string;
  retailPrice?: string | null | undefined;
  rowId?: string | null | undefined;
  sku?: string | null | undefined;
  supplierId?: string | null | undefined;
  supplierSku?: string | null | undefined;
  tags?: unknown;
  templateFields?: unknown;
  unitPrice?: string | null | undefined;
  upc?: string | null | undefined;
  updatedAt?: Date | null | undefined;
  weight?: string | null | undefined;
};

/** Represents an update to a `Product`. Fields that are set will be updated. */
export type ProductPatch = {
  category1?: string | null | undefined;
  category2?: string | null | undefined;
  channels?: Array<string | null | undefined> | null | undefined;
  collections?: Array<string | null | undefined> | null | undefined;
  costPrice?: string | null | undefined;
  createdAt?: Date | null | undefined;
  currentQuantity?: number | null | undefined;
  description?: string | null | undefined;
  fulfillmentType?: string | null | undefined;
  imageUrl?: string | null | undefined;
  imageUrl2?: string | null | undefined;
  imageUrl3?: string | null | undefined;
  isActive?: boolean | null | undefined;
  isRestricted?: boolean | null | undefined;
  listingTemplateId?: string | null | undefined;
  lowStockThreshold?: number | null | undefined;
  name?: string | null | undefined;
  retailPrice?: string | null | undefined;
  rowId?: string | null | undefined;
  sku?: string | null | undefined;
  supplierId?: string | null | undefined;
  supplierSku?: string | null | undefined;
  tags?: unknown;
  templateFields?: unknown;
  unitPrice?: string | null | undefined;
  upc?: string | null | undefined;
  updatedAt?: Date | null | undefined;
  weight?: string | null | undefined;
};

/** An input for mutations affecting `Quote` */
export type QuoteInput = {
  additionalItemsLabel?: string | null | undefined;
  additionalTerms?: Array<string | null | undefined> | null | undefined;
  clientEmail?: string | null | undefined;
  clientName?: string | null | undefined;
  companyId?: string | null | undefined;
  contactId?: string | null | undefined;
  convertedInvoiceId?: string | null | undefined;
  createdAt?: Date | null | undefined;
  currency?: string | null | undefined;
  description?: string | null | undefined;
  notes?: string | null | undefined;
  organizationId: string;
  projectType?: string | null | undefined;
  quoteNumber: string;
  rowId?: string | null | undefined;
  status?: string | null | undefined;
  subtotal?: string | null | undefined;
  taxAmount?: string | null | undefined;
  taxRate?: string | null | undefined;
  terms?: string | null | undefined;
  timeRange?: string | null | undefined;
  title: string;
  total?: string | null | undefined;
  updatedAt?: Date | null | undefined;
  validUntil: Date;
};

/** An input for mutations affecting `QuoteLineItem` */
export type QuoteLineItemInput = {
  acceptanceCriteria?: Array<string | null | undefined> | null | undefined;
  amount: string;
  deliverables?: Array<string | null | undefined> | null | undefined;
  description: string;
  estimatedHours?: string | null | undefined;
  hourlyRate?: string | null | undefined;
  maxCapHours?: number | null | undefined;
  minimumBillingMinutes?: number | null | undefined;
  monthlyCapHours?: number | null | undefined;
  pricingType?: string | null | undefined;
  productId?: string | null | undefined;
  quantity: string;
  quoteId: string;
  rowId?: string | null | undefined;
  royaltyBuyoutAmount?: string | null | undefined;
  royaltyPercentage?: string | null | undefined;
  royaltyThreshold?: string | null | undefined;
  royaltyTimeframe?: number | null | undefined;
  royaltyTimeframeUnit?: string | null | undefined;
  sortOrder?: number | null | undefined;
  subtitle?: string | null | undefined;
  unitPrice: string;
  weeklyCapHours?: number | null | undefined;
};

/** Represents an update to a `Quote`. Fields that are set will be updated. */
export type QuotePatch = {
  additionalItemsLabel?: string | null | undefined;
  additionalTerms?: Array<string | null | undefined> | null | undefined;
  clientEmail?: string | null | undefined;
  clientName?: string | null | undefined;
  companyId?: string | null | undefined;
  contactId?: string | null | undefined;
  convertedInvoiceId?: string | null | undefined;
  createdAt?: Date | null | undefined;
  currency?: string | null | undefined;
  description?: string | null | undefined;
  notes?: string | null | undefined;
  projectType?: string | null | undefined;
  quoteNumber?: string | null | undefined;
  rowId?: string | null | undefined;
  status?: string | null | undefined;
  subtotal?: string | null | undefined;
  taxAmount?: string | null | undefined;
  taxRate?: string | null | undefined;
  terms?: string | null | undefined;
  timeRange?: string | null | undefined;
  title?: string | null | undefined;
  total?: string | null | undefined;
  updatedAt?: Date | null | undefined;
  validUntil?: Date | null | undefined;
};

export type RecordPartnerPayoutInput = {
  /**
   * The amount paid; the whole amount owed when omitted, which must
   * reach the program's minimum payout unless it is an ended partner's
   * final payment
   */
  amount?: string | null | undefined;
  /** Their recent posts say they earn from their code */
  disclosureChecked: boolean;
  /** How it was paid; the partner's payout method when omitted */
  method?: string | null | undefined;
  note?: string | null | undefined;
  /**
   * The day it was paid; the workspace's today, in its time zone, when
   * omitted
   */
  paidOn?: Date | null | undefined;
  partnerId: string;
  /** The payment's reference, e.g. a transaction id */
  reference?: string | null | undefined;
};

/** An input for mutations affecting `ReferralCode` */
export type ReferralCodeInput = {
  active?: boolean | null | undefined;
  channel?: string | null | undefined;
  code: string;
  createdAt?: Date | null | undefined;
  etsyCouponOffAt?: Date | null | undefined;
  etsyCouponPending?: boolean | null | undefined;
  organizationId: string;
  partnerId: string;
  rowId?: string | null | undefined;
  updatedAt?: Date | null | undefined;
};

/** Represents an update to a `ReferralCode`. Fields that are set will be updated. */
export type ReferralCodePatch = {
  active?: boolean | null | undefined;
  channel?: string | null | undefined;
  createdAt?: Date | null | undefined;
  etsyCouponOffAt?: Date | null | undefined;
  etsyCouponPending?: boolean | null | undefined;
  rowId?: string | null | undefined;
  updatedAt?: Date | null | undefined;
};

export type ResendPartnerStatementInput = {
  payoutId: string;
};

export type ResolvePartnerConversionInput = {
  /**
   * Corrected base for COUNT, required for an order in another currency
   * and for one held after a partial refund (the base left after it)
   */
  baseAmount?: string | null | undefined;
  conversionId: string;
  decision: PartnerConversionDecision;
  note?: string | null | undefined;
};

export type ReversePartnerCommissionInput = {
  commissionId: string;
  note?: string | null | undefined;
  reason: PartnerCommissionReversalReason;
};

export type ReviewPartnerCodeRequestInput = {
  /** True gives them the code, false declines it */
  approve: boolean;
  requestId: string;
};

/** An input for mutations affecting `SavedView` */
export type SavedViewInput = {
  createdAt?: Date | null | undefined;
  entity: string;
  filters?: unknown;
  name: string;
  organizationId: string;
  position?: number | null | undefined;
  rowId?: string | null | undefined;
  updatedAt?: Date | null | undefined;
};

/** Represents an update to a `SavedView`. Fields that are set will be updated. */
export type SavedViewPatch = {
  createdAt?: Date | null | undefined;
  entity?: string | null | undefined;
  filters?: unknown;
  name?: string | null | undefined;
  position?: number | null | undefined;
  rowId?: string | null | undefined;
  updatedAt?: Date | null | undefined;
};

export type SendPartnerOnboardingInput = {
  /**
   * The agreement to send in place of the program's. Its blanks are
   * filled the same way. The program's agreement, filled in for the
   * partner (see Partner.agreementDraft), when omitted
   */
  agreement?: string | null | undefined;
  partnerId: string;
};

export type SetCommissionRuleInput = {
  /**
   * First sale date the rule applies to. Today (the workspace's, in its
   * time zone) for a first rule, else 30 days from today, the notice the
   * partner agreement gives
   */
  effectiveOn?: Date | null | undefined;
  /** A partner's rule only: back to the program's default */
  followDefault?: boolean | null | undefined;
  /** Rates by approved sales, the first level at 0 */
  levels?: Array<CommissionLevelInput> | null | undefined;
  organizationId: string;
  /** A partner's own rule; the program's default when omitted */
  partnerId?: string | null | undefined;
  programId: string;
  /** Fixed rate as a fraction, e.g. 0.15 for 15% */
  rate?: string | null | undefined;
};

export type SetWorkspaceModuleInput = {
  enabled: boolean;
  moduleId: string;
  organizationId: string;
};

/** All input for the `updateCompany` mutation. */
export type UpdateCompanyInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** An object where the defined keys will be set on the `Company` being updated. */
  patch: CompanyPatch;
  rowId: string;
};

/** All input for the `updateCompanyMember` mutation. */
export type UpdateCompanyMemberInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** An object where the defined keys will be set on the `CompanyMember` being updated. */
  patch: CompanyMemberPatch;
  rowId: string;
};

/** All input for the `updateCustomField` mutation. */
export type UpdateCustomFieldInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** An object where the defined keys will be set on the `CustomField` being updated. */
  patch: CustomFieldPatch;
  rowId: string;
};

/** All input for the `updateDocumentNumberingConfig` mutation. */
export type UpdateDocumentNumberingConfigInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** An object where the defined keys will be set on the `DocumentNumberingConfig` being updated. */
  patch: DocumentNumberingConfigPatch;
  rowId: string;
};

/** All input for the `updateEmailRecipient` mutation. */
export type UpdateEmailRecipientInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** An object where the defined keys will be set on the `EmailRecipient` being updated. */
  patch: EmailRecipientPatch;
  rowId: string;
};

/** All input for the `updateInvoice` mutation. */
export type UpdateInvoiceInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** An object where the defined keys will be set on the `Invoice` being updated. */
  patch: InvoicePatch;
  rowId: string;
};

/** All input for the `updateOrganizationSetting` mutation. */
export type UpdateOrganizationSettingInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** An object where the defined keys will be set on the `OrganizationSetting` being updated. */
  patch: OrganizationSettingPatch;
  rowId: string;
};

/** All input for the `updatePartner` mutation. */
export type UpdatePartnerInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** An object where the defined keys will be set on the `Partner` being updated. */
  patch: PartnerPatch;
  rowId: string;
};

/** All input for the `updatePartnerNonCashItem` mutation. */
export type UpdatePartnerNonCashItemInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** An object where the defined keys will be set on the `PartnerNonCashItem` being updated. */
  patch: PartnerNonCashItemPatch;
  rowId: string;
};

/** All input for the `updatePartnerProgram` mutation. */
export type UpdatePartnerProgramInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** An object where the defined keys will be set on the `PartnerProgram` being updated. */
  patch: PartnerProgramPatch;
  rowId: string;
};

/** All input for the `updatePerson` mutation. */
export type UpdatePersonInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** An object where the defined keys will be set on the `Person` being updated. */
  patch: PersonPatch;
  rowId: string;
};

/** All input for the `updateProduct` mutation. */
export type UpdateProductInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** An object where the defined keys will be set on the `Product` being updated. */
  patch: ProductPatch;
  rowId: string;
};

/** All input for the `updateQuote` mutation. */
export type UpdateQuoteInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** An object where the defined keys will be set on the `Quote` being updated. */
  patch: QuotePatch;
  rowId: string;
};

/** All input for the `updateReferralCode` mutation. */
export type UpdateReferralCodeInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** An object where the defined keys will be set on the `ReferralCode` being updated. */
  patch: ReferralCodePatch;
  rowId: string;
};

/** All input for the `updateSavedView` mutation. */
export type UpdateSavedViewInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** An object where the defined keys will be set on the `SavedView` being updated. */
  patch: SavedViewPatch;
  rowId: string;
};

export type VoidPartnerPayoutInput = {
  payoutId: string;
  reason?: string | null | undefined;
};

export type AllCompaniesQueryVariables = Exact<{
  organizationId: string;
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type AllCompaniesQuery = { companies: { pageInfo: { hasNextPage: boolean, endCursor: string | null }, nodes: Array<{ rowId: string, organizationId: string, name: string, website: string | null, industry: string | null, phone: string | null, email: string | null, addressLine1: string | null, addressLine2: string | null, city: string | null, state: string | null, postalCode: string | null, country: string | null, notes: string | null, customFields: unknown, createdAt: string | null, updatedAt: string | null } | null> } | null };

export type CreateCompanyMutationVariables = Exact<{
  input: CreateCompanyInput;
}>;


export type CreateCompanyMutation = { createCompany: { company: { rowId: string, name: string } | null } | null };

export type UpdateCompanyMutationVariables = Exact<{
  input: UpdateCompanyInput;
}>;


export type UpdateCompanyMutation = { updateCompany: { company: { rowId: string, name: string } | null } | null };

export type DeleteCompanyMutationVariables = Exact<{
  input: DeleteCompanyInput;
}>;


export type DeleteCompanyMutation = { deleteCompany: { deletedCompanyId: string | null } | null };

export type CompanyMembersByCompanyQueryVariables = Exact<{
  companyId: string;
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type CompanyMembersByCompanyQuery = { companyMembers: { pageInfo: { hasNextPage: boolean, endCursor: string | null }, nodes: Array<{ rowId: string, companyId: string, personId: string, title: string | null, isPrimary: boolean | null, createdAt: string | null, person: { rowId: string, firstName: string, lastName: string } | null } | null> } | null };

export type CompanyMembersByPersonQueryVariables = Exact<{
  personId: string;
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type CompanyMembersByPersonQuery = { companyMembers: { pageInfo: { hasNextPage: boolean, endCursor: string | null }, nodes: Array<{ rowId: string, companyId: string, personId: string, title: string | null, isPrimary: boolean | null, createdAt: string | null, company: { rowId: string, name: string } | null } | null> } | null };

export type CreateCompanyMemberMutationVariables = Exact<{
  input: CreateCompanyMemberInput;
}>;


export type CreateCompanyMemberMutation = { createCompanyMember: { companyMember: { rowId: string, companyId: string, personId: string, title: string | null, isPrimary: boolean | null } | null } | null };

export type UpdateCompanyMemberMutationVariables = Exact<{
  input: UpdateCompanyMemberInput;
}>;


export type UpdateCompanyMemberMutation = { updateCompanyMember: { companyMember: { rowId: string, title: string | null, isPrimary: boolean | null } | null } | null };

export type DeleteCompanyMemberMutationVariables = Exact<{
  input: DeleteCompanyMemberInput;
}>;


export type DeleteCompanyMemberMutation = { deleteCompanyMember: { deletedCompanyMemberId: string | null } | null };

export type WorkspaceCompanyMembersQueryVariables = Exact<{
  organizationId: string;
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type WorkspaceCompanyMembersQuery = { companyMembers: { pageInfo: { hasNextPage: boolean, endCursor: string | null }, nodes: Array<{ rowId: string, companyId: string, personId: string } | null> } | null };

export type WorkspaceCreditsQueryVariables = Exact<{
  organizationId: string;
}>;


export type WorkspaceCreditsQuery = { creditTransactions: { nodes: Array<{ rowId: string, organizationId: string, currency: string, amount: string, kind: string, invoiceId: string | null, paymentId: string | null, note: string | null, createdAt: string | null } | null> } | null };

export type ApplyInvoiceCreditMutationVariables = Exact<{
  input: ApplyInvoiceCreditInput;
}>;


export type ApplyInvoiceCreditMutation = { applyInvoiceCredit: { creditTransactionId: string, amountApplied: string, remainingCredit: string, invoiceOutstanding: string } | null };

export type CustomFieldsQueryVariables = Exact<{
  organizationId: string;
}>;


export type CustomFieldsQuery = { customFields: { nodes: Array<{ rowId: string, entity: string, label: string, type: string, options: unknown, position: number } | null> } | null };

export type CreateCustomFieldMutationVariables = Exact<{
  input: CreateCustomFieldInput;
}>;


export type CreateCustomFieldMutation = { createCustomField: { customField: { rowId: string } | null } | null };

export type UpdateCustomFieldMutationVariables = Exact<{
  input: UpdateCustomFieldInput;
}>;


export type UpdateCustomFieldMutation = { updateCustomField: { customField: { rowId: string } | null } | null };

export type DeleteCustomFieldMutationVariables = Exact<{
  input: DeleteCustomFieldInput;
}>;


export type DeleteCustomFieldMutation = { deleteCustomField: { deletedCustomFieldId: string | null } | null };

export type DocumentNumberingConfigsQueryVariables = Exact<{
  organizationId: string;
}>;


export type DocumentNumberingConfigsQuery = { documentNumberingConfigs: { nodes: Array<{ rowId: string, organizationId: string, companyId: string | null, documentType: string, globalPrefix: string | null, prefix: string, separator: string, dateFormat: string | null, idStrategy: string, sequentialPadding: number, randomLength: number, nextSequentialNumber: number } | null> } | null };

export type CreateDocumentNumberingConfigMutationVariables = Exact<{
  input: CreateDocumentNumberingConfigInput;
}>;


export type CreateDocumentNumberingConfigMutation = { createDocumentNumberingConfig: { documentNumberingConfig: { rowId: string, globalPrefix: string | null, prefix: string, separator: string, dateFormat: string | null, idStrategy: string, sequentialPadding: number, randomLength: number } | null } | null };

export type UpdateDocumentNumberingConfigMutationVariables = Exact<{
  input: UpdateDocumentNumberingConfigInput;
}>;


export type UpdateDocumentNumberingConfigMutation = { updateDocumentNumberingConfig: { documentNumberingConfig: { rowId: string, globalPrefix: string | null, prefix: string, separator: string, dateFormat: string | null, idStrategy: string, sequentialPadding: number, randomLength: number } | null } | null };

export type DeleteDocumentNumberingConfigMutationVariables = Exact<{
  input: DeleteDocumentNumberingConfigInput;
}>;


export type DeleteDocumentNumberingConfigMutation = { deleteDocumentNumberingConfig: { deletedDocumentNumberingConfigId: string | null } | null };

export type GenerateDocumentNumberMutationVariables = Exact<{
  input: GenerateDocumentNumberInput;
}>;


export type GenerateDocumentNumberMutation = { generateDocumentNumber: { documentNumber: string } | null };

export type EmailCampaignsQueryVariables = Exact<{
  organizationId: string;
}>;


export type EmailCampaignsQuery = { emailCampaigns: { nodes: Array<{ rowId: string, name: string, subject: string, status: string, sentAt: string | null, scheduledAt: string | null, createdAt: string | null, updatedAt: string | null, emailRecipientsByCampaignId: { nodes: Array<{ rowId: string, status: string, sentAt: string | null, deliveredAt: string | null, openedAt: string | null, repliedAt: string | null } | null> } } | null> } | null };

export type EmailCampaignQueryVariables = Exact<{
  rowId: string;
}>;


export type EmailCampaignQuery = { emailCampaign: { rowId: string, organizationId: string, name: string, fromAddress: string, replyTo: string | null, subject: string, html: string, text: string, status: string, sentAt: string | null, scheduledAt: string | null, createdAt: string | null, updatedAt: string | null, emailRecipientsByCampaignId: { nodes: Array<{ rowId: string, campaignId: string, personId: string | null, email: string, variables: unknown, status: string, error: string | null, sentAt: string | null, deliveredAt: string | null, openedAt: string | null, openCount: number, clickedAt: string | null, repliedAt: string | null, createdAt: string | null } | null> } } | null };

export type EmailRecipientsByPersonQueryVariables = Exact<{
  personId: string;
}>;


export type EmailRecipientsByPersonQuery = { emailRecipients: { nodes: Array<{ rowId: string, campaignId: string, email: string, status: string, error: string | null, sentAt: string | null, deliveredAt: string | null, openedAt: string | null, openCount: number, repliedAt: string | null, campaign: { rowId: string, name: string, subject: string } | null } | null> } | null };

export type EmailSendingQueryVariables = Exact<{
  organizationId: string;
}>;


export type EmailSendingQuery = { emailSending: { connected: boolean, domains: Array<string>, contactsLinked: boolean } };

export type DeleteEmailCampaignMutationVariables = Exact<{
  input: DeleteEmailCampaignInput;
}>;


export type DeleteEmailCampaignMutation = { deleteEmailCampaign: { deletedEmailCampaignId: string | null } | null };

export type UpdateEmailRecipientMutationVariables = Exact<{
  input: UpdateEmailRecipientInput;
}>;


export type UpdateEmailRecipientMutation = { updateEmailRecipient: { emailRecipient: { rowId: string, repliedAt: string | null } | null } | null };

export type ConnectHeraldMutationVariables = Exact<{
  input: ConnectHeraldInput;
}>;


export type ConnectHeraldMutation = { connectHerald: { connected: boolean, domains: Array<string>, contactsLinked: boolean } };

export type LinkHeraldContactsMutationVariables = Exact<{
  organizationId: string;
}>;


export type LinkHeraldContactsMutation = { linkHeraldContacts: { connected: boolean, domains: Array<string>, contactsLinked: boolean } };

export type WorkspaceEmailEngagementQueryVariables = Exact<{
  organizationId: string;
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type WorkspaceEmailEngagementQuery = { emailRecipients: { pageInfo: { hasNextPage: boolean, endCursor: string | null }, nodes: Array<{ personId: string | null, campaignId: string, status: string, sentAt: string | null, openedAt: string | null, clickedAt: string | null, repliedAt: string | null } | null> } | null };

export type HeraldEmailActivityQueryVariables = Exact<{
  organizationId: string;
  personId?: string | null | undefined;
  since?: Date | null | undefined;
  first?: number | null | undefined;
  offset?: number | null | undefined;
}>;


export type HeraldEmailActivityQuery = { heraldEmailActivity: { connected: boolean, hasMore: boolean, copies: Array<{ messageId: string, personId: string, email: string, broadcastId: string | null, broadcastName: string | null, subject: string, state: string, sentAt: string, openedAt: string | null, openCount: number, clickedAt: string | null, repliedAt: string | null }> } };

export type AllInvoicesQueryVariables = Exact<{
  organizationId: string;
}>;


export type AllInvoicesQuery = { invoices: { nodes: Array<{ rowId: string, organizationId: string, invoiceNumber: string, companyId: string | null, contactId: string | null, billTo: string | null, status: string, issueDate: string, dueDate: string | null, notes: string | null, subtotal: string | null, taxRate: string | null, taxAmount: string | null, total: string | null, currency: string | null, paidAt: string | null, paymentReference: string | null, paymentLinkUrl: string | null, createdAt: string | null, updatedAt: string | null, company: { rowId: string, name: string } | null, contact: { rowId: string, firstName: string, lastName: string } | null, invoiceLineItems: { nodes: Array<{ rowId: string, invoiceId: string, productId: string | null, description: string, quantity: string, unitPrice: string, amount: string, sortOrder: number | null } | null> }, payments: { nodes: Array<{ rowId: string, invoiceId: string, amount: string, paidAt: string, reference: string | null, method: string | null } | null> } } | null> } | null };

export type CreateInvoiceMutationVariables = Exact<{
  input: CreateInvoiceInput;
}>;


export type CreateInvoiceMutation = { createInvoice: { invoice: { rowId: string, invoiceNumber: string } | null } | null };

export type UpdateInvoiceMutationVariables = Exact<{
  input: UpdateInvoiceInput;
}>;


export type UpdateInvoiceMutation = { updateInvoice: { invoice: { rowId: string, invoiceNumber: string } | null } | null };

export type DeleteInvoiceMutationVariables = Exact<{
  input: DeleteInvoiceInput;
}>;


export type DeleteInvoiceMutation = { deleteInvoice: { deletedInvoiceId: string | null } | null };

export type CreateInvoiceLineItemMutationVariables = Exact<{
  input: CreateInvoiceLineItemInput;
}>;


export type CreateInvoiceLineItemMutation = { createInvoiceLineItem: { invoiceLineItem: { rowId: string } | null } | null };

export type DeleteInvoiceLineItemMutationVariables = Exact<{
  input: DeleteInvoiceLineItemInput;
}>;


export type DeleteInvoiceLineItemMutation = { deleteInvoiceLineItem: { deletedInvoiceLineItemId: string | null } | null };

export type CreatePaymentMutationVariables = Exact<{
  input: CreatePaymentInput;
}>;


export type CreatePaymentMutation = { createPayment: { payment: { rowId: string } | null } | null };

export type DeletePaymentMutationVariables = Exact<{
  input: DeletePaymentInput;
}>;


export type DeletePaymentMutation = { deletePayment: { deletedPaymentId: string | null } | null };

export type PaidInvoiceTotalsQueryVariables = Exact<{
  organizationId: string;
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type PaidInvoiceTotalsQuery = { invoices: { pageInfo: { hasNextPage: boolean, endCursor: string | null }, nodes: Array<{ rowId: string, companyId: string | null, contactId: string | null, total: string | null, currency: string | null } | null> } | null };

export type CompanyInvoicesQueryVariables = Exact<{
  companyId: string;
}>;


export type CompanyInvoicesQuery = { invoices: { nodes: Array<{ rowId: string, invoiceNumber: string, status: string, issueDate: string, dueDate: string | null, total: string | null, currency: string | null } | null> } | null };

export type ContactInvoicesQueryVariables = Exact<{
  organizationId: string;
  contactId: string;
}>;


export type ContactInvoicesQuery = { invoices: { nodes: Array<{ rowId: string, invoiceNumber: string, status: string, issueDate: string, dueDate: string | null, total: string | null, currency: string | null } | null> } | null };

export type PartnerProductPickFieldsFragment = { rowId: string, kind: string, value: string | null, productId: string | null, createdAt: string | null, product: { rowId: string, name: string, sku: string | null } | null };

export type PartnerProductPicksQueryVariables = Exact<{
  partnerId: string;
}>;


export type PartnerProductPicksQuery = { partnerProductPicks: { nodes: Array<{ rowId: string, kind: string, value: string | null, productId: string | null, createdAt: string | null, product: { rowId: string, name: string, sku: string | null } | null } | null> } | null };

export type CreatePartnerProductPickMutationVariables = Exact<{
  input: CreatePartnerProductPickInput;
}>;


export type CreatePartnerProductPickMutation = { createPartnerProductPick: { partnerProductPick: { rowId: string, kind: string, value: string | null, productId: string | null, createdAt: string | null, product: { rowId: string, name: string, sku: string | null } | null } | null } | null };

export type DeletePartnerProductPickMutationVariables = Exact<{
  input: DeletePartnerProductPickInput;
}>;


export type DeletePartnerProductPickMutation = { deletePartnerProductPick: { deletedPartnerProductPickId: string | null } | null };

export type PartnerFeedPreviewQueryVariables = Exact<{
  partnerId: string;
}>;


export type PartnerFeedPreviewQuery = { partnerFeed: { live: boolean, offReason: string | null, items: Array<{ name: string, imageUrl: string | null, price: string | null, fromPrice: boolean, currency: string, etsyUrl: string, category: string | null, collections: Array<string> }> } };

export type PartnerSiteKeysQueryVariables = Exact<{
  partnerId: string;
}>;


export type PartnerSiteKeysQuery = { apiKeys: { nodes: Array<{ rowId: string, name: string, prefix: string, createdAt: string | null, lastUsedAt: string | null, revokedAt: string | null } | null> } | null };

export type CreatePartnerSiteKeyMutationVariables = Exact<{
  input: CreatePartnerSiteKeyInput;
}>;


export type CreatePartnerSiteKeyMutation = { createPartnerSiteKey: { rowId: string, name: string, prefix: string, createdAt: string, secret: string } };

export type RevokeApiKeyMutationVariables = Exact<{
  rowId: string;
}>;


export type RevokeApiKeyMutation = { revokeApiKey: boolean };

export type PartnerProgramFieldsFragment = { rowId: string, organizationId: string, name: string, status: string, currency: string, holdDays: number, minimumPayout: string, etsyShop: string | null, buyerDiscountPercent: number, terms: string | null, termsVersion: number, termsVersionDate: string, partnerSenderEmail: string | null, welcomeSubject: string | null, welcomeMessage: string | null, linkSite: string | null, recurringMonths: number | null, haloStoreId: string | null, haloStoreUrl: string | null, guideSite: string | null, guideAccent: string | null, guideLogo: string | null, guidePages: string | null, guideNotes: string | null, guidePosting: string | null, dashboardUrl: string | null, createdAt: string | null };

export type CommissionRuleFieldsFragment = { rowId: string, programId: string, partnerId: string | null, kind: string, rate: string | null, levels: unknown, effectiveOn: string | null, createdAt: string | null };

export type ReferralCodeFieldsFragment = { rowId: string, partnerId: string, code: string, channel: string, active: boolean, etsyCouponOffAt: string | null, etsyCouponPending: boolean, createdAt: string | null };

export type PartnerFieldsFragment = { rowId: string, organizationId: string, programId: string, personId: string | null, companyId: string | null, status: string, startedOn: string, endedOn: string | null, payoutMethod: string | null, taxFormStatus: string, ownBuyerIds: Array<string | null>, levelSales: string, notes: string | null, pausedOn: string | null, pauseReason: string | null, agreementSignedOn: string | null, agreementVersion: string | null, agreementTermsVersion: number | null, person: { rowId: string, firstName: string, middleName: string | null, lastName: string } | null, company: { rowId: string, name: string } | null, referralCodes: { nodes: Array<{ rowId: string, partnerId: string, code: string, channel: string, active: boolean, etsyCouponOffAt: string | null, etsyCouponPending: boolean, createdAt: string | null } | null> } };

export type PartnerProgramsQueryVariables = Exact<{
  organizationId: string;
}>;


export type PartnerProgramsQuery = { partnerPrograms: { nodes: Array<{ rowId: string, organizationId: string, name: string, status: string, currency: string, holdDays: number, minimumPayout: string, etsyShop: string | null, buyerDiscountPercent: number, terms: string | null, termsVersion: number, termsVersionDate: string, partnerSenderEmail: string | null, welcomeSubject: string | null, welcomeMessage: string | null, linkSite: string | null, recurringMonths: number | null, haloStoreId: string | null, haloStoreUrl: string | null, guideSite: string | null, guideAccent: string | null, guideLogo: string | null, guidePages: string | null, guideNotes: string | null, guidePosting: string | null, dashboardUrl: string | null, createdAt: string | null } | null> } | null };

export type CreatePartnerProgramMutationVariables = Exact<{
  input: CreatePartnerProgramInput;
}>;


export type CreatePartnerProgramMutation = { createPartnerProgram: { partnerProgram: { rowId: string, organizationId: string, name: string, status: string, currency: string, holdDays: number, minimumPayout: string, etsyShop: string | null, buyerDiscountPercent: number, terms: string | null, termsVersion: number, termsVersionDate: string, partnerSenderEmail: string | null, welcomeSubject: string | null, welcomeMessage: string | null, linkSite: string | null, recurringMonths: number | null, haloStoreId: string | null, haloStoreUrl: string | null, guideSite: string | null, guideAccent: string | null, guideLogo: string | null, guidePages: string | null, guideNotes: string | null, guidePosting: string | null, dashboardUrl: string | null, createdAt: string | null } | null } | null };

export type UpdatePartnerProgramMutationVariables = Exact<{
  input: UpdatePartnerProgramInput;
}>;


export type UpdatePartnerProgramMutation = { updatePartnerProgram: { partnerProgram: { rowId: string, organizationId: string, name: string, status: string, currency: string, holdDays: number, minimumPayout: string, etsyShop: string | null, buyerDiscountPercent: number, terms: string | null, termsVersion: number, termsVersionDate: string, partnerSenderEmail: string | null, welcomeSubject: string | null, welcomeMessage: string | null, linkSite: string | null, recurringMonths: number | null, haloStoreId: string | null, haloStoreUrl: string | null, guideSite: string | null, guideAccent: string | null, guideLogo: string | null, guidePages: string | null, guideNotes: string | null, guidePosting: string | null, dashboardUrl: string | null, createdAt: string | null } | null } | null };

export type CommissionRulesQueryVariables = Exact<{
  organizationId: string;
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type CommissionRulesQuery = { commissionRules: { pageInfo: { hasNextPage: boolean, endCursor: string | null }, nodes: Array<{ rowId: string, programId: string, partnerId: string | null, kind: string, rate: string | null, levels: unknown, effectiveOn: string | null, createdAt: string | null } | null> } | null };

export type SetCommissionRuleMutationVariables = Exact<{
  input: SetCommissionRuleInput;
}>;


export type SetCommissionRuleMutation = { setCommissionRule: { commissionRule: { rowId: string, programId: string, partnerId: string | null, kind: string, rate: string | null, levels: unknown, effectiveOn: string | null, createdAt: string | null } | null } | null };

export type CancelCommissionRuleChangeMutationVariables = Exact<{
  input: CancelCommissionRuleChangeInput;
}>;


export type CancelCommissionRuleChangeMutation = { cancelCommissionRuleChange: { cancelledCount: number } | null };

export type PartnersQueryVariables = Exact<{
  organizationId: string;
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type PartnersQuery = { partners: { pageInfo: { hasNextPage: boolean, endCursor: string | null }, nodes: Array<{ rowId: string, organizationId: string, programId: string, personId: string | null, companyId: string | null, status: string, startedOn: string, endedOn: string | null, payoutMethod: string | null, taxFormStatus: string, ownBuyerIds: Array<string | null>, levelSales: string, notes: string | null, pausedOn: string | null, pauseReason: string | null, agreementSignedOn: string | null, agreementVersion: string | null, agreementTermsVersion: number | null, person: { rowId: string, firstName: string, middleName: string | null, lastName: string } | null, company: { rowId: string, name: string } | null, referralCodes: { nodes: Array<{ rowId: string, partnerId: string, code: string, channel: string, active: boolean, etsyCouponOffAt: string | null, etsyCouponPending: boolean, createdAt: string | null } | null> } } | null> } | null };

export type PartnerQueryVariables = Exact<{
  rowId: string;
}>;


export type PartnerQuery = { partner: { onboardingDocumentId: string | null, onboardingSentOn: string | null, onboardingPartnerSignedOn: string | null, onboardingSignUrl: string | null, taxFormReceivedOn: string | null, taxFormUrl: string | null, welcomeSentOn: string | null, dispatchHeldOn: string | null, agreementText: string | null, agreementSha256: string | null, agreementSentAt: string | null, rowId: string, organizationId: string, programId: string, personId: string | null, companyId: string | null, status: string, startedOn: string, endedOn: string | null, payoutMethod: string | null, taxFormStatus: string, ownBuyerIds: Array<string | null>, levelSales: string, notes: string | null, pausedOn: string | null, pauseReason: string | null, agreementSignedOn: string | null, agreementVersion: string | null, agreementTermsVersion: number | null, agreementDraft: { text: string, blanks: Array<string> } | null, person: { rowId: string, emails: Array<string | null> | null, firstName: string, middleName: string | null, lastName: string } | null, company: { rowId: string, email: string | null, name: string } | null, referralCodes: { nodes: Array<{ rowId: string, partnerId: string, code: string, channel: string, active: boolean, etsyCouponOffAt: string | null, etsyCouponPending: boolean, createdAt: string | null } | null> } } | null };

export type ContactPartnersQueryVariables = Exact<{
  personId?: string | null | undefined;
  companyId?: string | null | undefined;
}>;


export type ContactPartnersQuery = { partners: { nodes: Array<{ rowId: string } | null> } | null };

export type CreatePartnerMutationVariables = Exact<{
  input: CreatePartnerInput;
}>;


export type CreatePartnerMutation = { createPartner: { partner: { rowId: string } | null } | null };

export type UpdatePartnerMutationVariables = Exact<{
  input: UpdatePartnerInput;
}>;


export type UpdatePartnerMutation = { updatePartner: { partner: { rowId: string, status: string, endedOn: string | null, pausedOn: string | null, pauseReason: string | null, agreementSignedOn: string | null } | null } | null };

export type DeletePartnerMutationVariables = Exact<{
  input: DeletePartnerInput;
}>;


export type DeletePartnerMutation = { deletePartner: { deletedPartnerId: string | null } | null };

export type CreateReferralCodeMutationVariables = Exact<{
  input: CreateReferralCodeInput;
}>;


export type CreateReferralCodeMutation = { createReferralCode: { referralCode: { rowId: string, partnerId: string, code: string, channel: string, active: boolean, etsyCouponOffAt: string | null, etsyCouponPending: boolean, createdAt: string | null } | null } | null };

export type UpdateReferralCodeMutationVariables = Exact<{
  input: UpdateReferralCodeInput;
}>;


export type UpdateReferralCodeMutation = { updateReferralCode: { referralCode: { rowId: string, partnerId: string, code: string, channel: string, active: boolean, etsyCouponOffAt: string | null, etsyCouponPending: boolean, createdAt: string | null } | null } | null };

export type DeleteReferralCodeMutationVariables = Exact<{
  input: DeleteReferralCodeInput;
}>;


export type DeleteReferralCodeMutation = { deleteReferralCode: { deletedReferralCodeId: string | null } | null };

export type PartnerStatementsQueryVariables = Exact<{
  organizationId: string;
  programId: string;
  asOf?: Date | null | undefined;
}>;


export type PartnerStatementsQuery = { partnerStatements: Array<{ partnerId: string, partnerName: string, lifetimeSales: string, levelSales: string, currentRate: string, earned: string, paid: string, owed: string, clawedBack: string, writtenOff: string, payNow: boolean, finalPayment: boolean, pendingCount: number, pendingAmount: string, dueCount: number, reviewCount: number, conversionCount: number }> };

export type PartnerConversionsQueryVariables = Exact<{
  partnerId: string;
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type PartnerConversionsQuery = { conversions: { pageInfo: { hasNextPage: boolean, endCursor: string | null }, nodes: Array<{ rowId: string, referralCodeId: string | null, code: string, channel: string, externalOrderId: string, occurredOn: string, baseAmount: string, currency: string, state: string, reviewReason: string | null, commissions: { nodes: Array<{ rowId: string, amount: string, rate: string, status: string, holdUntil: string, reversalReason: string | null } | null> } } | null> } | null };

export type PartnerPayoutsQueryVariables = Exact<{
  partnerId: string;
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type PartnerPayoutsQuery = { payouts: { pageInfo: { hasNextPage: boolean, endCursor: string | null }, nodes: Array<{ rowId: string, amount: string, currency: string, paidOn: string, method: string | null, reference: string | null, note: string | null, origin: string, statementSentAt: string | null, voidedAt: string | null, voidReason: string | null } | null> } | null };

export type PartnerNonCashItemFieldsFragment = { rowId: string, kind: string, description: string, retailValue: string, givenOn: string, note: string | null };

export type PartnerNonCashItemsQueryVariables = Exact<{
  partnerId: string;
}>;


export type PartnerNonCashItemsQuery = { partnerNonCashItems: { nodes: Array<{ rowId: string, kind: string, description: string, retailValue: string, givenOn: string, note: string | null } | null> } | null };

export type CreatePartnerNonCashItemMutationVariables = Exact<{
  input: CreatePartnerNonCashItemInput;
}>;


export type CreatePartnerNonCashItemMutation = { createPartnerNonCashItem: { partnerNonCashItem: { rowId: string, kind: string, description: string, retailValue: string, givenOn: string, note: string | null } | null } | null };

export type UpdatePartnerNonCashItemMutationVariables = Exact<{
  input: UpdatePartnerNonCashItemInput;
}>;


export type UpdatePartnerNonCashItemMutation = { updatePartnerNonCashItem: { partnerNonCashItem: { rowId: string, kind: string, description: string, retailValue: string, givenOn: string, note: string | null } | null } | null };

export type DeletePartnerNonCashItemMutationVariables = Exact<{
  input: DeletePartnerNonCashItemInput;
}>;


export type DeletePartnerNonCashItemMutation = { deletePartnerNonCashItem: { deletedPartnerNonCashItemId: string | null } | null };

export type ImportEtsyPartnerOrdersMutationVariables = Exact<{
  input: ImportEtsyPartnerOrdersInput;
}>;


export type ImportEtsyPartnerOrdersMutation = { importEtsyPartnerOrders: { dryRun: boolean, parsedRows: number, codedRows: number, newConversions: number, updatedConversions: number, unchangedConversions: number, beforeStart: number, otherProgramOrders: number, refundedConversions: number, reducedConversions: number, verifiedAgainstSync: number, missingCommissionRule: boolean, usedAfterEnd: Array<{ code: string, partnerId: string, partnerName: string, orders: number, latestOn: string }>, unmatchedCodes: Array<{ code: string, orders: number }>, review: Array<{ externalOrderId: string, partnerId: string, partnerName: string, reason: string }>, perPartner: Array<{ partnerId: string, partnerName: string, newCount: number, newBase: string, newCommission: string }> } | null };

export type ReviewConversionsQueryVariables = Exact<{
  organizationId: string;
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type ReviewConversionsQuery = { conversions: { pageInfo: { hasNextPage: boolean, endCursor: string | null }, nodes: Array<{ rowId: string, partnerId: string, externalOrderId: string, occurredOn: string, baseAmount: string, currency: string, reviewReason: string | null, facts: unknown } | null> } | null };

export type ResolvePartnerConversionMutationVariables = Exact<{
  input: ResolvePartnerConversionInput;
}>;


export type ResolvePartnerConversionMutation = { resolvePartnerConversion: { conversion: { rowId: string, state: string } | null } | null };

export type StatusCommissionsQueryVariables = Exact<{
  organizationId: string;
  status: string;
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type StatusCommissionsQuery = { commissions: { pageInfo: { hasNextPage: boolean, endCursor: string | null }, nodes: Array<{ rowId: string, partnerId: string, amount: string, rate: string, currency: string, status: string, holdUntil: string, conversion: { rowId: string, externalOrderId: string, occurredOn: string, baseAmount: string } | null } | null> } | null };

export type ApprovePartnerCommissionsMutationVariables = Exact<{
  input: ApprovePartnerCommissionsInput;
}>;


export type ApprovePartnerCommissionsMutation = { approvePartnerCommissions: { approvedCount: number, approvedAmount: string } | null };

export type WorkspacePayoutsQueryVariables = Exact<{
  organizationId: string;
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type WorkspacePayoutsQuery = { payouts: { pageInfo: { hasNextPage: boolean, endCursor: string | null }, nodes: Array<{ rowId: string, partnerId: string, amount: string, currency: string, paidOn: string, method: string | null, reference: string | null, origin: string, statementSentAt: string | null, voidedAt: string | null } | null> } | null };

export type RecordPartnerPayoutMutationVariables = Exact<{
  input: RecordPartnerPayoutInput;
}>;


export type RecordPartnerPayoutMutation = { recordPartnerPayout: { payout: { rowId: string, amount: string } | null } | null };

export type SendPartnerOnboardingMutationVariables = Exact<{
  input: SendPartnerOnboardingInput;
}>;


export type SendPartnerOnboardingMutation = { sendPartnerOnboarding: { partner: { rowId: string, onboardingDocumentId: string | null, onboardingSentOn: string | null, taxFormStatus: string } | null } | null };

export type ResendPartnerStatementMutationVariables = Exact<{
  input: ResendPartnerStatementInput;
}>;


export type ResendPartnerStatementMutation = { resendPartnerStatement: { payout: { rowId: string, statementSentAt: string | null } | null } | null };

export type VoidPartnerPayoutMutationVariables = Exact<{
  input: VoidPartnerPayoutInput;
}>;


export type VoidPartnerPayoutMutation = { voidPartnerPayout: { payout: { rowId: string, voidedAt: string | null } | null } | null };

export type ReversePartnerCommissionMutationVariables = Exact<{
  input: ReversePartnerCommissionInput;
}>;


export type ReversePartnerCommissionMutation = { reversePartnerCommission: { commission: { rowId: string, status: string } | null } | null };

export type PartnerCodeAlertsQueryVariables = Exact<{
  organizationId: string;
}>;


export type PartnerCodeAlertsQuery = { partnerCodeAlerts: { couponsToCreate: Array<{ referralCodeId: string, code: string, channel: string, partnerId: string, partnerName: string }>, couponsToTurnOff: Array<{ referralCodeId: string, code: string, channel: string, partnerId: string, partnerName: string, reason: string }>, codesUsedAfterEnd: Array<{ referralCodeId: string, code: string, channel: string, partnerId: string, partnerName: string, orders: number, latestOn: string }> } };

export type PartnerImportStatusQueryVariables = Exact<{
  organizationId: string;
}>;


export type PartnerImportStatusQuery = { partnerImportStatus: { lastImportAt: string | null, lastImportedOrderOn: string | null, unimportedCouponOrders: number } };

export type PartnerApplicationFieldsFragment = { rowId: string, organizationId: string, programId: string | null, name: string, email: string, channels: Array<string | null>, audienceSize: string | null, message: string | null, source: string | null, status: string, expiresAt: string | null, confirmedAt: string | null, invitedEmail: string | null, wantedCode: string | null, payoutMethod: string | null, partnerId: string | null, reviewedAt: string | null, declineNote: string | null, createdAt: string | null };

export type PartnerApplicationsQueryVariables = Exact<{
  organizationId: string;
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type PartnerApplicationsQuery = { partnerApplications: { pageInfo: { hasNextPage: boolean, endCursor: string | null }, nodes: Array<{ rowId: string, organizationId: string, programId: string | null, name: string, email: string, channels: Array<string | null>, audienceSize: string | null, message: string | null, source: string | null, status: string, expiresAt: string | null, confirmedAt: string | null, invitedEmail: string | null, wantedCode: string | null, payoutMethod: string | null, partnerId: string | null, reviewedAt: string | null, declineNote: string | null, createdAt: string | null } | null> } | null };

export type InvitePartnerMutationVariables = Exact<{
  input: InvitePartnerInput;
}>;


export type InvitePartnerMutation = { invitePartner: { partnerApplication: { rowId: string } | null } | null };

export type ApprovePartnerApplicationMutationVariables = Exact<{
  input: ApprovePartnerApplicationInput;
}>;


export type ApprovePartnerApplicationMutation = { approvePartnerApplication: { code: string, partner: { rowId: string } | null, partnerApplication: { rowId: string, status: string, partnerId: string | null } | null } | null };

export type DeclinePartnerApplicationMutationVariables = Exact<{
  input: DeclinePartnerApplicationInput;
}>;


export type DeclinePartnerApplicationMutation = { declinePartnerApplication: { partnerApplication: { rowId: string, status: string } | null } | null };

export type DeletePartnerApplicationMutationVariables = Exact<{
  input: DeletePartnerApplicationInput;
}>;


export type DeletePartnerApplicationMutation = { deletePartnerApplication: { deletedPartnerApplicationId: string | null } | null };

export type DefaultPartnerWelcomeQueryVariables = Exact<{ [key: string]: never; }>;


export type DefaultPartnerWelcomeQuery = { defaultPartnerWelcome: { subject: string, message: string, blanks: Array<string> } };

export type PartnerDispatchFieldsFragment = { status: string, code: string, welcomeSent: boolean, onboardingSent: boolean };

export type DispatchPartnerMutationVariables = Exact<{
  input: DispatchPartnerInput;
}>;


export type DispatchPartnerMutation = { dispatchPartner: { partner: { rowId: string, welcomeSentOn: string | null, dispatchHeldOn: string | null, onboardingSentOn: string | null } | null, dispatch: { status: string, code: string, welcomeSent: boolean, onboardingSent: boolean } | null } | null };

export type ConfirmEtsyCouponMutationVariables = Exact<{
  input: ConfirmEtsyCouponInput;
}>;


export type ConfirmEtsyCouponMutation = { confirmEtsyCoupon: { referralCode: { rowId: string, code: string, etsyCouponPending: boolean } | null, partner: { rowId: string, welcomeSentOn: string | null, dispatchHeldOn: string | null } | null, dispatch: { status: string, code: string, welcomeSent: boolean, onboardingSent: boolean } | null } | null };

export type PreparePartnerInviteMutationVariables = Exact<{
  organizationId: string;
}>;


export type PreparePartnerInviteMutation = { preparePartnerInvite: { savedViewId: string, audienceId: string, templateId: string, templateCreated: boolean } };

export type PartnerCodeRequestsQueryVariables = Exact<{
  organizationId: string;
}>;


export type PartnerCodeRequestsQuery = { partnerCodeRequests: { nodes: Array<{ rowId: string, partnerId: string, code: string, partner: { rowId: string, person: { rowId: string, firstName: string, middleName: string | null, lastName: string } | null, company: { rowId: string, name: string } | null } | null } | null> } | null };

export type ReviewPartnerCodeRequestMutationVariables = Exact<{
  input: ReviewPartnerCodeRequestInput;
}>;


export type ReviewPartnerCodeRequestMutation = { reviewPartnerCodeRequest: { partnerId: string, code: string, pending: boolean } | null };

export type PartnerGuideQueryVariables = Exact<{
  partnerId: string;
}>;


export type PartnerGuideQuery = { partnerGuide: { dashboardUrl: string | null, pdfBase64: string } | null };

export type AllPeopleQueryVariables = Exact<{
  organizationId: string;
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type AllPeopleQuery = { people: { pageInfo: { hasNextPage: boolean, endCursor: string | null }, nodes: Array<{ rowId: string, organizationId: string, firstName: string, middleName: string | null, lastName: string, emails: Array<string | null> | null, phone: string | null, internal: boolean, emailConsent: boolean, avatarUrl: string | null, tags: Array<string | null> | null, notes: string | null, referredById: string | null, customFields: unknown, createdAt: string | null, updatedAt: string | null } | null> } | null };

export type CreatePersonMutationVariables = Exact<{
  input: CreatePersonInput;
}>;


export type CreatePersonMutation = { createPerson: { person: { rowId: string, firstName: string, lastName: string } | null } | null };

export type UpdatePersonMutationVariables = Exact<{
  input: UpdatePersonInput;
}>;


export type UpdatePersonMutation = { updatePerson: { person: { rowId: string, firstName: string, lastName: string } | null } | null };

export type DeletePersonMutationVariables = Exact<{
  input: DeletePersonInput;
}>;


export type DeletePersonMutation = { deletePerson: { deletedPersonId: string | null } | null };

export type PeopleSourcesSettingsQueryVariables = Exact<{
  organizationId: string;
}>;


export type PeopleSourcesSettingsQuery = { organizationSettings: { nodes: Array<{ rowId: string, peopleFromKeystoneForms: boolean, peopleFromKeystoneNewsletter: boolean, peopleFromKeystoneSkipped: number, peopleFromKeystoneSkippedAt: string | null, peopleFromBlinkSignups: boolean, peopleFromBlinkSkipped: number, peopleFromBlinkSkippedAt: string | null } | null> } | null };

export type CreatePeopleSourcesSettingsMutationVariables = Exact<{
  input: CreateOrganizationSettingInput;
}>;


export type CreatePeopleSourcesSettingsMutation = { createOrganizationSetting: { organizationSetting: { rowId: string, peopleFromKeystoneForms: boolean, peopleFromKeystoneNewsletter: boolean, peopleFromBlinkSignups: boolean } | null } | null };

export type UpdatePeopleSourcesSettingsMutationVariables = Exact<{
  input: UpdateOrganizationSettingInput;
}>;


export type UpdatePeopleSourcesSettingsMutation = { updateOrganizationSetting: { organizationSetting: { rowId: string, peopleFromKeystoneForms: boolean, peopleFromKeystoneNewsletter: boolean, peopleFromBlinkSignups: boolean } | null } | null };

export type PersonActivitiesQueryVariables = Exact<{
  personId: string;
}>;


export type PersonActivitiesQuery = { personActivities: { nodes: Array<{ rowId: string, source: string, formName: string | null, occurredAt: string } | null> } | null };

export type KeystoneFormMessageQueryVariables = Exact<{
  organizationId: string;
  activityId: string;
}>;


export type KeystoneFormMessageQuery = { keystoneFormMessage: { status: string, siteName: string | null, formName: string | null, submittedAt: string | null, message: string | null } };

export type AllProductsQueryVariables = Exact<{
  organizationId: string;
}>;


export type AllProductsQuery = { products: { nodes: Array<{ rowId: string, organizationId: string, name: string, description: string | null, sku: string | null, unitPrice: string | null, currentQuantity: number | null, lowStockThreshold: number | null, isActive: boolean | null, category1: string | null, category2: string | null, collections: Array<string | null>, createdAt: string | null, updatedAt: string | null } | null> } | null };

export type CreateProductMutationVariables = Exact<{
  input: CreateProductInput;
}>;


export type CreateProductMutation = { createProduct: { product: { rowId: string, name: string } | null } | null };

export type UpdateProductMutationVariables = Exact<{
  input: UpdateProductInput;
}>;


export type UpdateProductMutation = { updateProduct: { product: { rowId: string, name: string } | null } | null };

export type DeleteProductMutationVariables = Exact<{
  input: DeleteProductInput;
}>;


export type DeleteProductMutation = { deleteProduct: { deletedProductId: string | null } | null };

export type InventoryAdjustmentsQueryVariables = Exact<{
  productId: string;
}>;


export type InventoryAdjustmentsQuery = { inventoryAdjustments: { nodes: Array<{ rowId: string, productId: string, quantityChange: number, reason: string, referenceId: string | null, createdAt: string | null } | null> } | null };

export type CreateInventoryAdjustmentMutationVariables = Exact<{
  input: CreateInventoryAdjustmentInput;
}>;


export type CreateInventoryAdjustmentMutation = { createInventoryAdjustment: { inventoryAdjustment: { rowId: string, quantityChange: number } | null } | null };

export type AllQuotesQueryVariables = Exact<{
  organizationId: string;
}>;


export type AllQuotesQuery = { quotes: { nodes: Array<{ rowId: string, organizationId: string, quoteNumber: string, companyId: string | null, contactId: string | null, clientName: string | null, clientEmail: string | null, additionalItemsLabel: string | null, title: string, description: string | null, status: string, validUntil: string, projectType: string | null, timeRange: string | null, terms: string | null, additionalTerms: Array<string | null> | null, notes: string | null, subtotal: string | null, taxRate: string | null, taxAmount: string | null, total: string | null, currency: string | null, convertedInvoiceId: string | null, createdAt: string | null, updatedAt: string | null, company: { rowId: string, name: string } | null, contact: { rowId: string, firstName: string, lastName: string } | null, quoteLineItems: { nodes: Array<{ rowId: string, quoteId: string, productId: string | null, description: string, subtitle: string | null, quantity: string, unitPrice: string, amount: string, pricingType: string, estimatedHours: string | null, hourlyRate: string | null, weeklyCapHours: number | null, monthlyCapHours: number | null, maxCapHours: number | null, minimumBillingMinutes: number | null, royaltyPercentage: string | null, royaltyTimeframe: number | null, royaltyTimeframeUnit: string | null, royaltyThreshold: string | null, royaltyBuyoutAmount: string | null, sortOrder: number | null, deliverables: Array<string | null> | null, acceptanceCriteria: Array<string | null> | null } | null> } } | null> } | null };

export type CreateQuoteMutationVariables = Exact<{
  input: CreateQuoteInput;
}>;


export type CreateQuoteMutation = { createQuote: { quote: { rowId: string, quoteNumber: string } | null } | null };

export type UpdateQuoteMutationVariables = Exact<{
  input: UpdateQuoteInput;
}>;


export type UpdateQuoteMutation = { updateQuote: { quote: { rowId: string, quoteNumber: string } | null } | null };

export type DeleteQuoteMutationVariables = Exact<{
  input: DeleteQuoteInput;
}>;


export type DeleteQuoteMutation = { deleteQuote: { deletedQuoteId: string | null } | null };

export type CreateQuoteLineItemMutationVariables = Exact<{
  input: CreateQuoteLineItemInput;
}>;


export type CreateQuoteLineItemMutation = { createQuoteLineItem: { quoteLineItem: { rowId: string } | null } | null };

export type DeleteQuoteLineItemMutationVariables = Exact<{
  input: DeleteQuoteLineItemInput;
}>;


export type DeleteQuoteLineItemMutation = { deleteQuoteLineItem: { deletedQuoteLineItemId: string | null } | null };

export type ConvertQuoteToInvoiceMutationVariables = Exact<{
  input: ConvertQuoteToInvoiceInput;
}>;


export type ConvertQuoteToInvoiceMutation = { convertQuoteToInvoice: { invoiceId: string, invoiceNumber: string, skippedLineItems: Array<{ rowId: string, description: string, pricingType: string }> } | null };

export type SavedViewsQueryVariables = Exact<{
  organizationId: string;
}>;


export type SavedViewsQuery = { savedViews: { nodes: Array<{ rowId: string, entity: string, name: string, filters: unknown, position: number } | null> } | null };

export type CreateSavedViewMutationVariables = Exact<{
  input: CreateSavedViewInput;
}>;


export type CreateSavedViewMutation = { createSavedView: { savedView: { rowId: string } | null } | null };

export type UpdateSavedViewMutationVariables = Exact<{
  input: UpdateSavedViewInput;
}>;


export type UpdateSavedViewMutation = { updateSavedView: { savedView: { rowId: string } | null } | null };

export type DeleteSavedViewMutationVariables = Exact<{
  input: DeleteSavedViewInput;
}>;


export type DeleteSavedViewMutation = { deleteSavedView: { deletedSavedViewId: string | null } | null };

export type StartHeraldEmailMutationVariables = Exact<{
  organizationId: string;
  savedViewId?: string | null | undefined;
}>;


export type StartHeraldEmailMutation = { startHeraldEmail: { audienceId: string, created: boolean } };

export type WorkspaceProfileFieldsFragment = { rowId: string, organizationId: string, accentColor: string | null, companyName: string | null, contactName: string | null, contactTitle: string | null, signerTitle: string | null, stateOfFormation: string | null, entityType: string | null, privacyUrl: string | null, timezone: string | null, email: string | null, phone: string | null, website: string | null, addressLine1: string | null, addressLine2: string | null, city: string | null, state: string | null, postalCode: string | null, country: string | null, logoUrl: string | null, registrationState: string | null, createdAt: string | null, updatedAt: string | null };

export type WorkspaceProfileQueryVariables = Exact<{
  organizationId: string;
}>;


export type WorkspaceProfileQuery = { organizationSettings: { nodes: Array<{ rowId: string, organizationId: string, accentColor: string | null, companyName: string | null, contactName: string | null, contactTitle: string | null, signerTitle: string | null, stateOfFormation: string | null, entityType: string | null, privacyUrl: string | null, timezone: string | null, email: string | null, phone: string | null, website: string | null, addressLine1: string | null, addressLine2: string | null, city: string | null, state: string | null, postalCode: string | null, country: string | null, logoUrl: string | null, registrationState: string | null, createdAt: string | null, updatedAt: string | null } | null> } | null };

export type CreateWorkspaceProfileMutationVariables = Exact<{
  input: CreateOrganizationSettingInput;
}>;


export type CreateWorkspaceProfileMutation = { createOrganizationSetting: { organizationSetting: { rowId: string, organizationId: string, accentColor: string | null, companyName: string | null, contactName: string | null, contactTitle: string | null, signerTitle: string | null, stateOfFormation: string | null, entityType: string | null, privacyUrl: string | null, timezone: string | null, email: string | null, phone: string | null, website: string | null, addressLine1: string | null, addressLine2: string | null, city: string | null, state: string | null, postalCode: string | null, country: string | null, logoUrl: string | null, registrationState: string | null, createdAt: string | null, updatedAt: string | null } | null } | null };

export type UpdateWorkspaceProfileMutationVariables = Exact<{
  input: UpdateOrganizationSettingInput;
}>;


export type UpdateWorkspaceProfileMutation = { updateOrganizationSetting: { organizationSetting: { rowId: string, organizationId: string, accentColor: string | null, companyName: string | null, contactName: string | null, contactTitle: string | null, signerTitle: string | null, stateOfFormation: string | null, entityType: string | null, privacyUrl: string | null, timezone: string | null, email: string | null, phone: string | null, website: string | null, addressLine1: string | null, addressLine2: string | null, city: string | null, state: string | null, postalCode: string | null, country: string | null, logoUrl: string | null, registrationState: string | null, createdAt: string | null, updatedAt: string | null } | null } | null };

export type WorkspacePlanQueryVariables = Exact<{
  organizationId: string;
}>;


export type WorkspacePlanQuery = { workspacePlan: { tier: string, source: string, limits: Array<{ key: string, limit: number, used: number | null }> } | null };

export type WorkspaceHiddenFieldsQueryVariables = Exact<{
  organizationId: string;
}>;


export type WorkspaceHiddenFieldsQuery = { organizationSettings: { nodes: Array<{ rowId: string, hiddenFields: unknown } | null> } | null };

export type CreateWorkspaceHiddenFieldsMutationVariables = Exact<{
  input: CreateOrganizationSettingInput;
}>;


export type CreateWorkspaceHiddenFieldsMutation = { createOrganizationSetting: { organizationSetting: { rowId: string, hiddenFields: unknown } | null } | null };

export type UpdateWorkspaceHiddenFieldsMutationVariables = Exact<{
  input: UpdateOrganizationSettingInput;
}>;


export type UpdateWorkspaceHiddenFieldsMutation = { updateOrganizationSetting: { organizationSetting: { rowId: string, hiddenFields: unknown } | null } | null };

export type WorkspaceModuleFieldsFragment = { id: string, label: string, mode: string, enabled: boolean, available: boolean, unavailableReason: string | null };

export type WorkspaceModulesQueryVariables = Exact<{
  organizationId: string;
}>;


export type WorkspaceModulesQuery = { workspaceModules: Array<{ id: string, label: string, mode: string, enabled: boolean, available: boolean, unavailableReason: string | null }> };

export type SetWorkspaceModuleMutationVariables = Exact<{
  input: SetWorkspaceModuleInput;
}>;


export type SetWorkspaceModuleMutation = { setWorkspaceModule: { module: { id: string, label: string, mode: string, enabled: boolean, available: boolean, unavailableReason: string | null } } | null };

export const PartnerProductPickFieldsFragmentDoc = gql`
    fragment PartnerProductPickFields on PartnerProductPick {
  rowId
  kind
  value
  productId
  createdAt
  product {
    rowId
    name
    sku
  }
}
    `;
export const PartnerProgramFieldsFragmentDoc = gql`
    fragment PartnerProgramFields on PartnerProgram {
  rowId
  organizationId
  name
  status
  currency
  holdDays
  minimumPayout
  etsyShop
  buyerDiscountPercent
  terms
  termsVersion
  termsVersionDate
  partnerSenderEmail
  welcomeSubject
  welcomeMessage
  linkSite
  recurringMonths
  haloStoreId
  haloStoreUrl
  guideSite
  guideAccent
  guideLogo
  guidePages
  guideNotes
  guidePosting
  dashboardUrl
  createdAt
}
    `;
export const CommissionRuleFieldsFragmentDoc = gql`
    fragment CommissionRuleFields on CommissionRule {
  rowId
  programId
  partnerId
  kind
  rate
  levels
  effectiveOn
  createdAt
}
    `;
export const ReferralCodeFieldsFragmentDoc = gql`
    fragment ReferralCodeFields on ReferralCode {
  rowId
  partnerId
  code
  channel
  active
  etsyCouponOffAt
  etsyCouponPending
  createdAt
}
    `;
export const PartnerFieldsFragmentDoc = gql`
    fragment PartnerFields on Partner {
  rowId
  organizationId
  programId
  personId
  companyId
  status
  startedOn
  endedOn
  payoutMethod
  taxFormStatus
  ownBuyerIds
  levelSales
  notes
  pausedOn
  pauseReason
  agreementSignedOn
  agreementVersion
  agreementTermsVersion
  person {
    rowId
    firstName
    middleName
    lastName
  }
  company {
    rowId
    name
  }
  referralCodes {
    nodes {
      ...ReferralCodeFields
    }
  }
}
    `;
export const PartnerNonCashItemFieldsFragmentDoc = gql`
    fragment PartnerNonCashItemFields on PartnerNonCashItem {
  rowId
  kind
  description
  retailValue
  givenOn
  note
}
    `;
export const PartnerApplicationFieldsFragmentDoc = gql`
    fragment PartnerApplicationFields on PartnerApplication {
  rowId
  organizationId
  programId
  name
  email
  channels
  audienceSize
  message
  source
  status
  expiresAt
  confirmedAt
  invitedEmail
  wantedCode
  payoutMethod
  partnerId
  reviewedAt
  declineNote
  createdAt
}
    `;
export const PartnerDispatchFieldsFragmentDoc = gql`
    fragment PartnerDispatchFields on PartnerDispatch {
  status
  code
  welcomeSent
  onboardingSent
}
    `;
export const WorkspaceProfileFieldsFragmentDoc = gql`
    fragment WorkspaceProfileFields on OrganizationSetting {
  rowId
  organizationId
  accentColor
  companyName
  contactName
  contactTitle
  signerTitle
  stateOfFormation
  entityType
  privacyUrl
  timezone
  email
  phone
  website
  addressLine1
  addressLine2
  city
  state
  postalCode
  country
  logoUrl
  registrationState
  createdAt
  updatedAt
}
    `;
export const WorkspaceModuleFieldsFragmentDoc = gql`
    fragment WorkspaceModuleFields on WorkspaceModule {
  id
  label
  mode
  enabled
  available
  unavailableReason
}
    `;
export const AllCompaniesDocument = gql`
    query AllCompanies($organizationId: String!, $first: Int, $after: Cursor) {
  companies(
    condition: { organizationId: $organizationId }
    first: $first
    after: $after
  ) {
    pageInfo {
      hasNextPage
      endCursor
    }
    nodes {
      rowId
      organizationId
      name
      website
      industry
      phone
      email
      addressLine1
      addressLine2
      city
      state
      postalCode
      country
      notes
      customFields
      createdAt
      updatedAt
    }
  }
}
    `;
export const CreateCompanyDocument = gql`
    mutation CreateCompany($input: CreateCompanyInput!) {
  createCompany(input: $input) {
    company {
      rowId
      name
    }
  }
}
    `;
export const UpdateCompanyDocument = gql`
    mutation UpdateCompany($input: UpdateCompanyInput!) {
  updateCompany(input: $input) {
    company {
      rowId
      name
    }
  }
}
    `;
export const DeleteCompanyDocument = gql`
    mutation DeleteCompany($input: DeleteCompanyInput!) {
  deleteCompany(input: $input) {
    deletedCompanyId
  }
}
    `;
export const CompanyMembersByCompanyDocument = gql`
    query CompanyMembersByCompany($companyId: UUID!, $first: Int, $after: Cursor) {
  companyMembers(
    condition: { companyId: $companyId }
    first: $first
    after: $after
  ) {
    pageInfo {
      hasNextPage
      endCursor
    }
    nodes {
      rowId
      companyId
      personId
      title
      isPrimary
      createdAt
      person {
        rowId
        firstName
        lastName
      }
    }
  }
}
    `;
export const CompanyMembersByPersonDocument = gql`
    query CompanyMembersByPerson($personId: UUID!, $first: Int, $after: Cursor) {
  companyMembers(condition: { personId: $personId }, first: $first, after: $after) {
    pageInfo {
      hasNextPage
      endCursor
    }
    nodes {
      rowId
      companyId
      personId
      title
      isPrimary
      createdAt
      company {
        rowId
        name
      }
    }
  }
}
    `;
export const CreateCompanyMemberDocument = gql`
    mutation CreateCompanyMember($input: CreateCompanyMemberInput!) {
  createCompanyMember(input: $input) {
    companyMember {
      rowId
      companyId
      personId
      title
      isPrimary
    }
  }
}
    `;
export const UpdateCompanyMemberDocument = gql`
    mutation UpdateCompanyMember($input: UpdateCompanyMemberInput!) {
  updateCompanyMember(input: $input) {
    companyMember {
      rowId
      title
      isPrimary
    }
  }
}
    `;
export const DeleteCompanyMemberDocument = gql`
    mutation DeleteCompanyMember($input: DeleteCompanyMemberInput!) {
  deleteCompanyMember(input: $input) {
    deletedCompanyMemberId
  }
}
    `;
export const WorkspaceCompanyMembersDocument = gql`
    query WorkspaceCompanyMembers($organizationId: String!, $first: Int, $after: Cursor) {
  companyMembers(
    filter: { company: { organizationId: { equalTo: $organizationId } } }
    first: $first
    after: $after
  ) {
    pageInfo {
      hasNextPage
      endCursor
    }
    nodes {
      rowId
      companyId
      personId
    }
  }
}
    `;
export const WorkspaceCreditsDocument = gql`
    query WorkspaceCredits($organizationId: String!) {
  creditTransactions(condition: { organizationId: $organizationId }) {
    nodes {
      rowId
      organizationId
      currency
      amount
      kind
      invoiceId
      paymentId
      note
      createdAt
    }
  }
}
    `;
export const ApplyInvoiceCreditDocument = gql`
    mutation ApplyInvoiceCredit($input: ApplyInvoiceCreditInput!) {
  applyInvoiceCredit(input: $input) {
    creditTransactionId
    amountApplied
    remainingCredit
    invoiceOutstanding
  }
}
    `;
export const CustomFieldsDocument = gql`
    query CustomFields($organizationId: String!) {
  customFields(condition: { organizationId: $organizationId }) {
    nodes {
      rowId
      entity
      label
      type
      options
      position
    }
  }
}
    `;
export const CreateCustomFieldDocument = gql`
    mutation CreateCustomField($input: CreateCustomFieldInput!) {
  createCustomField(input: $input) {
    customField {
      rowId
    }
  }
}
    `;
export const UpdateCustomFieldDocument = gql`
    mutation UpdateCustomField($input: UpdateCustomFieldInput!) {
  updateCustomField(input: $input) {
    customField {
      rowId
    }
  }
}
    `;
export const DeleteCustomFieldDocument = gql`
    mutation DeleteCustomField($input: DeleteCustomFieldInput!) {
  deleteCustomField(input: $input) {
    deletedCustomFieldId
  }
}
    `;
export const DocumentNumberingConfigsDocument = gql`
    query DocumentNumberingConfigs($organizationId: String!) {
  documentNumberingConfigs(condition: { organizationId: $organizationId }) {
    nodes {
      rowId
      organizationId
      companyId
      documentType
      globalPrefix
      prefix
      separator
      dateFormat
      idStrategy
      sequentialPadding
      randomLength
      nextSequentialNumber
    }
  }
}
    `;
export const CreateDocumentNumberingConfigDocument = gql`
    mutation CreateDocumentNumberingConfig($input: CreateDocumentNumberingConfigInput!) {
  createDocumentNumberingConfig(input: $input) {
    documentNumberingConfig {
      rowId
      globalPrefix
      prefix
      separator
      dateFormat
      idStrategy
      sequentialPadding
      randomLength
    }
  }
}
    `;
export const UpdateDocumentNumberingConfigDocument = gql`
    mutation UpdateDocumentNumberingConfig($input: UpdateDocumentNumberingConfigInput!) {
  updateDocumentNumberingConfig(input: $input) {
    documentNumberingConfig {
      rowId
      globalPrefix
      prefix
      separator
      dateFormat
      idStrategy
      sequentialPadding
      randomLength
    }
  }
}
    `;
export const DeleteDocumentNumberingConfigDocument = gql`
    mutation DeleteDocumentNumberingConfig($input: DeleteDocumentNumberingConfigInput!) {
  deleteDocumentNumberingConfig(input: $input) {
    deletedDocumentNumberingConfigId
  }
}
    `;
export const GenerateDocumentNumberDocument = gql`
    mutation GenerateDocumentNumber($input: GenerateDocumentNumberInput!) {
  generateDocumentNumber(input: $input) {
    documentNumber
  }
}
    `;
export const EmailCampaignsDocument = gql`
    query EmailCampaigns($organizationId: String!) {
  emailCampaigns(condition: { organizationId: $organizationId }) {
    nodes {
      rowId
      name
      subject
      status
      sentAt
      scheduledAt
      createdAt
      updatedAt
      emailRecipientsByCampaignId {
        nodes {
          rowId
          status
          sentAt
          deliveredAt
          openedAt
          repliedAt
        }
      }
    }
  }
}
    `;
export const EmailCampaignDocument = gql`
    query EmailCampaign($rowId: UUID!) {
  emailCampaign(rowId: $rowId) {
    rowId
    organizationId
    name
    fromAddress
    replyTo
    subject
    html
    text
    status
    sentAt
    scheduledAt
    createdAt
    updatedAt
    emailRecipientsByCampaignId {
      nodes {
        rowId
        campaignId
        personId
        email
        variables
        status
        error
        sentAt
        deliveredAt
        openedAt
        openCount
        clickedAt
        repliedAt
        createdAt
      }
    }
  }
}
    `;
export const EmailRecipientsByPersonDocument = gql`
    query EmailRecipientsByPerson($personId: UUID!) {
  emailRecipients(condition: { personId: $personId }) {
    nodes {
      rowId
      campaignId
      email
      status
      error
      sentAt
      deliveredAt
      openedAt
      openCount
      repliedAt
      campaign {
        rowId
        name
        subject
      }
    }
  }
}
    `;
export const EmailSendingDocument = gql`
    query EmailSending($organizationId: String!) {
  emailSending(organizationId: $organizationId) {
    connected
    domains
    contactsLinked
  }
}
    `;
export const DeleteEmailCampaignDocument = gql`
    mutation DeleteEmailCampaign($input: DeleteEmailCampaignInput!) {
  deleteEmailCampaign(input: $input) {
    deletedEmailCampaignId
  }
}
    `;
export const UpdateEmailRecipientDocument = gql`
    mutation UpdateEmailRecipient($input: UpdateEmailRecipientInput!) {
  updateEmailRecipient(input: $input) {
    emailRecipient {
      rowId
      repliedAt
    }
  }
}
    `;
export const ConnectHeraldDocument = gql`
    mutation ConnectHerald($input: ConnectHeraldInput!) {
  connectHerald(input: $input) {
    connected
    domains
    contactsLinked
  }
}
    `;
export const LinkHeraldContactsDocument = gql`
    mutation LinkHeraldContacts($organizationId: String!) {
  linkHeraldContacts(organizationId: $organizationId) {
    connected
    domains
    contactsLinked
  }
}
    `;
export const WorkspaceEmailEngagementDocument = gql`
    query WorkspaceEmailEngagement($organizationId: String!, $first: Int, $after: Cursor) {
  emailRecipients(
    filter: {
      campaign: { organizationId: { equalTo: $organizationId } }
      personExists: true
    }
    first: $first
    after: $after
  ) {
    pageInfo {
      hasNextPage
      endCursor
    }
    nodes {
      personId
      campaignId
      status
      sentAt
      openedAt
      clickedAt
      repliedAt
    }
  }
}
    `;
export const HeraldEmailActivityDocument = gql`
    query HeraldEmailActivity($organizationId: String!, $personId: UUID, $since: Datetime, $first: Int, $offset: Int) {
  heraldEmailActivity(
    organizationId: $organizationId
    personId: $personId
    since: $since
    first: $first
    offset: $offset
  ) {
    connected
    hasMore
    copies {
      messageId
      personId
      email
      broadcastId
      broadcastName
      subject
      state
      sentAt
      openedAt
      openCount
      clickedAt
      repliedAt
    }
  }
}
    `;
export const AllInvoicesDocument = gql`
    query AllInvoices($organizationId: String!) {
  invoices(condition: { organizationId: $organizationId }) {
    nodes {
      rowId
      organizationId
      invoiceNumber
      companyId
      contactId
      billTo
      status
      issueDate
      dueDate
      notes
      subtotal
      taxRate
      taxAmount
      total
      currency
      paidAt
      paymentReference
      paymentLinkUrl
      createdAt
      updatedAt
      company {
        rowId
        name
      }
      contact {
        rowId
        firstName
        lastName
      }
      invoiceLineItems {
        nodes {
          rowId
          invoiceId
          productId
          description
          quantity
          unitPrice
          amount
          sortOrder
        }
      }
      payments {
        nodes {
          rowId
          invoiceId
          amount
          paidAt
          reference
          method
        }
      }
    }
  }
}
    `;
export const CreateInvoiceDocument = gql`
    mutation CreateInvoice($input: CreateInvoiceInput!) {
  createInvoice(input: $input) {
    invoice {
      rowId
      invoiceNumber
    }
  }
}
    `;
export const UpdateInvoiceDocument = gql`
    mutation UpdateInvoice($input: UpdateInvoiceInput!) {
  updateInvoice(input: $input) {
    invoice {
      rowId
      invoiceNumber
    }
  }
}
    `;
export const DeleteInvoiceDocument = gql`
    mutation DeleteInvoice($input: DeleteInvoiceInput!) {
  deleteInvoice(input: $input) {
    deletedInvoiceId
  }
}
    `;
export const CreateInvoiceLineItemDocument = gql`
    mutation CreateInvoiceLineItem($input: CreateInvoiceLineItemInput!) {
  createInvoiceLineItem(input: $input) {
    invoiceLineItem {
      rowId
    }
  }
}
    `;
export const DeleteInvoiceLineItemDocument = gql`
    mutation DeleteInvoiceLineItem($input: DeleteInvoiceLineItemInput!) {
  deleteInvoiceLineItem(input: $input) {
    deletedInvoiceLineItemId
  }
}
    `;
export const CreatePaymentDocument = gql`
    mutation CreatePayment($input: CreatePaymentInput!) {
  createPayment(input: $input) {
    payment {
      rowId
    }
  }
}
    `;
export const DeletePaymentDocument = gql`
    mutation DeletePayment($input: DeletePaymentInput!) {
  deletePayment(input: $input) {
    deletedPaymentId
  }
}
    `;
export const PaidInvoiceTotalsDocument = gql`
    query PaidInvoiceTotals($organizationId: String!, $first: Int, $after: Cursor) {
  invoices(
    condition: { organizationId: $organizationId, status: "paid" }
    first: $first
    after: $after
  ) {
    pageInfo {
      hasNextPage
      endCursor
    }
    nodes {
      rowId
      companyId
      contactId
      total
      currency
    }
  }
}
    `;
export const CompanyInvoicesDocument = gql`
    query CompanyInvoices($companyId: UUID!) {
  invoices(condition: { companyId: $companyId }) {
    nodes {
      rowId
      invoiceNumber
      status
      issueDate
      dueDate
      total
      currency
    }
  }
}
    `;
export const ContactInvoicesDocument = gql`
    query ContactInvoices($organizationId: String!, $contactId: UUID!) {
  invoices(
    condition: { organizationId: $organizationId }
    filter: { contact: { rowId: { equalTo: $contactId } } }
  ) {
    nodes {
      rowId
      invoiceNumber
      status
      issueDate
      dueDate
      total
      currency
    }
  }
}
    `;
export const PartnerProductPicksDocument = gql`
    query PartnerProductPicks($partnerId: UUID!) {
  partnerProductPicks(condition: { partnerId: $partnerId }) {
    nodes {
      ...PartnerProductPickFields
    }
  }
}
    ${PartnerProductPickFieldsFragmentDoc}`;
export const CreatePartnerProductPickDocument = gql`
    mutation CreatePartnerProductPick($input: CreatePartnerProductPickInput!) {
  createPartnerProductPick(input: $input) {
    partnerProductPick {
      ...PartnerProductPickFields
    }
  }
}
    ${PartnerProductPickFieldsFragmentDoc}`;
export const DeletePartnerProductPickDocument = gql`
    mutation DeletePartnerProductPick($input: DeletePartnerProductPickInput!) {
  deletePartnerProductPick(input: $input) {
    deletedPartnerProductPickId
  }
}
    `;
export const PartnerFeedPreviewDocument = gql`
    query PartnerFeedPreview($partnerId: UUID!) {
  partnerFeed(partnerId: $partnerId) {
    live
    offReason
    items {
      name
      imageUrl
      price
      fromPrice
      currency
      etsyUrl
      category
      collections
    }
  }
}
    `;
export const PartnerSiteKeysDocument = gql`
    query PartnerSiteKeys($partnerId: UUID!) {
  apiKeys(condition: { partnerId: $partnerId }) {
    nodes {
      rowId
      name
      prefix
      createdAt
      lastUsedAt
      revokedAt
    }
  }
}
    `;
export const CreatePartnerSiteKeyDocument = gql`
    mutation CreatePartnerSiteKey($input: CreatePartnerSiteKeyInput!) {
  createPartnerSiteKey(input: $input) {
    rowId
    name
    prefix
    createdAt
    secret
  }
}
    `;
export const RevokeApiKeyDocument = gql`
    mutation RevokeApiKey($rowId: UUID!) {
  revokeApiKey(rowId: $rowId)
}
    `;
export const PartnerProgramsDocument = gql`
    query PartnerPrograms($organizationId: String!) {
  partnerPrograms(condition: { organizationId: $organizationId }) {
    nodes {
      ...PartnerProgramFields
    }
  }
}
    ${PartnerProgramFieldsFragmentDoc}`;
export const CreatePartnerProgramDocument = gql`
    mutation CreatePartnerProgram($input: CreatePartnerProgramInput!) {
  createPartnerProgram(input: $input) {
    partnerProgram {
      ...PartnerProgramFields
    }
  }
}
    ${PartnerProgramFieldsFragmentDoc}`;
export const UpdatePartnerProgramDocument = gql`
    mutation UpdatePartnerProgram($input: UpdatePartnerProgramInput!) {
  updatePartnerProgram(input: $input) {
    partnerProgram {
      ...PartnerProgramFields
    }
  }
}
    ${PartnerProgramFieldsFragmentDoc}`;
export const CommissionRulesDocument = gql`
    query CommissionRules($organizationId: String!, $first: Int, $after: Cursor) {
  commissionRules(
    condition: { organizationId: $organizationId }
    first: $first
    after: $after
  ) {
    pageInfo {
      hasNextPage
      endCursor
    }
    nodes {
      ...CommissionRuleFields
    }
  }
}
    ${CommissionRuleFieldsFragmentDoc}`;
export const SetCommissionRuleDocument = gql`
    mutation SetCommissionRule($input: SetCommissionRuleInput!) {
  setCommissionRule(input: $input) {
    commissionRule {
      ...CommissionRuleFields
    }
  }
}
    ${CommissionRuleFieldsFragmentDoc}`;
export const CancelCommissionRuleChangeDocument = gql`
    mutation CancelCommissionRuleChange($input: CancelCommissionRuleChangeInput!) {
  cancelCommissionRuleChange(input: $input) {
    cancelledCount
  }
}
    `;
export const PartnersDocument = gql`
    query Partners($organizationId: String!, $first: Int, $after: Cursor) {
  partners(
    condition: { organizationId: $organizationId }
    first: $first
    after: $after
  ) {
    pageInfo {
      hasNextPage
      endCursor
    }
    nodes {
      ...PartnerFields
    }
  }
}
    ${PartnerFieldsFragmentDoc}
${ReferralCodeFieldsFragmentDoc}`;
export const PartnerDocument = gql`
    query Partner($rowId: UUID!) {
  partner(rowId: $rowId) {
    ...PartnerFields
    onboardingDocumentId
    onboardingSentOn
    onboardingPartnerSignedOn
    onboardingSignUrl
    taxFormReceivedOn
    taxFormUrl
    welcomeSentOn
    dispatchHeldOn
    agreementText
    agreementSha256
    agreementSentAt
    agreementDraft {
      text
      blanks
    }
    person {
      rowId
      emails
    }
    company {
      rowId
      email
    }
  }
}
    ${PartnerFieldsFragmentDoc}
${ReferralCodeFieldsFragmentDoc}`;
export const ContactPartnersDocument = gql`
    query ContactPartners($personId: UUID, $companyId: UUID) {
  partners(condition: { personId: $personId, companyId: $companyId }, first: 1) {
    nodes {
      rowId
    }
  }
}
    `;
export const CreatePartnerDocument = gql`
    mutation CreatePartner($input: CreatePartnerInput!) {
  createPartner(input: $input) {
    partner {
      rowId
    }
  }
}
    `;
export const UpdatePartnerDocument = gql`
    mutation UpdatePartner($input: UpdatePartnerInput!) {
  updatePartner(input: $input) {
    partner {
      rowId
      status
      endedOn
      pausedOn
      pauseReason
      agreementSignedOn
    }
  }
}
    `;
export const DeletePartnerDocument = gql`
    mutation DeletePartner($input: DeletePartnerInput!) {
  deletePartner(input: $input) {
    deletedPartnerId
  }
}
    `;
export const CreateReferralCodeDocument = gql`
    mutation CreateReferralCode($input: CreateReferralCodeInput!) {
  createReferralCode(input: $input) {
    referralCode {
      ...ReferralCodeFields
    }
  }
}
    ${ReferralCodeFieldsFragmentDoc}`;
export const UpdateReferralCodeDocument = gql`
    mutation UpdateReferralCode($input: UpdateReferralCodeInput!) {
  updateReferralCode(input: $input) {
    referralCode {
      ...ReferralCodeFields
    }
  }
}
    ${ReferralCodeFieldsFragmentDoc}`;
export const DeleteReferralCodeDocument = gql`
    mutation DeleteReferralCode($input: DeleteReferralCodeInput!) {
  deleteReferralCode(input: $input) {
    deletedReferralCodeId
  }
}
    `;
export const PartnerStatementsDocument = gql`
    query PartnerStatements($organizationId: String!, $programId: UUID!, $asOf: Date) {
  partnerStatements(
    organizationId: $organizationId
    programId: $programId
    asOf: $asOf
  ) {
    partnerId
    partnerName
    lifetimeSales
    levelSales
    currentRate
    earned
    paid
    owed
    clawedBack
    writtenOff
    payNow
    finalPayment
    pendingCount
    pendingAmount
    dueCount
    reviewCount
    conversionCount
  }
}
    `;
export const PartnerConversionsDocument = gql`
    query PartnerConversions($partnerId: UUID!, $first: Int, $after: Cursor) {
  conversions(
    condition: { partnerId: $partnerId }
    orderBy: OCCURRED_ON_DESC
    first: $first
    after: $after
  ) {
    pageInfo {
      hasNextPage
      endCursor
    }
    nodes {
      rowId
      referralCodeId
      code
      channel
      externalOrderId
      occurredOn
      baseAmount
      currency
      state
      reviewReason
      commissions {
        nodes {
          rowId
          amount
          rate
          status
          holdUntil
          reversalReason
        }
      }
    }
  }
}
    `;
export const PartnerPayoutsDocument = gql`
    query PartnerPayouts($partnerId: UUID!, $first: Int, $after: Cursor) {
  payouts(condition: { partnerId: $partnerId }, first: $first, after: $after) {
    pageInfo {
      hasNextPage
      endCursor
    }
    nodes {
      rowId
      amount
      currency
      paidOn
      method
      reference
      note
      origin
      statementSentAt
      voidedAt
      voidReason
    }
  }
}
    `;
export const PartnerNonCashItemsDocument = gql`
    query PartnerNonCashItems($partnerId: UUID!) {
  partnerNonCashItems(condition: { partnerId: $partnerId }) {
    nodes {
      ...PartnerNonCashItemFields
    }
  }
}
    ${PartnerNonCashItemFieldsFragmentDoc}`;
export const CreatePartnerNonCashItemDocument = gql`
    mutation CreatePartnerNonCashItem($input: CreatePartnerNonCashItemInput!) {
  createPartnerNonCashItem(input: $input) {
    partnerNonCashItem {
      ...PartnerNonCashItemFields
    }
  }
}
    ${PartnerNonCashItemFieldsFragmentDoc}`;
export const UpdatePartnerNonCashItemDocument = gql`
    mutation UpdatePartnerNonCashItem($input: UpdatePartnerNonCashItemInput!) {
  updatePartnerNonCashItem(input: $input) {
    partnerNonCashItem {
      ...PartnerNonCashItemFields
    }
  }
}
    ${PartnerNonCashItemFieldsFragmentDoc}`;
export const DeletePartnerNonCashItemDocument = gql`
    mutation DeletePartnerNonCashItem($input: DeletePartnerNonCashItemInput!) {
  deletePartnerNonCashItem(input: $input) {
    deletedPartnerNonCashItemId
  }
}
    `;
export const ImportEtsyPartnerOrdersDocument = gql`
    mutation ImportEtsyPartnerOrders($input: ImportEtsyPartnerOrdersInput!) {
  importEtsyPartnerOrders(input: $input) {
    dryRun
    parsedRows
    codedRows
    newConversions
    updatedConversions
    unchangedConversions
    beforeStart
    usedAfterEnd {
      code
      partnerId
      partnerName
      orders
      latestOn
    }
    otherProgramOrders
    refundedConversions
    reducedConversions
    unmatchedCodes {
      code
      orders
    }
    review {
      externalOrderId
      partnerId
      partnerName
      reason
    }
    perPartner {
      partnerId
      partnerName
      newCount
      newBase
      newCommission
    }
    verifiedAgainstSync
    missingCommissionRule
  }
}
    `;
export const ReviewConversionsDocument = gql`
    query ReviewConversions($organizationId: String!, $first: Int, $after: Cursor) {
  conversions(
    condition: { organizationId: $organizationId, state: "review" }
    orderBy: OCCURRED_ON_DESC
    first: $first
    after: $after
  ) {
    pageInfo {
      hasNextPage
      endCursor
    }
    nodes {
      rowId
      partnerId
      externalOrderId
      occurredOn
      baseAmount
      currency
      reviewReason
      facts
    }
  }
}
    `;
export const ResolvePartnerConversionDocument = gql`
    mutation ResolvePartnerConversion($input: ResolvePartnerConversionInput!) {
  resolvePartnerConversion(input: $input) {
    conversion {
      rowId
      state
    }
  }
}
    `;
export const StatusCommissionsDocument = gql`
    query StatusCommissions($organizationId: String!, $status: String!, $first: Int, $after: Cursor) {
  commissions(
    condition: { organizationId: $organizationId, status: $status }
    orderBy: HOLD_UNTIL_ASC
    first: $first
    after: $after
  ) {
    pageInfo {
      hasNextPage
      endCursor
    }
    nodes {
      rowId
      partnerId
      amount
      rate
      currency
      status
      holdUntil
      conversion {
        rowId
        externalOrderId
        occurredOn
        baseAmount
      }
    }
  }
}
    `;
export const ApprovePartnerCommissionsDocument = gql`
    mutation ApprovePartnerCommissions($input: ApprovePartnerCommissionsInput!) {
  approvePartnerCommissions(input: $input) {
    approvedCount
    approvedAmount
  }
}
    `;
export const WorkspacePayoutsDocument = gql`
    query WorkspacePayouts($organizationId: String!, $first: Int, $after: Cursor) {
  payouts(
    condition: { organizationId: $organizationId }
    first: $first
    after: $after
  ) {
    pageInfo {
      hasNextPage
      endCursor
    }
    nodes {
      rowId
      partnerId
      amount
      currency
      paidOn
      method
      reference
      origin
      statementSentAt
      voidedAt
    }
  }
}
    `;
export const RecordPartnerPayoutDocument = gql`
    mutation RecordPartnerPayout($input: RecordPartnerPayoutInput!) {
  recordPartnerPayout(input: $input) {
    payout {
      rowId
      amount
    }
  }
}
    `;
export const SendPartnerOnboardingDocument = gql`
    mutation SendPartnerOnboarding($input: SendPartnerOnboardingInput!) {
  sendPartnerOnboarding(input: $input) {
    partner {
      rowId
      onboardingDocumentId
      onboardingSentOn
      taxFormStatus
    }
  }
}
    `;
export const ResendPartnerStatementDocument = gql`
    mutation ResendPartnerStatement($input: ResendPartnerStatementInput!) {
  resendPartnerStatement(input: $input) {
    payout {
      rowId
      statementSentAt
    }
  }
}
    `;
export const VoidPartnerPayoutDocument = gql`
    mutation VoidPartnerPayout($input: VoidPartnerPayoutInput!) {
  voidPartnerPayout(input: $input) {
    payout {
      rowId
      voidedAt
    }
  }
}
    `;
export const ReversePartnerCommissionDocument = gql`
    mutation ReversePartnerCommission($input: ReversePartnerCommissionInput!) {
  reversePartnerCommission(input: $input) {
    commission {
      rowId
      status
    }
  }
}
    `;
export const PartnerCodeAlertsDocument = gql`
    query PartnerCodeAlerts($organizationId: String!) {
  partnerCodeAlerts(organizationId: $organizationId) {
    couponsToCreate {
      referralCodeId
      code
      channel
      partnerId
      partnerName
    }
    couponsToTurnOff {
      referralCodeId
      code
      channel
      partnerId
      partnerName
      reason
    }
    codesUsedAfterEnd {
      referralCodeId
      code
      channel
      partnerId
      partnerName
      orders
      latestOn
    }
  }
}
    `;
export const PartnerImportStatusDocument = gql`
    query PartnerImportStatus($organizationId: String!) {
  partnerImportStatus(organizationId: $organizationId) {
    lastImportAt
    lastImportedOrderOn
    unimportedCouponOrders
  }
}
    `;
export const PartnerApplicationsDocument = gql`
    query PartnerApplications($organizationId: String!, $first: Int, $after: Cursor) {
  partnerApplications(
    condition: { organizationId: $organizationId }
    first: $first
    after: $after
  ) {
    pageInfo {
      hasNextPage
      endCursor
    }
    nodes {
      ...PartnerApplicationFields
    }
  }
}
    ${PartnerApplicationFieldsFragmentDoc}`;
export const InvitePartnerDocument = gql`
    mutation InvitePartner($input: InvitePartnerInput!) {
  invitePartner(input: $input) {
    partnerApplication {
      rowId
    }
  }
}
    `;
export const ApprovePartnerApplicationDocument = gql`
    mutation ApprovePartnerApplication($input: ApprovePartnerApplicationInput!) {
  approvePartnerApplication(input: $input) {
    code
    partner {
      rowId
    }
    partnerApplication {
      rowId
      status
      partnerId
    }
  }
}
    `;
export const DeclinePartnerApplicationDocument = gql`
    mutation DeclinePartnerApplication($input: DeclinePartnerApplicationInput!) {
  declinePartnerApplication(input: $input) {
    partnerApplication {
      rowId
      status
    }
  }
}
    `;
export const DeletePartnerApplicationDocument = gql`
    mutation DeletePartnerApplication($input: DeletePartnerApplicationInput!) {
  deletePartnerApplication(input: $input) {
    deletedPartnerApplicationId
  }
}
    `;
export const DefaultPartnerWelcomeDocument = gql`
    query DefaultPartnerWelcome {
  defaultPartnerWelcome {
    subject
    message
    blanks
  }
}
    `;
export const DispatchPartnerDocument = gql`
    mutation DispatchPartner($input: DispatchPartnerInput!) {
  dispatchPartner(input: $input) {
    partner {
      rowId
      welcomeSentOn
      dispatchHeldOn
      onboardingSentOn
    }
    dispatch {
      ...PartnerDispatchFields
    }
  }
}
    ${PartnerDispatchFieldsFragmentDoc}`;
export const ConfirmEtsyCouponDocument = gql`
    mutation ConfirmEtsyCoupon($input: ConfirmEtsyCouponInput!) {
  confirmEtsyCoupon(input: $input) {
    referralCode {
      rowId
      code
      etsyCouponPending
    }
    partner {
      rowId
      welcomeSentOn
      dispatchHeldOn
    }
    dispatch {
      ...PartnerDispatchFields
    }
  }
}
    ${PartnerDispatchFieldsFragmentDoc}`;
export const PreparePartnerInviteDocument = gql`
    mutation PreparePartnerInvite($organizationId: String!) {
  preparePartnerInvite(organizationId: $organizationId) {
    savedViewId
    audienceId
    templateId
    templateCreated
  }
}
    `;
export const PartnerCodeRequestsDocument = gql`
    query PartnerCodeRequests($organizationId: String!) {
  partnerCodeRequests(
    condition: { organizationId: $organizationId, status: "new" }
  ) {
    nodes {
      rowId
      partnerId
      code
      partner {
        rowId
        person {
          rowId
          firstName
          middleName
          lastName
        }
        company {
          rowId
          name
        }
      }
    }
  }
}
    `;
export const ReviewPartnerCodeRequestDocument = gql`
    mutation ReviewPartnerCodeRequest($input: ReviewPartnerCodeRequestInput!) {
  reviewPartnerCodeRequest(input: $input) {
    partnerId
    code
    pending
  }
}
    `;
export const PartnerGuideDocument = gql`
    query PartnerGuide($partnerId: UUID!) {
  partnerGuide(partnerId: $partnerId) {
    dashboardUrl
    pdfBase64
  }
}
    `;
export const AllPeopleDocument = gql`
    query AllPeople($organizationId: String!, $first: Int, $after: Cursor) {
  people(
    condition: { organizationId: $organizationId }
    first: $first
    after: $after
  ) {
    pageInfo {
      hasNextPage
      endCursor
    }
    nodes {
      rowId
      organizationId
      firstName
      middleName
      lastName
      emails
      phone
      internal
      emailConsent
      avatarUrl
      tags
      notes
      referredById
      customFields
      createdAt
      updatedAt
    }
  }
}
    `;
export const CreatePersonDocument = gql`
    mutation CreatePerson($input: CreatePersonInput!) {
  createPerson(input: $input) {
    person {
      rowId
      firstName
      lastName
    }
  }
}
    `;
export const UpdatePersonDocument = gql`
    mutation UpdatePerson($input: UpdatePersonInput!) {
  updatePerson(input: $input) {
    person {
      rowId
      firstName
      lastName
    }
  }
}
    `;
export const DeletePersonDocument = gql`
    mutation DeletePerson($input: DeletePersonInput!) {
  deletePerson(input: $input) {
    deletedPersonId
  }
}
    `;
export const PeopleSourcesSettingsDocument = gql`
    query PeopleSourcesSettings($organizationId: String!) {
  organizationSettings(condition: { organizationId: $organizationId }, first: 1) {
    nodes {
      rowId
      peopleFromKeystoneForms
      peopleFromKeystoneNewsletter
      peopleFromKeystoneSkipped
      peopleFromKeystoneSkippedAt
      peopleFromBlinkSignups
      peopleFromBlinkSkipped
      peopleFromBlinkSkippedAt
    }
  }
}
    `;
export const CreatePeopleSourcesSettingsDocument = gql`
    mutation CreatePeopleSourcesSettings($input: CreateOrganizationSettingInput!) {
  createOrganizationSetting(input: $input) {
    organizationSetting {
      rowId
      peopleFromKeystoneForms
      peopleFromKeystoneNewsletter
      peopleFromBlinkSignups
    }
  }
}
    `;
export const UpdatePeopleSourcesSettingsDocument = gql`
    mutation UpdatePeopleSourcesSettings($input: UpdateOrganizationSettingInput!) {
  updateOrganizationSetting(input: $input) {
    organizationSetting {
      rowId
      peopleFromKeystoneForms
      peopleFromKeystoneNewsletter
      peopleFromBlinkSignups
    }
  }
}
    `;
export const PersonActivitiesDocument = gql`
    query PersonActivities($personId: UUID!) {
  personActivities(
    condition: { personId: $personId }
    orderBy: [OCCURRED_AT_DESC]
    first: 50
  ) {
    nodes {
      rowId
      source
      formName
      occurredAt
    }
  }
}
    `;
export const KeystoneFormMessageDocument = gql`
    query KeystoneFormMessage($organizationId: String!, $activityId: UUID!) {
  keystoneFormMessage(organizationId: $organizationId, activityId: $activityId) {
    status
    siteName
    formName
    submittedAt
    message
  }
}
    `;
export const AllProductsDocument = gql`
    query AllProducts($organizationId: String!) {
  products(condition: { organizationId: $organizationId }) {
    nodes {
      rowId
      organizationId
      name
      description
      sku
      unitPrice
      currentQuantity
      lowStockThreshold
      isActive
      category1
      category2
      collections
      createdAt
      updatedAt
    }
  }
}
    `;
export const CreateProductDocument = gql`
    mutation CreateProduct($input: CreateProductInput!) {
  createProduct(input: $input) {
    product {
      rowId
      name
    }
  }
}
    `;
export const UpdateProductDocument = gql`
    mutation UpdateProduct($input: UpdateProductInput!) {
  updateProduct(input: $input) {
    product {
      rowId
      name
    }
  }
}
    `;
export const DeleteProductDocument = gql`
    mutation DeleteProduct($input: DeleteProductInput!) {
  deleteProduct(input: $input) {
    deletedProductId
  }
}
    `;
export const InventoryAdjustmentsDocument = gql`
    query InventoryAdjustments($productId: UUID!) {
  inventoryAdjustments(condition: { productId: $productId }) {
    nodes {
      rowId
      productId
      quantityChange
      reason
      referenceId
      createdAt
    }
  }
}
    `;
export const CreateInventoryAdjustmentDocument = gql`
    mutation CreateInventoryAdjustment($input: CreateInventoryAdjustmentInput!) {
  createInventoryAdjustment(input: $input) {
    inventoryAdjustment {
      rowId
      quantityChange
    }
  }
}
    `;
export const AllQuotesDocument = gql`
    query AllQuotes($organizationId: String!) {
  quotes(condition: { organizationId: $organizationId }) {
    nodes {
      rowId
      organizationId
      quoteNumber
      companyId
      contactId
      clientName
      clientEmail
      additionalItemsLabel
      title
      description
      status
      validUntil
      projectType
      timeRange
      terms
      additionalTerms
      notes
      subtotal
      taxRate
      taxAmount
      total
      currency
      convertedInvoiceId
      createdAt
      updatedAt
      company {
        rowId
        name
      }
      contact {
        rowId
        firstName
        lastName
      }
      quoteLineItems(orderBy: [SORT_ORDER_ASC]) {
        nodes {
          rowId
          quoteId
          productId
          description
          subtitle
          quantity
          unitPrice
          amount
          pricingType
          estimatedHours
          hourlyRate
          weeklyCapHours
          monthlyCapHours
          maxCapHours
          minimumBillingMinutes
          royaltyPercentage
          royaltyTimeframe
          royaltyTimeframeUnit
          royaltyThreshold
          royaltyBuyoutAmount
          sortOrder
          deliverables
          acceptanceCriteria
        }
      }
    }
  }
}
    `;
export const CreateQuoteDocument = gql`
    mutation CreateQuote($input: CreateQuoteInput!) {
  createQuote(input: $input) {
    quote {
      rowId
      quoteNumber
    }
  }
}
    `;
export const UpdateQuoteDocument = gql`
    mutation UpdateQuote($input: UpdateQuoteInput!) {
  updateQuote(input: $input) {
    quote {
      rowId
      quoteNumber
    }
  }
}
    `;
export const DeleteQuoteDocument = gql`
    mutation DeleteQuote($input: DeleteQuoteInput!) {
  deleteQuote(input: $input) {
    deletedQuoteId
  }
}
    `;
export const CreateQuoteLineItemDocument = gql`
    mutation CreateQuoteLineItem($input: CreateQuoteLineItemInput!) {
  createQuoteLineItem(input: $input) {
    quoteLineItem {
      rowId
    }
  }
}
    `;
export const DeleteQuoteLineItemDocument = gql`
    mutation DeleteQuoteLineItem($input: DeleteQuoteLineItemInput!) {
  deleteQuoteLineItem(input: $input) {
    deletedQuoteLineItemId
  }
}
    `;
export const ConvertQuoteToInvoiceDocument = gql`
    mutation ConvertQuoteToInvoice($input: ConvertQuoteToInvoiceInput!) {
  convertQuoteToInvoice(input: $input) {
    invoiceId
    invoiceNumber
    skippedLineItems {
      rowId
      description
      pricingType
    }
  }
}
    `;
export const SavedViewsDocument = gql`
    query SavedViews($organizationId: String!) {
  savedViews(condition: { organizationId: $organizationId }) {
    nodes {
      rowId
      entity
      name
      filters
      position
    }
  }
}
    `;
export const CreateSavedViewDocument = gql`
    mutation CreateSavedView($input: CreateSavedViewInput!) {
  createSavedView(input: $input) {
    savedView {
      rowId
    }
  }
}
    `;
export const UpdateSavedViewDocument = gql`
    mutation UpdateSavedView($input: UpdateSavedViewInput!) {
  updateSavedView(input: $input) {
    savedView {
      rowId
    }
  }
}
    `;
export const DeleteSavedViewDocument = gql`
    mutation DeleteSavedView($input: DeleteSavedViewInput!) {
  deleteSavedView(input: $input) {
    deletedSavedViewId
  }
}
    `;
export const StartHeraldEmailDocument = gql`
    mutation StartHeraldEmail($organizationId: String!, $savedViewId: UUID) {
  startHeraldEmail(organizationId: $organizationId, savedViewId: $savedViewId) {
    audienceId
    created
  }
}
    `;
export const WorkspaceProfileDocument = gql`
    query WorkspaceProfile($organizationId: String!) {
  organizationSettings(condition: { organizationId: $organizationId }, first: 1) {
    nodes {
      ...WorkspaceProfileFields
    }
  }
}
    ${WorkspaceProfileFieldsFragmentDoc}`;
export const CreateWorkspaceProfileDocument = gql`
    mutation CreateWorkspaceProfile($input: CreateOrganizationSettingInput!) {
  createOrganizationSetting(input: $input) {
    organizationSetting {
      ...WorkspaceProfileFields
    }
  }
}
    ${WorkspaceProfileFieldsFragmentDoc}`;
export const UpdateWorkspaceProfileDocument = gql`
    mutation UpdateWorkspaceProfile($input: UpdateOrganizationSettingInput!) {
  updateOrganizationSetting(input: $input) {
    organizationSetting {
      ...WorkspaceProfileFields
    }
  }
}
    ${WorkspaceProfileFieldsFragmentDoc}`;
export const WorkspacePlanDocument = gql`
    query WorkspacePlan($organizationId: String!) {
  workspacePlan(organizationId: $organizationId) {
    tier
    source
    limits {
      key
      limit
      used
    }
  }
}
    `;
export const WorkspaceHiddenFieldsDocument = gql`
    query WorkspaceHiddenFields($organizationId: String!) {
  organizationSettings(condition: { organizationId: $organizationId }, first: 1) {
    nodes {
      rowId
      hiddenFields
    }
  }
}
    `;
export const CreateWorkspaceHiddenFieldsDocument = gql`
    mutation CreateWorkspaceHiddenFields($input: CreateOrganizationSettingInput!) {
  createOrganizationSetting(input: $input) {
    organizationSetting {
      rowId
      hiddenFields
    }
  }
}
    `;
export const UpdateWorkspaceHiddenFieldsDocument = gql`
    mutation UpdateWorkspaceHiddenFields($input: UpdateOrganizationSettingInput!) {
  updateOrganizationSetting(input: $input) {
    organizationSetting {
      rowId
      hiddenFields
    }
  }
}
    `;
export const WorkspaceModulesDocument = gql`
    query WorkspaceModules($organizationId: String!) {
  workspaceModules(organizationId: $organizationId) {
    ...WorkspaceModuleFields
  }
}
    ${WorkspaceModuleFieldsFragmentDoc}`;
export const SetWorkspaceModuleDocument = gql`
    mutation SetWorkspaceModule($input: SetWorkspaceModuleInput!) {
  setWorkspaceModule(input: $input) {
    module {
      ...WorkspaceModuleFields
    }
  }
}
    ${WorkspaceModuleFieldsFragmentDoc}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    AllCompanies(variables: AllCompaniesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<AllCompaniesQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<AllCompaniesQuery>({ document: AllCompaniesDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'AllCompanies', 'query', variables);
    },
    CreateCompany(variables: CreateCompanyMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateCompanyMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateCompanyMutation>({ document: CreateCompanyDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateCompany', 'mutation', variables);
    },
    UpdateCompany(variables: UpdateCompanyMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateCompanyMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateCompanyMutation>({ document: UpdateCompanyDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateCompany', 'mutation', variables);
    },
    DeleteCompany(variables: DeleteCompanyMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteCompanyMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteCompanyMutation>({ document: DeleteCompanyDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteCompany', 'mutation', variables);
    },
    CompanyMembersByCompany(variables: CompanyMembersByCompanyQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CompanyMembersByCompanyQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<CompanyMembersByCompanyQuery>({ document: CompanyMembersByCompanyDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CompanyMembersByCompany', 'query', variables);
    },
    CompanyMembersByPerson(variables: CompanyMembersByPersonQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CompanyMembersByPersonQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<CompanyMembersByPersonQuery>({ document: CompanyMembersByPersonDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CompanyMembersByPerson', 'query', variables);
    },
    CreateCompanyMember(variables: CreateCompanyMemberMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateCompanyMemberMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateCompanyMemberMutation>({ document: CreateCompanyMemberDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateCompanyMember', 'mutation', variables);
    },
    UpdateCompanyMember(variables: UpdateCompanyMemberMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateCompanyMemberMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateCompanyMemberMutation>({ document: UpdateCompanyMemberDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateCompanyMember', 'mutation', variables);
    },
    DeleteCompanyMember(variables: DeleteCompanyMemberMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteCompanyMemberMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteCompanyMemberMutation>({ document: DeleteCompanyMemberDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteCompanyMember', 'mutation', variables);
    },
    WorkspaceCompanyMembers(variables: WorkspaceCompanyMembersQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<WorkspaceCompanyMembersQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<WorkspaceCompanyMembersQuery>({ document: WorkspaceCompanyMembersDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'WorkspaceCompanyMembers', 'query', variables);
    },
    WorkspaceCredits(variables: WorkspaceCreditsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<WorkspaceCreditsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<WorkspaceCreditsQuery>({ document: WorkspaceCreditsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'WorkspaceCredits', 'query', variables);
    },
    ApplyInvoiceCredit(variables: ApplyInvoiceCreditMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ApplyInvoiceCreditMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ApplyInvoiceCreditMutation>({ document: ApplyInvoiceCreditDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ApplyInvoiceCredit', 'mutation', variables);
    },
    CustomFields(variables: CustomFieldsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CustomFieldsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<CustomFieldsQuery>({ document: CustomFieldsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CustomFields', 'query', variables);
    },
    CreateCustomField(variables: CreateCustomFieldMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateCustomFieldMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateCustomFieldMutation>({ document: CreateCustomFieldDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateCustomField', 'mutation', variables);
    },
    UpdateCustomField(variables: UpdateCustomFieldMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateCustomFieldMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateCustomFieldMutation>({ document: UpdateCustomFieldDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateCustomField', 'mutation', variables);
    },
    DeleteCustomField(variables: DeleteCustomFieldMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteCustomFieldMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteCustomFieldMutation>({ document: DeleteCustomFieldDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteCustomField', 'mutation', variables);
    },
    DocumentNumberingConfigs(variables: DocumentNumberingConfigsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DocumentNumberingConfigsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<DocumentNumberingConfigsQuery>({ document: DocumentNumberingConfigsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DocumentNumberingConfigs', 'query', variables);
    },
    CreateDocumentNumberingConfig(variables: CreateDocumentNumberingConfigMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateDocumentNumberingConfigMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateDocumentNumberingConfigMutation>({ document: CreateDocumentNumberingConfigDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateDocumentNumberingConfig', 'mutation', variables);
    },
    UpdateDocumentNumberingConfig(variables: UpdateDocumentNumberingConfigMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateDocumentNumberingConfigMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateDocumentNumberingConfigMutation>({ document: UpdateDocumentNumberingConfigDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateDocumentNumberingConfig', 'mutation', variables);
    },
    DeleteDocumentNumberingConfig(variables: DeleteDocumentNumberingConfigMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteDocumentNumberingConfigMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteDocumentNumberingConfigMutation>({ document: DeleteDocumentNumberingConfigDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteDocumentNumberingConfig', 'mutation', variables);
    },
    GenerateDocumentNumber(variables: GenerateDocumentNumberMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<GenerateDocumentNumberMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<GenerateDocumentNumberMutation>({ document: GenerateDocumentNumberDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'GenerateDocumentNumber', 'mutation', variables);
    },
    EmailCampaigns(variables: EmailCampaignsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<EmailCampaignsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<EmailCampaignsQuery>({ document: EmailCampaignsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'EmailCampaigns', 'query', variables);
    },
    EmailCampaign(variables: EmailCampaignQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<EmailCampaignQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<EmailCampaignQuery>({ document: EmailCampaignDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'EmailCampaign', 'query', variables);
    },
    EmailRecipientsByPerson(variables: EmailRecipientsByPersonQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<EmailRecipientsByPersonQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<EmailRecipientsByPersonQuery>({ document: EmailRecipientsByPersonDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'EmailRecipientsByPerson', 'query', variables);
    },
    EmailSending(variables: EmailSendingQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<EmailSendingQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<EmailSendingQuery>({ document: EmailSendingDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'EmailSending', 'query', variables);
    },
    DeleteEmailCampaign(variables: DeleteEmailCampaignMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteEmailCampaignMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteEmailCampaignMutation>({ document: DeleteEmailCampaignDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteEmailCampaign', 'mutation', variables);
    },
    UpdateEmailRecipient(variables: UpdateEmailRecipientMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateEmailRecipientMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateEmailRecipientMutation>({ document: UpdateEmailRecipientDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateEmailRecipient', 'mutation', variables);
    },
    ConnectHerald(variables: ConnectHeraldMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ConnectHeraldMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ConnectHeraldMutation>({ document: ConnectHeraldDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ConnectHerald', 'mutation', variables);
    },
    LinkHeraldContacts(variables: LinkHeraldContactsMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<LinkHeraldContactsMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<LinkHeraldContactsMutation>({ document: LinkHeraldContactsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'LinkHeraldContacts', 'mutation', variables);
    },
    WorkspaceEmailEngagement(variables: WorkspaceEmailEngagementQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<WorkspaceEmailEngagementQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<WorkspaceEmailEngagementQuery>({ document: WorkspaceEmailEngagementDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'WorkspaceEmailEngagement', 'query', variables);
    },
    HeraldEmailActivity(variables: HeraldEmailActivityQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<HeraldEmailActivityQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<HeraldEmailActivityQuery>({ document: HeraldEmailActivityDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'HeraldEmailActivity', 'query', variables);
    },
    AllInvoices(variables: AllInvoicesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<AllInvoicesQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<AllInvoicesQuery>({ document: AllInvoicesDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'AllInvoices', 'query', variables);
    },
    CreateInvoice(variables: CreateInvoiceMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateInvoiceMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateInvoiceMutation>({ document: CreateInvoiceDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateInvoice', 'mutation', variables);
    },
    UpdateInvoice(variables: UpdateInvoiceMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateInvoiceMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateInvoiceMutation>({ document: UpdateInvoiceDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateInvoice', 'mutation', variables);
    },
    DeleteInvoice(variables: DeleteInvoiceMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteInvoiceMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteInvoiceMutation>({ document: DeleteInvoiceDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteInvoice', 'mutation', variables);
    },
    CreateInvoiceLineItem(variables: CreateInvoiceLineItemMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateInvoiceLineItemMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateInvoiceLineItemMutation>({ document: CreateInvoiceLineItemDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateInvoiceLineItem', 'mutation', variables);
    },
    DeleteInvoiceLineItem(variables: DeleteInvoiceLineItemMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteInvoiceLineItemMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteInvoiceLineItemMutation>({ document: DeleteInvoiceLineItemDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteInvoiceLineItem', 'mutation', variables);
    },
    CreatePayment(variables: CreatePaymentMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreatePaymentMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreatePaymentMutation>({ document: CreatePaymentDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreatePayment', 'mutation', variables);
    },
    DeletePayment(variables: DeletePaymentMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeletePaymentMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeletePaymentMutation>({ document: DeletePaymentDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeletePayment', 'mutation', variables);
    },
    PaidInvoiceTotals(variables: PaidInvoiceTotalsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PaidInvoiceTotalsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PaidInvoiceTotalsQuery>({ document: PaidInvoiceTotalsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PaidInvoiceTotals', 'query', variables);
    },
    CompanyInvoices(variables: CompanyInvoicesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CompanyInvoicesQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<CompanyInvoicesQuery>({ document: CompanyInvoicesDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CompanyInvoices', 'query', variables);
    },
    ContactInvoices(variables: ContactInvoicesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ContactInvoicesQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ContactInvoicesQuery>({ document: ContactInvoicesDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ContactInvoices', 'query', variables);
    },
    PartnerProductPicks(variables: PartnerProductPicksQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PartnerProductPicksQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PartnerProductPicksQuery>({ document: PartnerProductPicksDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PartnerProductPicks', 'query', variables);
    },
    CreatePartnerProductPick(variables: CreatePartnerProductPickMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreatePartnerProductPickMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreatePartnerProductPickMutation>({ document: CreatePartnerProductPickDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreatePartnerProductPick', 'mutation', variables);
    },
    DeletePartnerProductPick(variables: DeletePartnerProductPickMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeletePartnerProductPickMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeletePartnerProductPickMutation>({ document: DeletePartnerProductPickDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeletePartnerProductPick', 'mutation', variables);
    },
    PartnerFeedPreview(variables: PartnerFeedPreviewQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PartnerFeedPreviewQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PartnerFeedPreviewQuery>({ document: PartnerFeedPreviewDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PartnerFeedPreview', 'query', variables);
    },
    PartnerSiteKeys(variables: PartnerSiteKeysQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PartnerSiteKeysQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PartnerSiteKeysQuery>({ document: PartnerSiteKeysDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PartnerSiteKeys', 'query', variables);
    },
    CreatePartnerSiteKey(variables: CreatePartnerSiteKeyMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreatePartnerSiteKeyMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreatePartnerSiteKeyMutation>({ document: CreatePartnerSiteKeyDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreatePartnerSiteKey', 'mutation', variables);
    },
    RevokeApiKey(variables: RevokeApiKeyMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<RevokeApiKeyMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<RevokeApiKeyMutation>({ document: RevokeApiKeyDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'RevokeApiKey', 'mutation', variables);
    },
    PartnerPrograms(variables: PartnerProgramsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PartnerProgramsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PartnerProgramsQuery>({ document: PartnerProgramsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PartnerPrograms', 'query', variables);
    },
    CreatePartnerProgram(variables: CreatePartnerProgramMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreatePartnerProgramMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreatePartnerProgramMutation>({ document: CreatePartnerProgramDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreatePartnerProgram', 'mutation', variables);
    },
    UpdatePartnerProgram(variables: UpdatePartnerProgramMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdatePartnerProgramMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdatePartnerProgramMutation>({ document: UpdatePartnerProgramDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdatePartnerProgram', 'mutation', variables);
    },
    CommissionRules(variables: CommissionRulesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CommissionRulesQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<CommissionRulesQuery>({ document: CommissionRulesDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CommissionRules', 'query', variables);
    },
    SetCommissionRule(variables: SetCommissionRuleMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<SetCommissionRuleMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<SetCommissionRuleMutation>({ document: SetCommissionRuleDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'SetCommissionRule', 'mutation', variables);
    },
    CancelCommissionRuleChange(variables: CancelCommissionRuleChangeMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CancelCommissionRuleChangeMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CancelCommissionRuleChangeMutation>({ document: CancelCommissionRuleChangeDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CancelCommissionRuleChange', 'mutation', variables);
    },
    Partners(variables: PartnersQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PartnersQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PartnersQuery>({ document: PartnersDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'Partners', 'query', variables);
    },
    Partner(variables: PartnerQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PartnerQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PartnerQuery>({ document: PartnerDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'Partner', 'query', variables);
    },
    ContactPartners(variables?: ContactPartnersQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ContactPartnersQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ContactPartnersQuery>({ document: ContactPartnersDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ContactPartners', 'query', variables);
    },
    CreatePartner(variables: CreatePartnerMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreatePartnerMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreatePartnerMutation>({ document: CreatePartnerDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreatePartner', 'mutation', variables);
    },
    UpdatePartner(variables: UpdatePartnerMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdatePartnerMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdatePartnerMutation>({ document: UpdatePartnerDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdatePartner', 'mutation', variables);
    },
    DeletePartner(variables: DeletePartnerMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeletePartnerMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeletePartnerMutation>({ document: DeletePartnerDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeletePartner', 'mutation', variables);
    },
    CreateReferralCode(variables: CreateReferralCodeMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateReferralCodeMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateReferralCodeMutation>({ document: CreateReferralCodeDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateReferralCode', 'mutation', variables);
    },
    UpdateReferralCode(variables: UpdateReferralCodeMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateReferralCodeMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateReferralCodeMutation>({ document: UpdateReferralCodeDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateReferralCode', 'mutation', variables);
    },
    DeleteReferralCode(variables: DeleteReferralCodeMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteReferralCodeMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteReferralCodeMutation>({ document: DeleteReferralCodeDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteReferralCode', 'mutation', variables);
    },
    PartnerStatements(variables: PartnerStatementsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PartnerStatementsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PartnerStatementsQuery>({ document: PartnerStatementsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PartnerStatements', 'query', variables);
    },
    PartnerConversions(variables: PartnerConversionsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PartnerConversionsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PartnerConversionsQuery>({ document: PartnerConversionsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PartnerConversions', 'query', variables);
    },
    PartnerPayouts(variables: PartnerPayoutsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PartnerPayoutsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PartnerPayoutsQuery>({ document: PartnerPayoutsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PartnerPayouts', 'query', variables);
    },
    PartnerNonCashItems(variables: PartnerNonCashItemsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PartnerNonCashItemsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PartnerNonCashItemsQuery>({ document: PartnerNonCashItemsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PartnerNonCashItems', 'query', variables);
    },
    CreatePartnerNonCashItem(variables: CreatePartnerNonCashItemMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreatePartnerNonCashItemMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreatePartnerNonCashItemMutation>({ document: CreatePartnerNonCashItemDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreatePartnerNonCashItem', 'mutation', variables);
    },
    UpdatePartnerNonCashItem(variables: UpdatePartnerNonCashItemMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdatePartnerNonCashItemMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdatePartnerNonCashItemMutation>({ document: UpdatePartnerNonCashItemDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdatePartnerNonCashItem', 'mutation', variables);
    },
    DeletePartnerNonCashItem(variables: DeletePartnerNonCashItemMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeletePartnerNonCashItemMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeletePartnerNonCashItemMutation>({ document: DeletePartnerNonCashItemDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeletePartnerNonCashItem', 'mutation', variables);
    },
    ImportEtsyPartnerOrders(variables: ImportEtsyPartnerOrdersMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ImportEtsyPartnerOrdersMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ImportEtsyPartnerOrdersMutation>({ document: ImportEtsyPartnerOrdersDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ImportEtsyPartnerOrders', 'mutation', variables);
    },
    ReviewConversions(variables: ReviewConversionsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ReviewConversionsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ReviewConversionsQuery>({ document: ReviewConversionsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ReviewConversions', 'query', variables);
    },
    ResolvePartnerConversion(variables: ResolvePartnerConversionMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ResolvePartnerConversionMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ResolvePartnerConversionMutation>({ document: ResolvePartnerConversionDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ResolvePartnerConversion', 'mutation', variables);
    },
    StatusCommissions(variables: StatusCommissionsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<StatusCommissionsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<StatusCommissionsQuery>({ document: StatusCommissionsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'StatusCommissions', 'query', variables);
    },
    ApprovePartnerCommissions(variables: ApprovePartnerCommissionsMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ApprovePartnerCommissionsMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ApprovePartnerCommissionsMutation>({ document: ApprovePartnerCommissionsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ApprovePartnerCommissions', 'mutation', variables);
    },
    WorkspacePayouts(variables: WorkspacePayoutsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<WorkspacePayoutsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<WorkspacePayoutsQuery>({ document: WorkspacePayoutsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'WorkspacePayouts', 'query', variables);
    },
    RecordPartnerPayout(variables: RecordPartnerPayoutMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<RecordPartnerPayoutMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<RecordPartnerPayoutMutation>({ document: RecordPartnerPayoutDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'RecordPartnerPayout', 'mutation', variables);
    },
    SendPartnerOnboarding(variables: SendPartnerOnboardingMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<SendPartnerOnboardingMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<SendPartnerOnboardingMutation>({ document: SendPartnerOnboardingDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'SendPartnerOnboarding', 'mutation', variables);
    },
    ResendPartnerStatement(variables: ResendPartnerStatementMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ResendPartnerStatementMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ResendPartnerStatementMutation>({ document: ResendPartnerStatementDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ResendPartnerStatement', 'mutation', variables);
    },
    VoidPartnerPayout(variables: VoidPartnerPayoutMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<VoidPartnerPayoutMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<VoidPartnerPayoutMutation>({ document: VoidPartnerPayoutDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'VoidPartnerPayout', 'mutation', variables);
    },
    ReversePartnerCommission(variables: ReversePartnerCommissionMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ReversePartnerCommissionMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ReversePartnerCommissionMutation>({ document: ReversePartnerCommissionDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ReversePartnerCommission', 'mutation', variables);
    },
    PartnerCodeAlerts(variables: PartnerCodeAlertsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PartnerCodeAlertsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PartnerCodeAlertsQuery>({ document: PartnerCodeAlertsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PartnerCodeAlerts', 'query', variables);
    },
    PartnerImportStatus(variables: PartnerImportStatusQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PartnerImportStatusQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PartnerImportStatusQuery>({ document: PartnerImportStatusDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PartnerImportStatus', 'query', variables);
    },
    PartnerApplications(variables: PartnerApplicationsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PartnerApplicationsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PartnerApplicationsQuery>({ document: PartnerApplicationsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PartnerApplications', 'query', variables);
    },
    InvitePartner(variables: InvitePartnerMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<InvitePartnerMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<InvitePartnerMutation>({ document: InvitePartnerDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'InvitePartner', 'mutation', variables);
    },
    ApprovePartnerApplication(variables: ApprovePartnerApplicationMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ApprovePartnerApplicationMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ApprovePartnerApplicationMutation>({ document: ApprovePartnerApplicationDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ApprovePartnerApplication', 'mutation', variables);
    },
    DeclinePartnerApplication(variables: DeclinePartnerApplicationMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeclinePartnerApplicationMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeclinePartnerApplicationMutation>({ document: DeclinePartnerApplicationDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeclinePartnerApplication', 'mutation', variables);
    },
    DeletePartnerApplication(variables: DeletePartnerApplicationMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeletePartnerApplicationMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeletePartnerApplicationMutation>({ document: DeletePartnerApplicationDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeletePartnerApplication', 'mutation', variables);
    },
    DefaultPartnerWelcome(variables?: DefaultPartnerWelcomeQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DefaultPartnerWelcomeQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<DefaultPartnerWelcomeQuery>({ document: DefaultPartnerWelcomeDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DefaultPartnerWelcome', 'query', variables);
    },
    DispatchPartner(variables: DispatchPartnerMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DispatchPartnerMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DispatchPartnerMutation>({ document: DispatchPartnerDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DispatchPartner', 'mutation', variables);
    },
    ConfirmEtsyCoupon(variables: ConfirmEtsyCouponMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ConfirmEtsyCouponMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ConfirmEtsyCouponMutation>({ document: ConfirmEtsyCouponDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ConfirmEtsyCoupon', 'mutation', variables);
    },
    PreparePartnerInvite(variables: PreparePartnerInviteMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PreparePartnerInviteMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<PreparePartnerInviteMutation>({ document: PreparePartnerInviteDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PreparePartnerInvite', 'mutation', variables);
    },
    PartnerCodeRequests(variables: PartnerCodeRequestsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PartnerCodeRequestsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PartnerCodeRequestsQuery>({ document: PartnerCodeRequestsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PartnerCodeRequests', 'query', variables);
    },
    ReviewPartnerCodeRequest(variables: ReviewPartnerCodeRequestMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ReviewPartnerCodeRequestMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ReviewPartnerCodeRequestMutation>({ document: ReviewPartnerCodeRequestDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ReviewPartnerCodeRequest', 'mutation', variables);
    },
    PartnerGuide(variables: PartnerGuideQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PartnerGuideQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PartnerGuideQuery>({ document: PartnerGuideDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PartnerGuide', 'query', variables);
    },
    AllPeople(variables: AllPeopleQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<AllPeopleQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<AllPeopleQuery>({ document: AllPeopleDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'AllPeople', 'query', variables);
    },
    CreatePerson(variables: CreatePersonMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreatePersonMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreatePersonMutation>({ document: CreatePersonDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreatePerson', 'mutation', variables);
    },
    UpdatePerson(variables: UpdatePersonMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdatePersonMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdatePersonMutation>({ document: UpdatePersonDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdatePerson', 'mutation', variables);
    },
    DeletePerson(variables: DeletePersonMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeletePersonMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeletePersonMutation>({ document: DeletePersonDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeletePerson', 'mutation', variables);
    },
    PeopleSourcesSettings(variables: PeopleSourcesSettingsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PeopleSourcesSettingsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PeopleSourcesSettingsQuery>({ document: PeopleSourcesSettingsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PeopleSourcesSettings', 'query', variables);
    },
    CreatePeopleSourcesSettings(variables: CreatePeopleSourcesSettingsMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreatePeopleSourcesSettingsMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreatePeopleSourcesSettingsMutation>({ document: CreatePeopleSourcesSettingsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreatePeopleSourcesSettings', 'mutation', variables);
    },
    UpdatePeopleSourcesSettings(variables: UpdatePeopleSourcesSettingsMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdatePeopleSourcesSettingsMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdatePeopleSourcesSettingsMutation>({ document: UpdatePeopleSourcesSettingsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdatePeopleSourcesSettings', 'mutation', variables);
    },
    PersonActivities(variables: PersonActivitiesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<PersonActivitiesQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PersonActivitiesQuery>({ document: PersonActivitiesDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'PersonActivities', 'query', variables);
    },
    KeystoneFormMessage(variables: KeystoneFormMessageQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<KeystoneFormMessageQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<KeystoneFormMessageQuery>({ document: KeystoneFormMessageDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'KeystoneFormMessage', 'query', variables);
    },
    AllProducts(variables: AllProductsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<AllProductsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<AllProductsQuery>({ document: AllProductsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'AllProducts', 'query', variables);
    },
    CreateProduct(variables: CreateProductMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateProductMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateProductMutation>({ document: CreateProductDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateProduct', 'mutation', variables);
    },
    UpdateProduct(variables: UpdateProductMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateProductMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateProductMutation>({ document: UpdateProductDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateProduct', 'mutation', variables);
    },
    DeleteProduct(variables: DeleteProductMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteProductMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteProductMutation>({ document: DeleteProductDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteProduct', 'mutation', variables);
    },
    InventoryAdjustments(variables: InventoryAdjustmentsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<InventoryAdjustmentsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<InventoryAdjustmentsQuery>({ document: InventoryAdjustmentsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'InventoryAdjustments', 'query', variables);
    },
    CreateInventoryAdjustment(variables: CreateInventoryAdjustmentMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateInventoryAdjustmentMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateInventoryAdjustmentMutation>({ document: CreateInventoryAdjustmentDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateInventoryAdjustment', 'mutation', variables);
    },
    AllQuotes(variables: AllQuotesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<AllQuotesQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<AllQuotesQuery>({ document: AllQuotesDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'AllQuotes', 'query', variables);
    },
    CreateQuote(variables: CreateQuoteMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateQuoteMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateQuoteMutation>({ document: CreateQuoteDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateQuote', 'mutation', variables);
    },
    UpdateQuote(variables: UpdateQuoteMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateQuoteMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateQuoteMutation>({ document: UpdateQuoteDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateQuote', 'mutation', variables);
    },
    DeleteQuote(variables: DeleteQuoteMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteQuoteMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteQuoteMutation>({ document: DeleteQuoteDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteQuote', 'mutation', variables);
    },
    CreateQuoteLineItem(variables: CreateQuoteLineItemMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateQuoteLineItemMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateQuoteLineItemMutation>({ document: CreateQuoteLineItemDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateQuoteLineItem', 'mutation', variables);
    },
    DeleteQuoteLineItem(variables: DeleteQuoteLineItemMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteQuoteLineItemMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteQuoteLineItemMutation>({ document: DeleteQuoteLineItemDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteQuoteLineItem', 'mutation', variables);
    },
    ConvertQuoteToInvoice(variables: ConvertQuoteToInvoiceMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ConvertQuoteToInvoiceMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ConvertQuoteToInvoiceMutation>({ document: ConvertQuoteToInvoiceDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ConvertQuoteToInvoice', 'mutation', variables);
    },
    SavedViews(variables: SavedViewsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<SavedViewsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<SavedViewsQuery>({ document: SavedViewsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'SavedViews', 'query', variables);
    },
    CreateSavedView(variables: CreateSavedViewMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateSavedViewMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateSavedViewMutation>({ document: CreateSavedViewDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateSavedView', 'mutation', variables);
    },
    UpdateSavedView(variables: UpdateSavedViewMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateSavedViewMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateSavedViewMutation>({ document: UpdateSavedViewDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateSavedView', 'mutation', variables);
    },
    DeleteSavedView(variables: DeleteSavedViewMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteSavedViewMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteSavedViewMutation>({ document: DeleteSavedViewDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteSavedView', 'mutation', variables);
    },
    StartHeraldEmail(variables: StartHeraldEmailMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<StartHeraldEmailMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<StartHeraldEmailMutation>({ document: StartHeraldEmailDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'StartHeraldEmail', 'mutation', variables);
    },
    WorkspaceProfile(variables: WorkspaceProfileQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<WorkspaceProfileQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<WorkspaceProfileQuery>({ document: WorkspaceProfileDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'WorkspaceProfile', 'query', variables);
    },
    CreateWorkspaceProfile(variables: CreateWorkspaceProfileMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateWorkspaceProfileMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateWorkspaceProfileMutation>({ document: CreateWorkspaceProfileDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateWorkspaceProfile', 'mutation', variables);
    },
    UpdateWorkspaceProfile(variables: UpdateWorkspaceProfileMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateWorkspaceProfileMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateWorkspaceProfileMutation>({ document: UpdateWorkspaceProfileDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateWorkspaceProfile', 'mutation', variables);
    },
    WorkspacePlan(variables: WorkspacePlanQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<WorkspacePlanQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<WorkspacePlanQuery>({ document: WorkspacePlanDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'WorkspacePlan', 'query', variables);
    },
    WorkspaceHiddenFields(variables: WorkspaceHiddenFieldsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<WorkspaceHiddenFieldsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<WorkspaceHiddenFieldsQuery>({ document: WorkspaceHiddenFieldsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'WorkspaceHiddenFields', 'query', variables);
    },
    CreateWorkspaceHiddenFields(variables: CreateWorkspaceHiddenFieldsMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateWorkspaceHiddenFieldsMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateWorkspaceHiddenFieldsMutation>({ document: CreateWorkspaceHiddenFieldsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateWorkspaceHiddenFields', 'mutation', variables);
    },
    UpdateWorkspaceHiddenFields(variables: UpdateWorkspaceHiddenFieldsMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateWorkspaceHiddenFieldsMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateWorkspaceHiddenFieldsMutation>({ document: UpdateWorkspaceHiddenFieldsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateWorkspaceHiddenFields', 'mutation', variables);
    },
    WorkspaceModules(variables: WorkspaceModulesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<WorkspaceModulesQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<WorkspaceModulesQuery>({ document: WorkspaceModulesDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'WorkspaceModules', 'query', variables);
    },
    SetWorkspaceModule(variables: SetWorkspaceModuleMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<SetWorkspaceModuleMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<SetWorkspaceModuleMutation>({ document: SetWorkspaceModuleDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'SetWorkspaceModule', 'mutation', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;