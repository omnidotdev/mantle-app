// @ts-nocheck
import { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
import { useQuery, useSuspenseQuery, useInfiniteQuery, useSuspenseInfiniteQuery, useMutation, UseQueryOptions, UseSuspenseQueryOptions, UseInfiniteQueryOptions, InfiniteData, UseSuspenseInfiniteQueryOptions, UseMutationOptions } from '@tanstack/react-query';
import { graphqlFetch } from '@/lib/graphql/graphqlFetch';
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


export class TypedDocumentString<TResult, TVariables>
  extends String
  implements DocumentTypeDecoration<TResult, TVariables>
{
  __apiType?: NonNullable<DocumentTypeDecoration<TResult, TVariables>['__apiType']>;
  private value: string;
  public __meta__?: Record<string, any> | undefined;

  constructor(value: string, __meta__?: Record<string, any> | undefined) {
    super(value);
    this.value = value;
    this.__meta__ = __meta__;
  }

  override toString(): string & DocumentTypeDecoration<TResult, TVariables> {
    return this.value;
  }
}
export const PartnerProductPickFieldsFragmentDoc = new TypedDocumentString(`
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
    `, {"fragmentName":"PartnerProductPickFields"});
export const PartnerProgramFieldsFragmentDoc = new TypedDocumentString(`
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
    `, {"fragmentName":"PartnerProgramFields"});
export const CommissionRuleFieldsFragmentDoc = new TypedDocumentString(`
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
    `, {"fragmentName":"CommissionRuleFields"});
export const ReferralCodeFieldsFragmentDoc = new TypedDocumentString(`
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
    `, {"fragmentName":"ReferralCodeFields"});
export const PartnerFieldsFragmentDoc = new TypedDocumentString(`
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
    fragment ReferralCodeFields on ReferralCode {
  rowId
  partnerId
  code
  channel
  active
  etsyCouponOffAt
  etsyCouponPending
  createdAt
}`, {"fragmentName":"PartnerFields"});
export const PartnerNonCashItemFieldsFragmentDoc = new TypedDocumentString(`
    fragment PartnerNonCashItemFields on PartnerNonCashItem {
  rowId
  kind
  description
  retailValue
  givenOn
  note
}
    `, {"fragmentName":"PartnerNonCashItemFields"});
export const PartnerApplicationFieldsFragmentDoc = new TypedDocumentString(`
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
    `, {"fragmentName":"PartnerApplicationFields"});
export const PartnerDispatchFieldsFragmentDoc = new TypedDocumentString(`
    fragment PartnerDispatchFields on PartnerDispatch {
  status
  code
  welcomeSent
  onboardingSent
}
    `, {"fragmentName":"PartnerDispatchFields"});
export const WorkspaceProfileFieldsFragmentDoc = new TypedDocumentString(`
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
    `, {"fragmentName":"WorkspaceProfileFields"});
export const WorkspaceModuleFieldsFragmentDoc = new TypedDocumentString(`
    fragment WorkspaceModuleFields on WorkspaceModule {
  id
  label
  mode
  enabled
  available
  unavailableReason
}
    `, {"fragmentName":"WorkspaceModuleFields"});
export const AllCompaniesDocument = new TypedDocumentString(`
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
    `);

export const useAllCompaniesQuery = <
      TData = AllCompaniesQuery,
      TError = unknown
    >(
      variables: AllCompaniesQueryVariables,
      options?: Omit<UseQueryOptions<AllCompaniesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<AllCompaniesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<AllCompaniesQuery, TError, TData>(
      {
    queryKey: ['AllCompanies', variables],
    queryFn: graphqlFetch<AllCompaniesQuery, AllCompaniesQueryVariables>(AllCompaniesDocument, variables),
    ...options
  }
    )};

useAllCompaniesQuery.getKey = (variables: AllCompaniesQueryVariables) => ['AllCompanies', variables];

export const useSuspenseAllCompaniesQuery = <
      TData = AllCompaniesQuery,
      TError = unknown
    >(
      variables: AllCompaniesQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<AllCompaniesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<AllCompaniesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<AllCompaniesQuery, TError, TData>(
      {
    queryKey: ['AllCompanies', variables],
    queryFn: graphqlFetch<AllCompaniesQuery, AllCompaniesQueryVariables>(AllCompaniesDocument, variables),
    ...options
  }
    )};

useSuspenseAllCompaniesQuery.getKey = (variables: AllCompaniesQueryVariables) => ['AllCompanies', variables];

export const useInfiniteAllCompaniesQuery = <
      TData = InfiniteData<AllCompaniesQuery>,
      TError = unknown
    >(
      variables: AllCompaniesQueryVariables,
      options: Omit<UseInfiniteQueryOptions<AllCompaniesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<AllCompaniesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<AllCompaniesQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AllCompanies.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AllCompaniesQuery, AllCompaniesQueryVariables>(AllCompaniesDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteAllCompaniesQuery.getKey = (variables: AllCompaniesQueryVariables) => ['AllCompanies.infinite', variables];

export const useSuspenseInfiniteAllCompaniesQuery = <
      TData = InfiniteData<AllCompaniesQuery>,
      TError = unknown
    >(
      variables: AllCompaniesQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<AllCompaniesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<AllCompaniesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<AllCompaniesQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AllCompanies.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AllCompaniesQuery, AllCompaniesQueryVariables>(AllCompaniesDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteAllCompaniesQuery.getKey = (variables: AllCompaniesQueryVariables) => ['AllCompanies.infinite', variables];


useAllCompaniesQuery.fetcher = (variables: AllCompaniesQueryVariables, options?: RequestInit['headers']) => graphqlFetch<AllCompaniesQuery, AllCompaniesQueryVariables>(AllCompaniesDocument, variables, options);

export const CreateCompanyDocument = new TypedDocumentString(`
    mutation CreateCompany($input: CreateCompanyInput!) {
  createCompany(input: $input) {
    company {
      rowId
      name
    }
  }
}
    `);

export const useCreateCompanyMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreateCompanyMutation, TError, CreateCompanyMutationVariables, TContext>) => {
    
    return useMutation<CreateCompanyMutation, TError, CreateCompanyMutationVariables, TContext>(
      {
    mutationKey: ['CreateCompany'],
    mutationFn: (variables?: CreateCompanyMutationVariables) => graphqlFetch<CreateCompanyMutation, CreateCompanyMutationVariables>(CreateCompanyDocument, variables)(),
    ...options
  }
    )};

useCreateCompanyMutation.getKey = () => ['CreateCompany'];


useCreateCompanyMutation.fetcher = (variables: CreateCompanyMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreateCompanyMutation, CreateCompanyMutationVariables>(CreateCompanyDocument, variables, options);

export const UpdateCompanyDocument = new TypedDocumentString(`
    mutation UpdateCompany($input: UpdateCompanyInput!) {
  updateCompany(input: $input) {
    company {
      rowId
      name
    }
  }
}
    `);

export const useUpdateCompanyMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<UpdateCompanyMutation, TError, UpdateCompanyMutationVariables, TContext>) => {
    
    return useMutation<UpdateCompanyMutation, TError, UpdateCompanyMutationVariables, TContext>(
      {
    mutationKey: ['UpdateCompany'],
    mutationFn: (variables?: UpdateCompanyMutationVariables) => graphqlFetch<UpdateCompanyMutation, UpdateCompanyMutationVariables>(UpdateCompanyDocument, variables)(),
    ...options
  }
    )};

useUpdateCompanyMutation.getKey = () => ['UpdateCompany'];


useUpdateCompanyMutation.fetcher = (variables: UpdateCompanyMutationVariables, options?: RequestInit['headers']) => graphqlFetch<UpdateCompanyMutation, UpdateCompanyMutationVariables>(UpdateCompanyDocument, variables, options);

export const DeleteCompanyDocument = new TypedDocumentString(`
    mutation DeleteCompany($input: DeleteCompanyInput!) {
  deleteCompany(input: $input) {
    deletedCompanyId
  }
}
    `);

export const useDeleteCompanyMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<DeleteCompanyMutation, TError, DeleteCompanyMutationVariables, TContext>) => {
    
    return useMutation<DeleteCompanyMutation, TError, DeleteCompanyMutationVariables, TContext>(
      {
    mutationKey: ['DeleteCompany'],
    mutationFn: (variables?: DeleteCompanyMutationVariables) => graphqlFetch<DeleteCompanyMutation, DeleteCompanyMutationVariables>(DeleteCompanyDocument, variables)(),
    ...options
  }
    )};

useDeleteCompanyMutation.getKey = () => ['DeleteCompany'];


useDeleteCompanyMutation.fetcher = (variables: DeleteCompanyMutationVariables, options?: RequestInit['headers']) => graphqlFetch<DeleteCompanyMutation, DeleteCompanyMutationVariables>(DeleteCompanyDocument, variables, options);

export const CompanyMembersByCompanyDocument = new TypedDocumentString(`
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
    `);

export const useCompanyMembersByCompanyQuery = <
      TData = CompanyMembersByCompanyQuery,
      TError = unknown
    >(
      variables: CompanyMembersByCompanyQueryVariables,
      options?: Omit<UseQueryOptions<CompanyMembersByCompanyQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<CompanyMembersByCompanyQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<CompanyMembersByCompanyQuery, TError, TData>(
      {
    queryKey: ['CompanyMembersByCompany', variables],
    queryFn: graphqlFetch<CompanyMembersByCompanyQuery, CompanyMembersByCompanyQueryVariables>(CompanyMembersByCompanyDocument, variables),
    ...options
  }
    )};

useCompanyMembersByCompanyQuery.getKey = (variables: CompanyMembersByCompanyQueryVariables) => ['CompanyMembersByCompany', variables];

export const useSuspenseCompanyMembersByCompanyQuery = <
      TData = CompanyMembersByCompanyQuery,
      TError = unknown
    >(
      variables: CompanyMembersByCompanyQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<CompanyMembersByCompanyQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<CompanyMembersByCompanyQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<CompanyMembersByCompanyQuery, TError, TData>(
      {
    queryKey: ['CompanyMembersByCompany', variables],
    queryFn: graphqlFetch<CompanyMembersByCompanyQuery, CompanyMembersByCompanyQueryVariables>(CompanyMembersByCompanyDocument, variables),
    ...options
  }
    )};

useSuspenseCompanyMembersByCompanyQuery.getKey = (variables: CompanyMembersByCompanyQueryVariables) => ['CompanyMembersByCompany', variables];

export const useInfiniteCompanyMembersByCompanyQuery = <
      TData = InfiniteData<CompanyMembersByCompanyQuery>,
      TError = unknown
    >(
      variables: CompanyMembersByCompanyQueryVariables,
      options: Omit<UseInfiniteQueryOptions<CompanyMembersByCompanyQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<CompanyMembersByCompanyQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<CompanyMembersByCompanyQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['CompanyMembersByCompany.infinite', variables],
      queryFn: (metaData) => graphqlFetch<CompanyMembersByCompanyQuery, CompanyMembersByCompanyQueryVariables>(CompanyMembersByCompanyDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteCompanyMembersByCompanyQuery.getKey = (variables: CompanyMembersByCompanyQueryVariables) => ['CompanyMembersByCompany.infinite', variables];

export const useSuspenseInfiniteCompanyMembersByCompanyQuery = <
      TData = InfiniteData<CompanyMembersByCompanyQuery>,
      TError = unknown
    >(
      variables: CompanyMembersByCompanyQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<CompanyMembersByCompanyQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<CompanyMembersByCompanyQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<CompanyMembersByCompanyQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['CompanyMembersByCompany.infinite', variables],
      queryFn: (metaData) => graphqlFetch<CompanyMembersByCompanyQuery, CompanyMembersByCompanyQueryVariables>(CompanyMembersByCompanyDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteCompanyMembersByCompanyQuery.getKey = (variables: CompanyMembersByCompanyQueryVariables) => ['CompanyMembersByCompany.infinite', variables];


useCompanyMembersByCompanyQuery.fetcher = (variables: CompanyMembersByCompanyQueryVariables, options?: RequestInit['headers']) => graphqlFetch<CompanyMembersByCompanyQuery, CompanyMembersByCompanyQueryVariables>(CompanyMembersByCompanyDocument, variables, options);

export const CompanyMembersByPersonDocument = new TypedDocumentString(`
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
    `);

export const useCompanyMembersByPersonQuery = <
      TData = CompanyMembersByPersonQuery,
      TError = unknown
    >(
      variables: CompanyMembersByPersonQueryVariables,
      options?: Omit<UseQueryOptions<CompanyMembersByPersonQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<CompanyMembersByPersonQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<CompanyMembersByPersonQuery, TError, TData>(
      {
    queryKey: ['CompanyMembersByPerson', variables],
    queryFn: graphqlFetch<CompanyMembersByPersonQuery, CompanyMembersByPersonQueryVariables>(CompanyMembersByPersonDocument, variables),
    ...options
  }
    )};

useCompanyMembersByPersonQuery.getKey = (variables: CompanyMembersByPersonQueryVariables) => ['CompanyMembersByPerson', variables];

export const useSuspenseCompanyMembersByPersonQuery = <
      TData = CompanyMembersByPersonQuery,
      TError = unknown
    >(
      variables: CompanyMembersByPersonQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<CompanyMembersByPersonQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<CompanyMembersByPersonQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<CompanyMembersByPersonQuery, TError, TData>(
      {
    queryKey: ['CompanyMembersByPerson', variables],
    queryFn: graphqlFetch<CompanyMembersByPersonQuery, CompanyMembersByPersonQueryVariables>(CompanyMembersByPersonDocument, variables),
    ...options
  }
    )};

useSuspenseCompanyMembersByPersonQuery.getKey = (variables: CompanyMembersByPersonQueryVariables) => ['CompanyMembersByPerson', variables];

export const useInfiniteCompanyMembersByPersonQuery = <
      TData = InfiniteData<CompanyMembersByPersonQuery>,
      TError = unknown
    >(
      variables: CompanyMembersByPersonQueryVariables,
      options: Omit<UseInfiniteQueryOptions<CompanyMembersByPersonQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<CompanyMembersByPersonQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<CompanyMembersByPersonQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['CompanyMembersByPerson.infinite', variables],
      queryFn: (metaData) => graphqlFetch<CompanyMembersByPersonQuery, CompanyMembersByPersonQueryVariables>(CompanyMembersByPersonDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteCompanyMembersByPersonQuery.getKey = (variables: CompanyMembersByPersonQueryVariables) => ['CompanyMembersByPerson.infinite', variables];

export const useSuspenseInfiniteCompanyMembersByPersonQuery = <
      TData = InfiniteData<CompanyMembersByPersonQuery>,
      TError = unknown
    >(
      variables: CompanyMembersByPersonQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<CompanyMembersByPersonQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<CompanyMembersByPersonQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<CompanyMembersByPersonQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['CompanyMembersByPerson.infinite', variables],
      queryFn: (metaData) => graphqlFetch<CompanyMembersByPersonQuery, CompanyMembersByPersonQueryVariables>(CompanyMembersByPersonDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteCompanyMembersByPersonQuery.getKey = (variables: CompanyMembersByPersonQueryVariables) => ['CompanyMembersByPerson.infinite', variables];


useCompanyMembersByPersonQuery.fetcher = (variables: CompanyMembersByPersonQueryVariables, options?: RequestInit['headers']) => graphqlFetch<CompanyMembersByPersonQuery, CompanyMembersByPersonQueryVariables>(CompanyMembersByPersonDocument, variables, options);

export const CreateCompanyMemberDocument = new TypedDocumentString(`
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
    `);

export const useCreateCompanyMemberMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreateCompanyMemberMutation, TError, CreateCompanyMemberMutationVariables, TContext>) => {
    
    return useMutation<CreateCompanyMemberMutation, TError, CreateCompanyMemberMutationVariables, TContext>(
      {
    mutationKey: ['CreateCompanyMember'],
    mutationFn: (variables?: CreateCompanyMemberMutationVariables) => graphqlFetch<CreateCompanyMemberMutation, CreateCompanyMemberMutationVariables>(CreateCompanyMemberDocument, variables)(),
    ...options
  }
    )};

useCreateCompanyMemberMutation.getKey = () => ['CreateCompanyMember'];


useCreateCompanyMemberMutation.fetcher = (variables: CreateCompanyMemberMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreateCompanyMemberMutation, CreateCompanyMemberMutationVariables>(CreateCompanyMemberDocument, variables, options);

export const UpdateCompanyMemberDocument = new TypedDocumentString(`
    mutation UpdateCompanyMember($input: UpdateCompanyMemberInput!) {
  updateCompanyMember(input: $input) {
    companyMember {
      rowId
      title
      isPrimary
    }
  }
}
    `);

export const useUpdateCompanyMemberMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<UpdateCompanyMemberMutation, TError, UpdateCompanyMemberMutationVariables, TContext>) => {
    
    return useMutation<UpdateCompanyMemberMutation, TError, UpdateCompanyMemberMutationVariables, TContext>(
      {
    mutationKey: ['UpdateCompanyMember'],
    mutationFn: (variables?: UpdateCompanyMemberMutationVariables) => graphqlFetch<UpdateCompanyMemberMutation, UpdateCompanyMemberMutationVariables>(UpdateCompanyMemberDocument, variables)(),
    ...options
  }
    )};

useUpdateCompanyMemberMutation.getKey = () => ['UpdateCompanyMember'];


useUpdateCompanyMemberMutation.fetcher = (variables: UpdateCompanyMemberMutationVariables, options?: RequestInit['headers']) => graphqlFetch<UpdateCompanyMemberMutation, UpdateCompanyMemberMutationVariables>(UpdateCompanyMemberDocument, variables, options);

export const DeleteCompanyMemberDocument = new TypedDocumentString(`
    mutation DeleteCompanyMember($input: DeleteCompanyMemberInput!) {
  deleteCompanyMember(input: $input) {
    deletedCompanyMemberId
  }
}
    `);

export const useDeleteCompanyMemberMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<DeleteCompanyMemberMutation, TError, DeleteCompanyMemberMutationVariables, TContext>) => {
    
    return useMutation<DeleteCompanyMemberMutation, TError, DeleteCompanyMemberMutationVariables, TContext>(
      {
    mutationKey: ['DeleteCompanyMember'],
    mutationFn: (variables?: DeleteCompanyMemberMutationVariables) => graphqlFetch<DeleteCompanyMemberMutation, DeleteCompanyMemberMutationVariables>(DeleteCompanyMemberDocument, variables)(),
    ...options
  }
    )};

useDeleteCompanyMemberMutation.getKey = () => ['DeleteCompanyMember'];


useDeleteCompanyMemberMutation.fetcher = (variables: DeleteCompanyMemberMutationVariables, options?: RequestInit['headers']) => graphqlFetch<DeleteCompanyMemberMutation, DeleteCompanyMemberMutationVariables>(DeleteCompanyMemberDocument, variables, options);

export const WorkspaceCompanyMembersDocument = new TypedDocumentString(`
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
    `);

export const useWorkspaceCompanyMembersQuery = <
      TData = WorkspaceCompanyMembersQuery,
      TError = unknown
    >(
      variables: WorkspaceCompanyMembersQueryVariables,
      options?: Omit<UseQueryOptions<WorkspaceCompanyMembersQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<WorkspaceCompanyMembersQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<WorkspaceCompanyMembersQuery, TError, TData>(
      {
    queryKey: ['WorkspaceCompanyMembers', variables],
    queryFn: graphqlFetch<WorkspaceCompanyMembersQuery, WorkspaceCompanyMembersQueryVariables>(WorkspaceCompanyMembersDocument, variables),
    ...options
  }
    )};

useWorkspaceCompanyMembersQuery.getKey = (variables: WorkspaceCompanyMembersQueryVariables) => ['WorkspaceCompanyMembers', variables];

export const useSuspenseWorkspaceCompanyMembersQuery = <
      TData = WorkspaceCompanyMembersQuery,
      TError = unknown
    >(
      variables: WorkspaceCompanyMembersQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<WorkspaceCompanyMembersQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<WorkspaceCompanyMembersQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<WorkspaceCompanyMembersQuery, TError, TData>(
      {
    queryKey: ['WorkspaceCompanyMembers', variables],
    queryFn: graphqlFetch<WorkspaceCompanyMembersQuery, WorkspaceCompanyMembersQueryVariables>(WorkspaceCompanyMembersDocument, variables),
    ...options
  }
    )};

useSuspenseWorkspaceCompanyMembersQuery.getKey = (variables: WorkspaceCompanyMembersQueryVariables) => ['WorkspaceCompanyMembers', variables];

export const useInfiniteWorkspaceCompanyMembersQuery = <
      TData = InfiniteData<WorkspaceCompanyMembersQuery>,
      TError = unknown
    >(
      variables: WorkspaceCompanyMembersQueryVariables,
      options: Omit<UseInfiniteQueryOptions<WorkspaceCompanyMembersQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<WorkspaceCompanyMembersQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<WorkspaceCompanyMembersQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['WorkspaceCompanyMembers.infinite', variables],
      queryFn: (metaData) => graphqlFetch<WorkspaceCompanyMembersQuery, WorkspaceCompanyMembersQueryVariables>(WorkspaceCompanyMembersDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteWorkspaceCompanyMembersQuery.getKey = (variables: WorkspaceCompanyMembersQueryVariables) => ['WorkspaceCompanyMembers.infinite', variables];

export const useSuspenseInfiniteWorkspaceCompanyMembersQuery = <
      TData = InfiniteData<WorkspaceCompanyMembersQuery>,
      TError = unknown
    >(
      variables: WorkspaceCompanyMembersQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<WorkspaceCompanyMembersQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<WorkspaceCompanyMembersQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<WorkspaceCompanyMembersQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['WorkspaceCompanyMembers.infinite', variables],
      queryFn: (metaData) => graphqlFetch<WorkspaceCompanyMembersQuery, WorkspaceCompanyMembersQueryVariables>(WorkspaceCompanyMembersDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteWorkspaceCompanyMembersQuery.getKey = (variables: WorkspaceCompanyMembersQueryVariables) => ['WorkspaceCompanyMembers.infinite', variables];


useWorkspaceCompanyMembersQuery.fetcher = (variables: WorkspaceCompanyMembersQueryVariables, options?: RequestInit['headers']) => graphqlFetch<WorkspaceCompanyMembersQuery, WorkspaceCompanyMembersQueryVariables>(WorkspaceCompanyMembersDocument, variables, options);

export const WorkspaceCreditsDocument = new TypedDocumentString(`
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
    `);

export const useWorkspaceCreditsQuery = <
      TData = WorkspaceCreditsQuery,
      TError = unknown
    >(
      variables: WorkspaceCreditsQueryVariables,
      options?: Omit<UseQueryOptions<WorkspaceCreditsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<WorkspaceCreditsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<WorkspaceCreditsQuery, TError, TData>(
      {
    queryKey: ['WorkspaceCredits', variables],
    queryFn: graphqlFetch<WorkspaceCreditsQuery, WorkspaceCreditsQueryVariables>(WorkspaceCreditsDocument, variables),
    ...options
  }
    )};

useWorkspaceCreditsQuery.getKey = (variables: WorkspaceCreditsQueryVariables) => ['WorkspaceCredits', variables];

export const useSuspenseWorkspaceCreditsQuery = <
      TData = WorkspaceCreditsQuery,
      TError = unknown
    >(
      variables: WorkspaceCreditsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<WorkspaceCreditsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<WorkspaceCreditsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<WorkspaceCreditsQuery, TError, TData>(
      {
    queryKey: ['WorkspaceCredits', variables],
    queryFn: graphqlFetch<WorkspaceCreditsQuery, WorkspaceCreditsQueryVariables>(WorkspaceCreditsDocument, variables),
    ...options
  }
    )};

useSuspenseWorkspaceCreditsQuery.getKey = (variables: WorkspaceCreditsQueryVariables) => ['WorkspaceCredits', variables];

export const useInfiniteWorkspaceCreditsQuery = <
      TData = InfiniteData<WorkspaceCreditsQuery>,
      TError = unknown
    >(
      variables: WorkspaceCreditsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<WorkspaceCreditsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<WorkspaceCreditsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<WorkspaceCreditsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['WorkspaceCredits.infinite', variables],
      queryFn: (metaData) => graphqlFetch<WorkspaceCreditsQuery, WorkspaceCreditsQueryVariables>(WorkspaceCreditsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteWorkspaceCreditsQuery.getKey = (variables: WorkspaceCreditsQueryVariables) => ['WorkspaceCredits.infinite', variables];

export const useSuspenseInfiniteWorkspaceCreditsQuery = <
      TData = InfiniteData<WorkspaceCreditsQuery>,
      TError = unknown
    >(
      variables: WorkspaceCreditsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<WorkspaceCreditsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<WorkspaceCreditsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<WorkspaceCreditsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['WorkspaceCredits.infinite', variables],
      queryFn: (metaData) => graphqlFetch<WorkspaceCreditsQuery, WorkspaceCreditsQueryVariables>(WorkspaceCreditsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteWorkspaceCreditsQuery.getKey = (variables: WorkspaceCreditsQueryVariables) => ['WorkspaceCredits.infinite', variables];


useWorkspaceCreditsQuery.fetcher = (variables: WorkspaceCreditsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<WorkspaceCreditsQuery, WorkspaceCreditsQueryVariables>(WorkspaceCreditsDocument, variables, options);

export const ApplyInvoiceCreditDocument = new TypedDocumentString(`
    mutation ApplyInvoiceCredit($input: ApplyInvoiceCreditInput!) {
  applyInvoiceCredit(input: $input) {
    creditTransactionId
    amountApplied
    remainingCredit
    invoiceOutstanding
  }
}
    `);

export const useApplyInvoiceCreditMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<ApplyInvoiceCreditMutation, TError, ApplyInvoiceCreditMutationVariables, TContext>) => {
    
    return useMutation<ApplyInvoiceCreditMutation, TError, ApplyInvoiceCreditMutationVariables, TContext>(
      {
    mutationKey: ['ApplyInvoiceCredit'],
    mutationFn: (variables?: ApplyInvoiceCreditMutationVariables) => graphqlFetch<ApplyInvoiceCreditMutation, ApplyInvoiceCreditMutationVariables>(ApplyInvoiceCreditDocument, variables)(),
    ...options
  }
    )};

useApplyInvoiceCreditMutation.getKey = () => ['ApplyInvoiceCredit'];


useApplyInvoiceCreditMutation.fetcher = (variables: ApplyInvoiceCreditMutationVariables, options?: RequestInit['headers']) => graphqlFetch<ApplyInvoiceCreditMutation, ApplyInvoiceCreditMutationVariables>(ApplyInvoiceCreditDocument, variables, options);

export const CustomFieldsDocument = new TypedDocumentString(`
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
    `);

export const useCustomFieldsQuery = <
      TData = CustomFieldsQuery,
      TError = unknown
    >(
      variables: CustomFieldsQueryVariables,
      options?: Omit<UseQueryOptions<CustomFieldsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<CustomFieldsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<CustomFieldsQuery, TError, TData>(
      {
    queryKey: ['CustomFields', variables],
    queryFn: graphqlFetch<CustomFieldsQuery, CustomFieldsQueryVariables>(CustomFieldsDocument, variables),
    ...options
  }
    )};

useCustomFieldsQuery.getKey = (variables: CustomFieldsQueryVariables) => ['CustomFields', variables];

export const useSuspenseCustomFieldsQuery = <
      TData = CustomFieldsQuery,
      TError = unknown
    >(
      variables: CustomFieldsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<CustomFieldsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<CustomFieldsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<CustomFieldsQuery, TError, TData>(
      {
    queryKey: ['CustomFields', variables],
    queryFn: graphqlFetch<CustomFieldsQuery, CustomFieldsQueryVariables>(CustomFieldsDocument, variables),
    ...options
  }
    )};

useSuspenseCustomFieldsQuery.getKey = (variables: CustomFieldsQueryVariables) => ['CustomFields', variables];

export const useInfiniteCustomFieldsQuery = <
      TData = InfiniteData<CustomFieldsQuery>,
      TError = unknown
    >(
      variables: CustomFieldsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<CustomFieldsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<CustomFieldsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<CustomFieldsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['CustomFields.infinite', variables],
      queryFn: (metaData) => graphqlFetch<CustomFieldsQuery, CustomFieldsQueryVariables>(CustomFieldsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteCustomFieldsQuery.getKey = (variables: CustomFieldsQueryVariables) => ['CustomFields.infinite', variables];

export const useSuspenseInfiniteCustomFieldsQuery = <
      TData = InfiniteData<CustomFieldsQuery>,
      TError = unknown
    >(
      variables: CustomFieldsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<CustomFieldsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<CustomFieldsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<CustomFieldsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['CustomFields.infinite', variables],
      queryFn: (metaData) => graphqlFetch<CustomFieldsQuery, CustomFieldsQueryVariables>(CustomFieldsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteCustomFieldsQuery.getKey = (variables: CustomFieldsQueryVariables) => ['CustomFields.infinite', variables];


useCustomFieldsQuery.fetcher = (variables: CustomFieldsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<CustomFieldsQuery, CustomFieldsQueryVariables>(CustomFieldsDocument, variables, options);

export const CreateCustomFieldDocument = new TypedDocumentString(`
    mutation CreateCustomField($input: CreateCustomFieldInput!) {
  createCustomField(input: $input) {
    customField {
      rowId
    }
  }
}
    `);

export const useCreateCustomFieldMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreateCustomFieldMutation, TError, CreateCustomFieldMutationVariables, TContext>) => {
    
    return useMutation<CreateCustomFieldMutation, TError, CreateCustomFieldMutationVariables, TContext>(
      {
    mutationKey: ['CreateCustomField'],
    mutationFn: (variables?: CreateCustomFieldMutationVariables) => graphqlFetch<CreateCustomFieldMutation, CreateCustomFieldMutationVariables>(CreateCustomFieldDocument, variables)(),
    ...options
  }
    )};

useCreateCustomFieldMutation.getKey = () => ['CreateCustomField'];


useCreateCustomFieldMutation.fetcher = (variables: CreateCustomFieldMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreateCustomFieldMutation, CreateCustomFieldMutationVariables>(CreateCustomFieldDocument, variables, options);

export const UpdateCustomFieldDocument = new TypedDocumentString(`
    mutation UpdateCustomField($input: UpdateCustomFieldInput!) {
  updateCustomField(input: $input) {
    customField {
      rowId
    }
  }
}
    `);

export const useUpdateCustomFieldMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<UpdateCustomFieldMutation, TError, UpdateCustomFieldMutationVariables, TContext>) => {
    
    return useMutation<UpdateCustomFieldMutation, TError, UpdateCustomFieldMutationVariables, TContext>(
      {
    mutationKey: ['UpdateCustomField'],
    mutationFn: (variables?: UpdateCustomFieldMutationVariables) => graphqlFetch<UpdateCustomFieldMutation, UpdateCustomFieldMutationVariables>(UpdateCustomFieldDocument, variables)(),
    ...options
  }
    )};

useUpdateCustomFieldMutation.getKey = () => ['UpdateCustomField'];


useUpdateCustomFieldMutation.fetcher = (variables: UpdateCustomFieldMutationVariables, options?: RequestInit['headers']) => graphqlFetch<UpdateCustomFieldMutation, UpdateCustomFieldMutationVariables>(UpdateCustomFieldDocument, variables, options);

export const DeleteCustomFieldDocument = new TypedDocumentString(`
    mutation DeleteCustomField($input: DeleteCustomFieldInput!) {
  deleteCustomField(input: $input) {
    deletedCustomFieldId
  }
}
    `);

export const useDeleteCustomFieldMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<DeleteCustomFieldMutation, TError, DeleteCustomFieldMutationVariables, TContext>) => {
    
    return useMutation<DeleteCustomFieldMutation, TError, DeleteCustomFieldMutationVariables, TContext>(
      {
    mutationKey: ['DeleteCustomField'],
    mutationFn: (variables?: DeleteCustomFieldMutationVariables) => graphqlFetch<DeleteCustomFieldMutation, DeleteCustomFieldMutationVariables>(DeleteCustomFieldDocument, variables)(),
    ...options
  }
    )};

useDeleteCustomFieldMutation.getKey = () => ['DeleteCustomField'];


useDeleteCustomFieldMutation.fetcher = (variables: DeleteCustomFieldMutationVariables, options?: RequestInit['headers']) => graphqlFetch<DeleteCustomFieldMutation, DeleteCustomFieldMutationVariables>(DeleteCustomFieldDocument, variables, options);

export const DocumentNumberingConfigsDocument = new TypedDocumentString(`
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
    `);

export const useDocumentNumberingConfigsQuery = <
      TData = DocumentNumberingConfigsQuery,
      TError = unknown
    >(
      variables: DocumentNumberingConfigsQueryVariables,
      options?: Omit<UseQueryOptions<DocumentNumberingConfigsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<DocumentNumberingConfigsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<DocumentNumberingConfigsQuery, TError, TData>(
      {
    queryKey: ['DocumentNumberingConfigs', variables],
    queryFn: graphqlFetch<DocumentNumberingConfigsQuery, DocumentNumberingConfigsQueryVariables>(DocumentNumberingConfigsDocument, variables),
    ...options
  }
    )};

useDocumentNumberingConfigsQuery.getKey = (variables: DocumentNumberingConfigsQueryVariables) => ['DocumentNumberingConfigs', variables];

export const useSuspenseDocumentNumberingConfigsQuery = <
      TData = DocumentNumberingConfigsQuery,
      TError = unknown
    >(
      variables: DocumentNumberingConfigsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<DocumentNumberingConfigsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<DocumentNumberingConfigsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<DocumentNumberingConfigsQuery, TError, TData>(
      {
    queryKey: ['DocumentNumberingConfigs', variables],
    queryFn: graphqlFetch<DocumentNumberingConfigsQuery, DocumentNumberingConfigsQueryVariables>(DocumentNumberingConfigsDocument, variables),
    ...options
  }
    )};

useSuspenseDocumentNumberingConfigsQuery.getKey = (variables: DocumentNumberingConfigsQueryVariables) => ['DocumentNumberingConfigs', variables];

export const useInfiniteDocumentNumberingConfigsQuery = <
      TData = InfiniteData<DocumentNumberingConfigsQuery>,
      TError = unknown
    >(
      variables: DocumentNumberingConfigsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<DocumentNumberingConfigsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<DocumentNumberingConfigsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<DocumentNumberingConfigsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['DocumentNumberingConfigs.infinite', variables],
      queryFn: (metaData) => graphqlFetch<DocumentNumberingConfigsQuery, DocumentNumberingConfigsQueryVariables>(DocumentNumberingConfigsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteDocumentNumberingConfigsQuery.getKey = (variables: DocumentNumberingConfigsQueryVariables) => ['DocumentNumberingConfigs.infinite', variables];

export const useSuspenseInfiniteDocumentNumberingConfigsQuery = <
      TData = InfiniteData<DocumentNumberingConfigsQuery>,
      TError = unknown
    >(
      variables: DocumentNumberingConfigsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<DocumentNumberingConfigsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<DocumentNumberingConfigsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<DocumentNumberingConfigsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['DocumentNumberingConfigs.infinite', variables],
      queryFn: (metaData) => graphqlFetch<DocumentNumberingConfigsQuery, DocumentNumberingConfigsQueryVariables>(DocumentNumberingConfigsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteDocumentNumberingConfigsQuery.getKey = (variables: DocumentNumberingConfigsQueryVariables) => ['DocumentNumberingConfigs.infinite', variables];


useDocumentNumberingConfigsQuery.fetcher = (variables: DocumentNumberingConfigsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<DocumentNumberingConfigsQuery, DocumentNumberingConfigsQueryVariables>(DocumentNumberingConfigsDocument, variables, options);

export const CreateDocumentNumberingConfigDocument = new TypedDocumentString(`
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
    `);

export const useCreateDocumentNumberingConfigMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreateDocumentNumberingConfigMutation, TError, CreateDocumentNumberingConfigMutationVariables, TContext>) => {
    
    return useMutation<CreateDocumentNumberingConfigMutation, TError, CreateDocumentNumberingConfigMutationVariables, TContext>(
      {
    mutationKey: ['CreateDocumentNumberingConfig'],
    mutationFn: (variables?: CreateDocumentNumberingConfigMutationVariables) => graphqlFetch<CreateDocumentNumberingConfigMutation, CreateDocumentNumberingConfigMutationVariables>(CreateDocumentNumberingConfigDocument, variables)(),
    ...options
  }
    )};

useCreateDocumentNumberingConfigMutation.getKey = () => ['CreateDocumentNumberingConfig'];


useCreateDocumentNumberingConfigMutation.fetcher = (variables: CreateDocumentNumberingConfigMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreateDocumentNumberingConfigMutation, CreateDocumentNumberingConfigMutationVariables>(CreateDocumentNumberingConfigDocument, variables, options);

export const UpdateDocumentNumberingConfigDocument = new TypedDocumentString(`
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
    `);

export const useUpdateDocumentNumberingConfigMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<UpdateDocumentNumberingConfigMutation, TError, UpdateDocumentNumberingConfigMutationVariables, TContext>) => {
    
    return useMutation<UpdateDocumentNumberingConfigMutation, TError, UpdateDocumentNumberingConfigMutationVariables, TContext>(
      {
    mutationKey: ['UpdateDocumentNumberingConfig'],
    mutationFn: (variables?: UpdateDocumentNumberingConfigMutationVariables) => graphqlFetch<UpdateDocumentNumberingConfigMutation, UpdateDocumentNumberingConfigMutationVariables>(UpdateDocumentNumberingConfigDocument, variables)(),
    ...options
  }
    )};

useUpdateDocumentNumberingConfigMutation.getKey = () => ['UpdateDocumentNumberingConfig'];


useUpdateDocumentNumberingConfigMutation.fetcher = (variables: UpdateDocumentNumberingConfigMutationVariables, options?: RequestInit['headers']) => graphqlFetch<UpdateDocumentNumberingConfigMutation, UpdateDocumentNumberingConfigMutationVariables>(UpdateDocumentNumberingConfigDocument, variables, options);

export const DeleteDocumentNumberingConfigDocument = new TypedDocumentString(`
    mutation DeleteDocumentNumberingConfig($input: DeleteDocumentNumberingConfigInput!) {
  deleteDocumentNumberingConfig(input: $input) {
    deletedDocumentNumberingConfigId
  }
}
    `);

export const useDeleteDocumentNumberingConfigMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<DeleteDocumentNumberingConfigMutation, TError, DeleteDocumentNumberingConfigMutationVariables, TContext>) => {
    
    return useMutation<DeleteDocumentNumberingConfigMutation, TError, DeleteDocumentNumberingConfigMutationVariables, TContext>(
      {
    mutationKey: ['DeleteDocumentNumberingConfig'],
    mutationFn: (variables?: DeleteDocumentNumberingConfigMutationVariables) => graphqlFetch<DeleteDocumentNumberingConfigMutation, DeleteDocumentNumberingConfigMutationVariables>(DeleteDocumentNumberingConfigDocument, variables)(),
    ...options
  }
    )};

useDeleteDocumentNumberingConfigMutation.getKey = () => ['DeleteDocumentNumberingConfig'];


useDeleteDocumentNumberingConfigMutation.fetcher = (variables: DeleteDocumentNumberingConfigMutationVariables, options?: RequestInit['headers']) => graphqlFetch<DeleteDocumentNumberingConfigMutation, DeleteDocumentNumberingConfigMutationVariables>(DeleteDocumentNumberingConfigDocument, variables, options);

export const GenerateDocumentNumberDocument = new TypedDocumentString(`
    mutation GenerateDocumentNumber($input: GenerateDocumentNumberInput!) {
  generateDocumentNumber(input: $input) {
    documentNumber
  }
}
    `);

export const useGenerateDocumentNumberMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<GenerateDocumentNumberMutation, TError, GenerateDocumentNumberMutationVariables, TContext>) => {
    
    return useMutation<GenerateDocumentNumberMutation, TError, GenerateDocumentNumberMutationVariables, TContext>(
      {
    mutationKey: ['GenerateDocumentNumber'],
    mutationFn: (variables?: GenerateDocumentNumberMutationVariables) => graphqlFetch<GenerateDocumentNumberMutation, GenerateDocumentNumberMutationVariables>(GenerateDocumentNumberDocument, variables)(),
    ...options
  }
    )};

useGenerateDocumentNumberMutation.getKey = () => ['GenerateDocumentNumber'];


useGenerateDocumentNumberMutation.fetcher = (variables: GenerateDocumentNumberMutationVariables, options?: RequestInit['headers']) => graphqlFetch<GenerateDocumentNumberMutation, GenerateDocumentNumberMutationVariables>(GenerateDocumentNumberDocument, variables, options);

export const EmailCampaignsDocument = new TypedDocumentString(`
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
    `);

export const useEmailCampaignsQuery = <
      TData = EmailCampaignsQuery,
      TError = unknown
    >(
      variables: EmailCampaignsQueryVariables,
      options?: Omit<UseQueryOptions<EmailCampaignsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<EmailCampaignsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<EmailCampaignsQuery, TError, TData>(
      {
    queryKey: ['EmailCampaigns', variables],
    queryFn: graphqlFetch<EmailCampaignsQuery, EmailCampaignsQueryVariables>(EmailCampaignsDocument, variables),
    ...options
  }
    )};

useEmailCampaignsQuery.getKey = (variables: EmailCampaignsQueryVariables) => ['EmailCampaigns', variables];

export const useSuspenseEmailCampaignsQuery = <
      TData = EmailCampaignsQuery,
      TError = unknown
    >(
      variables: EmailCampaignsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<EmailCampaignsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<EmailCampaignsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<EmailCampaignsQuery, TError, TData>(
      {
    queryKey: ['EmailCampaigns', variables],
    queryFn: graphqlFetch<EmailCampaignsQuery, EmailCampaignsQueryVariables>(EmailCampaignsDocument, variables),
    ...options
  }
    )};

useSuspenseEmailCampaignsQuery.getKey = (variables: EmailCampaignsQueryVariables) => ['EmailCampaigns', variables];

export const useInfiniteEmailCampaignsQuery = <
      TData = InfiniteData<EmailCampaignsQuery>,
      TError = unknown
    >(
      variables: EmailCampaignsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<EmailCampaignsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<EmailCampaignsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<EmailCampaignsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['EmailCampaigns.infinite', variables],
      queryFn: (metaData) => graphqlFetch<EmailCampaignsQuery, EmailCampaignsQueryVariables>(EmailCampaignsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteEmailCampaignsQuery.getKey = (variables: EmailCampaignsQueryVariables) => ['EmailCampaigns.infinite', variables];

export const useSuspenseInfiniteEmailCampaignsQuery = <
      TData = InfiniteData<EmailCampaignsQuery>,
      TError = unknown
    >(
      variables: EmailCampaignsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<EmailCampaignsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<EmailCampaignsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<EmailCampaignsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['EmailCampaigns.infinite', variables],
      queryFn: (metaData) => graphqlFetch<EmailCampaignsQuery, EmailCampaignsQueryVariables>(EmailCampaignsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteEmailCampaignsQuery.getKey = (variables: EmailCampaignsQueryVariables) => ['EmailCampaigns.infinite', variables];


useEmailCampaignsQuery.fetcher = (variables: EmailCampaignsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<EmailCampaignsQuery, EmailCampaignsQueryVariables>(EmailCampaignsDocument, variables, options);

export const EmailCampaignDocument = new TypedDocumentString(`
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
    `);

export const useEmailCampaignQuery = <
      TData = EmailCampaignQuery,
      TError = unknown
    >(
      variables: EmailCampaignQueryVariables,
      options?: Omit<UseQueryOptions<EmailCampaignQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<EmailCampaignQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<EmailCampaignQuery, TError, TData>(
      {
    queryKey: ['EmailCampaign', variables],
    queryFn: graphqlFetch<EmailCampaignQuery, EmailCampaignQueryVariables>(EmailCampaignDocument, variables),
    ...options
  }
    )};

useEmailCampaignQuery.getKey = (variables: EmailCampaignQueryVariables) => ['EmailCampaign', variables];

export const useSuspenseEmailCampaignQuery = <
      TData = EmailCampaignQuery,
      TError = unknown
    >(
      variables: EmailCampaignQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<EmailCampaignQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<EmailCampaignQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<EmailCampaignQuery, TError, TData>(
      {
    queryKey: ['EmailCampaign', variables],
    queryFn: graphqlFetch<EmailCampaignQuery, EmailCampaignQueryVariables>(EmailCampaignDocument, variables),
    ...options
  }
    )};

useSuspenseEmailCampaignQuery.getKey = (variables: EmailCampaignQueryVariables) => ['EmailCampaign', variables];

export const useInfiniteEmailCampaignQuery = <
      TData = InfiniteData<EmailCampaignQuery>,
      TError = unknown
    >(
      variables: EmailCampaignQueryVariables,
      options: Omit<UseInfiniteQueryOptions<EmailCampaignQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<EmailCampaignQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<EmailCampaignQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['EmailCampaign.infinite', variables],
      queryFn: (metaData) => graphqlFetch<EmailCampaignQuery, EmailCampaignQueryVariables>(EmailCampaignDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteEmailCampaignQuery.getKey = (variables: EmailCampaignQueryVariables) => ['EmailCampaign.infinite', variables];

export const useSuspenseInfiniteEmailCampaignQuery = <
      TData = InfiniteData<EmailCampaignQuery>,
      TError = unknown
    >(
      variables: EmailCampaignQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<EmailCampaignQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<EmailCampaignQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<EmailCampaignQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['EmailCampaign.infinite', variables],
      queryFn: (metaData) => graphqlFetch<EmailCampaignQuery, EmailCampaignQueryVariables>(EmailCampaignDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteEmailCampaignQuery.getKey = (variables: EmailCampaignQueryVariables) => ['EmailCampaign.infinite', variables];


useEmailCampaignQuery.fetcher = (variables: EmailCampaignQueryVariables, options?: RequestInit['headers']) => graphqlFetch<EmailCampaignQuery, EmailCampaignQueryVariables>(EmailCampaignDocument, variables, options);

export const EmailRecipientsByPersonDocument = new TypedDocumentString(`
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
    `);

export const useEmailRecipientsByPersonQuery = <
      TData = EmailRecipientsByPersonQuery,
      TError = unknown
    >(
      variables: EmailRecipientsByPersonQueryVariables,
      options?: Omit<UseQueryOptions<EmailRecipientsByPersonQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<EmailRecipientsByPersonQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<EmailRecipientsByPersonQuery, TError, TData>(
      {
    queryKey: ['EmailRecipientsByPerson', variables],
    queryFn: graphqlFetch<EmailRecipientsByPersonQuery, EmailRecipientsByPersonQueryVariables>(EmailRecipientsByPersonDocument, variables),
    ...options
  }
    )};

useEmailRecipientsByPersonQuery.getKey = (variables: EmailRecipientsByPersonQueryVariables) => ['EmailRecipientsByPerson', variables];

export const useSuspenseEmailRecipientsByPersonQuery = <
      TData = EmailRecipientsByPersonQuery,
      TError = unknown
    >(
      variables: EmailRecipientsByPersonQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<EmailRecipientsByPersonQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<EmailRecipientsByPersonQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<EmailRecipientsByPersonQuery, TError, TData>(
      {
    queryKey: ['EmailRecipientsByPerson', variables],
    queryFn: graphqlFetch<EmailRecipientsByPersonQuery, EmailRecipientsByPersonQueryVariables>(EmailRecipientsByPersonDocument, variables),
    ...options
  }
    )};

useSuspenseEmailRecipientsByPersonQuery.getKey = (variables: EmailRecipientsByPersonQueryVariables) => ['EmailRecipientsByPerson', variables];

export const useInfiniteEmailRecipientsByPersonQuery = <
      TData = InfiniteData<EmailRecipientsByPersonQuery>,
      TError = unknown
    >(
      variables: EmailRecipientsByPersonQueryVariables,
      options: Omit<UseInfiniteQueryOptions<EmailRecipientsByPersonQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<EmailRecipientsByPersonQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<EmailRecipientsByPersonQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['EmailRecipientsByPerson.infinite', variables],
      queryFn: (metaData) => graphqlFetch<EmailRecipientsByPersonQuery, EmailRecipientsByPersonQueryVariables>(EmailRecipientsByPersonDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteEmailRecipientsByPersonQuery.getKey = (variables: EmailRecipientsByPersonQueryVariables) => ['EmailRecipientsByPerson.infinite', variables];

export const useSuspenseInfiniteEmailRecipientsByPersonQuery = <
      TData = InfiniteData<EmailRecipientsByPersonQuery>,
      TError = unknown
    >(
      variables: EmailRecipientsByPersonQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<EmailRecipientsByPersonQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<EmailRecipientsByPersonQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<EmailRecipientsByPersonQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['EmailRecipientsByPerson.infinite', variables],
      queryFn: (metaData) => graphqlFetch<EmailRecipientsByPersonQuery, EmailRecipientsByPersonQueryVariables>(EmailRecipientsByPersonDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteEmailRecipientsByPersonQuery.getKey = (variables: EmailRecipientsByPersonQueryVariables) => ['EmailRecipientsByPerson.infinite', variables];


useEmailRecipientsByPersonQuery.fetcher = (variables: EmailRecipientsByPersonQueryVariables, options?: RequestInit['headers']) => graphqlFetch<EmailRecipientsByPersonQuery, EmailRecipientsByPersonQueryVariables>(EmailRecipientsByPersonDocument, variables, options);

export const EmailSendingDocument = new TypedDocumentString(`
    query EmailSending($organizationId: String!) {
  emailSending(organizationId: $organizationId) {
    connected
    domains
    contactsLinked
  }
}
    `);

export const useEmailSendingQuery = <
      TData = EmailSendingQuery,
      TError = unknown
    >(
      variables: EmailSendingQueryVariables,
      options?: Omit<UseQueryOptions<EmailSendingQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<EmailSendingQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<EmailSendingQuery, TError, TData>(
      {
    queryKey: ['EmailSending', variables],
    queryFn: graphqlFetch<EmailSendingQuery, EmailSendingQueryVariables>(EmailSendingDocument, variables),
    ...options
  }
    )};

useEmailSendingQuery.getKey = (variables: EmailSendingQueryVariables) => ['EmailSending', variables];

export const useSuspenseEmailSendingQuery = <
      TData = EmailSendingQuery,
      TError = unknown
    >(
      variables: EmailSendingQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<EmailSendingQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<EmailSendingQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<EmailSendingQuery, TError, TData>(
      {
    queryKey: ['EmailSending', variables],
    queryFn: graphqlFetch<EmailSendingQuery, EmailSendingQueryVariables>(EmailSendingDocument, variables),
    ...options
  }
    )};

useSuspenseEmailSendingQuery.getKey = (variables: EmailSendingQueryVariables) => ['EmailSending', variables];

export const useInfiniteEmailSendingQuery = <
      TData = InfiniteData<EmailSendingQuery>,
      TError = unknown
    >(
      variables: EmailSendingQueryVariables,
      options: Omit<UseInfiniteQueryOptions<EmailSendingQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<EmailSendingQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<EmailSendingQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['EmailSending.infinite', variables],
      queryFn: (metaData) => graphqlFetch<EmailSendingQuery, EmailSendingQueryVariables>(EmailSendingDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteEmailSendingQuery.getKey = (variables: EmailSendingQueryVariables) => ['EmailSending.infinite', variables];

export const useSuspenseInfiniteEmailSendingQuery = <
      TData = InfiniteData<EmailSendingQuery>,
      TError = unknown
    >(
      variables: EmailSendingQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<EmailSendingQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<EmailSendingQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<EmailSendingQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['EmailSending.infinite', variables],
      queryFn: (metaData) => graphqlFetch<EmailSendingQuery, EmailSendingQueryVariables>(EmailSendingDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteEmailSendingQuery.getKey = (variables: EmailSendingQueryVariables) => ['EmailSending.infinite', variables];


useEmailSendingQuery.fetcher = (variables: EmailSendingQueryVariables, options?: RequestInit['headers']) => graphqlFetch<EmailSendingQuery, EmailSendingQueryVariables>(EmailSendingDocument, variables, options);

export const DeleteEmailCampaignDocument = new TypedDocumentString(`
    mutation DeleteEmailCampaign($input: DeleteEmailCampaignInput!) {
  deleteEmailCampaign(input: $input) {
    deletedEmailCampaignId
  }
}
    `);

export const useDeleteEmailCampaignMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<DeleteEmailCampaignMutation, TError, DeleteEmailCampaignMutationVariables, TContext>) => {
    
    return useMutation<DeleteEmailCampaignMutation, TError, DeleteEmailCampaignMutationVariables, TContext>(
      {
    mutationKey: ['DeleteEmailCampaign'],
    mutationFn: (variables?: DeleteEmailCampaignMutationVariables) => graphqlFetch<DeleteEmailCampaignMutation, DeleteEmailCampaignMutationVariables>(DeleteEmailCampaignDocument, variables)(),
    ...options
  }
    )};

useDeleteEmailCampaignMutation.getKey = () => ['DeleteEmailCampaign'];


useDeleteEmailCampaignMutation.fetcher = (variables: DeleteEmailCampaignMutationVariables, options?: RequestInit['headers']) => graphqlFetch<DeleteEmailCampaignMutation, DeleteEmailCampaignMutationVariables>(DeleteEmailCampaignDocument, variables, options);

export const UpdateEmailRecipientDocument = new TypedDocumentString(`
    mutation UpdateEmailRecipient($input: UpdateEmailRecipientInput!) {
  updateEmailRecipient(input: $input) {
    emailRecipient {
      rowId
      repliedAt
    }
  }
}
    `);

export const useUpdateEmailRecipientMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<UpdateEmailRecipientMutation, TError, UpdateEmailRecipientMutationVariables, TContext>) => {
    
    return useMutation<UpdateEmailRecipientMutation, TError, UpdateEmailRecipientMutationVariables, TContext>(
      {
    mutationKey: ['UpdateEmailRecipient'],
    mutationFn: (variables?: UpdateEmailRecipientMutationVariables) => graphqlFetch<UpdateEmailRecipientMutation, UpdateEmailRecipientMutationVariables>(UpdateEmailRecipientDocument, variables)(),
    ...options
  }
    )};

useUpdateEmailRecipientMutation.getKey = () => ['UpdateEmailRecipient'];


useUpdateEmailRecipientMutation.fetcher = (variables: UpdateEmailRecipientMutationVariables, options?: RequestInit['headers']) => graphqlFetch<UpdateEmailRecipientMutation, UpdateEmailRecipientMutationVariables>(UpdateEmailRecipientDocument, variables, options);

export const ConnectHeraldDocument = new TypedDocumentString(`
    mutation ConnectHerald($input: ConnectHeraldInput!) {
  connectHerald(input: $input) {
    connected
    domains
    contactsLinked
  }
}
    `);

export const useConnectHeraldMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<ConnectHeraldMutation, TError, ConnectHeraldMutationVariables, TContext>) => {
    
    return useMutation<ConnectHeraldMutation, TError, ConnectHeraldMutationVariables, TContext>(
      {
    mutationKey: ['ConnectHerald'],
    mutationFn: (variables?: ConnectHeraldMutationVariables) => graphqlFetch<ConnectHeraldMutation, ConnectHeraldMutationVariables>(ConnectHeraldDocument, variables)(),
    ...options
  }
    )};

useConnectHeraldMutation.getKey = () => ['ConnectHerald'];


useConnectHeraldMutation.fetcher = (variables: ConnectHeraldMutationVariables, options?: RequestInit['headers']) => graphqlFetch<ConnectHeraldMutation, ConnectHeraldMutationVariables>(ConnectHeraldDocument, variables, options);

export const LinkHeraldContactsDocument = new TypedDocumentString(`
    mutation LinkHeraldContacts($organizationId: String!) {
  linkHeraldContacts(organizationId: $organizationId) {
    connected
    domains
    contactsLinked
  }
}
    `);

export const useLinkHeraldContactsMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<LinkHeraldContactsMutation, TError, LinkHeraldContactsMutationVariables, TContext>) => {
    
    return useMutation<LinkHeraldContactsMutation, TError, LinkHeraldContactsMutationVariables, TContext>(
      {
    mutationKey: ['LinkHeraldContacts'],
    mutationFn: (variables?: LinkHeraldContactsMutationVariables) => graphqlFetch<LinkHeraldContactsMutation, LinkHeraldContactsMutationVariables>(LinkHeraldContactsDocument, variables)(),
    ...options
  }
    )};

useLinkHeraldContactsMutation.getKey = () => ['LinkHeraldContacts'];


useLinkHeraldContactsMutation.fetcher = (variables: LinkHeraldContactsMutationVariables, options?: RequestInit['headers']) => graphqlFetch<LinkHeraldContactsMutation, LinkHeraldContactsMutationVariables>(LinkHeraldContactsDocument, variables, options);

export const WorkspaceEmailEngagementDocument = new TypedDocumentString(`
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
    `);

export const useWorkspaceEmailEngagementQuery = <
      TData = WorkspaceEmailEngagementQuery,
      TError = unknown
    >(
      variables: WorkspaceEmailEngagementQueryVariables,
      options?: Omit<UseQueryOptions<WorkspaceEmailEngagementQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<WorkspaceEmailEngagementQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<WorkspaceEmailEngagementQuery, TError, TData>(
      {
    queryKey: ['WorkspaceEmailEngagement', variables],
    queryFn: graphqlFetch<WorkspaceEmailEngagementQuery, WorkspaceEmailEngagementQueryVariables>(WorkspaceEmailEngagementDocument, variables),
    ...options
  }
    )};

useWorkspaceEmailEngagementQuery.getKey = (variables: WorkspaceEmailEngagementQueryVariables) => ['WorkspaceEmailEngagement', variables];

export const useSuspenseWorkspaceEmailEngagementQuery = <
      TData = WorkspaceEmailEngagementQuery,
      TError = unknown
    >(
      variables: WorkspaceEmailEngagementQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<WorkspaceEmailEngagementQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<WorkspaceEmailEngagementQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<WorkspaceEmailEngagementQuery, TError, TData>(
      {
    queryKey: ['WorkspaceEmailEngagement', variables],
    queryFn: graphqlFetch<WorkspaceEmailEngagementQuery, WorkspaceEmailEngagementQueryVariables>(WorkspaceEmailEngagementDocument, variables),
    ...options
  }
    )};

useSuspenseWorkspaceEmailEngagementQuery.getKey = (variables: WorkspaceEmailEngagementQueryVariables) => ['WorkspaceEmailEngagement', variables];

export const useInfiniteWorkspaceEmailEngagementQuery = <
      TData = InfiniteData<WorkspaceEmailEngagementQuery>,
      TError = unknown
    >(
      variables: WorkspaceEmailEngagementQueryVariables,
      options: Omit<UseInfiniteQueryOptions<WorkspaceEmailEngagementQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<WorkspaceEmailEngagementQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<WorkspaceEmailEngagementQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['WorkspaceEmailEngagement.infinite', variables],
      queryFn: (metaData) => graphqlFetch<WorkspaceEmailEngagementQuery, WorkspaceEmailEngagementQueryVariables>(WorkspaceEmailEngagementDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteWorkspaceEmailEngagementQuery.getKey = (variables: WorkspaceEmailEngagementQueryVariables) => ['WorkspaceEmailEngagement.infinite', variables];

export const useSuspenseInfiniteWorkspaceEmailEngagementQuery = <
      TData = InfiniteData<WorkspaceEmailEngagementQuery>,
      TError = unknown
    >(
      variables: WorkspaceEmailEngagementQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<WorkspaceEmailEngagementQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<WorkspaceEmailEngagementQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<WorkspaceEmailEngagementQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['WorkspaceEmailEngagement.infinite', variables],
      queryFn: (metaData) => graphqlFetch<WorkspaceEmailEngagementQuery, WorkspaceEmailEngagementQueryVariables>(WorkspaceEmailEngagementDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteWorkspaceEmailEngagementQuery.getKey = (variables: WorkspaceEmailEngagementQueryVariables) => ['WorkspaceEmailEngagement.infinite', variables];


useWorkspaceEmailEngagementQuery.fetcher = (variables: WorkspaceEmailEngagementQueryVariables, options?: RequestInit['headers']) => graphqlFetch<WorkspaceEmailEngagementQuery, WorkspaceEmailEngagementQueryVariables>(WorkspaceEmailEngagementDocument, variables, options);

export const HeraldEmailActivityDocument = new TypedDocumentString(`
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
    `);

export const useHeraldEmailActivityQuery = <
      TData = HeraldEmailActivityQuery,
      TError = unknown
    >(
      variables: HeraldEmailActivityQueryVariables,
      options?: Omit<UseQueryOptions<HeraldEmailActivityQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<HeraldEmailActivityQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<HeraldEmailActivityQuery, TError, TData>(
      {
    queryKey: ['HeraldEmailActivity', variables],
    queryFn: graphqlFetch<HeraldEmailActivityQuery, HeraldEmailActivityQueryVariables>(HeraldEmailActivityDocument, variables),
    ...options
  }
    )};

useHeraldEmailActivityQuery.getKey = (variables: HeraldEmailActivityQueryVariables) => ['HeraldEmailActivity', variables];

export const useSuspenseHeraldEmailActivityQuery = <
      TData = HeraldEmailActivityQuery,
      TError = unknown
    >(
      variables: HeraldEmailActivityQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<HeraldEmailActivityQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<HeraldEmailActivityQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<HeraldEmailActivityQuery, TError, TData>(
      {
    queryKey: ['HeraldEmailActivity', variables],
    queryFn: graphqlFetch<HeraldEmailActivityQuery, HeraldEmailActivityQueryVariables>(HeraldEmailActivityDocument, variables),
    ...options
  }
    )};

useSuspenseHeraldEmailActivityQuery.getKey = (variables: HeraldEmailActivityQueryVariables) => ['HeraldEmailActivity', variables];

export const useInfiniteHeraldEmailActivityQuery = <
      TData = InfiniteData<HeraldEmailActivityQuery>,
      TError = unknown
    >(
      variables: HeraldEmailActivityQueryVariables,
      options: Omit<UseInfiniteQueryOptions<HeraldEmailActivityQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<HeraldEmailActivityQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<HeraldEmailActivityQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['HeraldEmailActivity.infinite', variables],
      queryFn: (metaData) => graphqlFetch<HeraldEmailActivityQuery, HeraldEmailActivityQueryVariables>(HeraldEmailActivityDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteHeraldEmailActivityQuery.getKey = (variables: HeraldEmailActivityQueryVariables) => ['HeraldEmailActivity.infinite', variables];

export const useSuspenseInfiniteHeraldEmailActivityQuery = <
      TData = InfiniteData<HeraldEmailActivityQuery>,
      TError = unknown
    >(
      variables: HeraldEmailActivityQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<HeraldEmailActivityQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<HeraldEmailActivityQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<HeraldEmailActivityQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['HeraldEmailActivity.infinite', variables],
      queryFn: (metaData) => graphqlFetch<HeraldEmailActivityQuery, HeraldEmailActivityQueryVariables>(HeraldEmailActivityDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteHeraldEmailActivityQuery.getKey = (variables: HeraldEmailActivityQueryVariables) => ['HeraldEmailActivity.infinite', variables];


useHeraldEmailActivityQuery.fetcher = (variables: HeraldEmailActivityQueryVariables, options?: RequestInit['headers']) => graphqlFetch<HeraldEmailActivityQuery, HeraldEmailActivityQueryVariables>(HeraldEmailActivityDocument, variables, options);

export const AllInvoicesDocument = new TypedDocumentString(`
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
    `);

export const useAllInvoicesQuery = <
      TData = AllInvoicesQuery,
      TError = unknown
    >(
      variables: AllInvoicesQueryVariables,
      options?: Omit<UseQueryOptions<AllInvoicesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<AllInvoicesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<AllInvoicesQuery, TError, TData>(
      {
    queryKey: ['AllInvoices', variables],
    queryFn: graphqlFetch<AllInvoicesQuery, AllInvoicesQueryVariables>(AllInvoicesDocument, variables),
    ...options
  }
    )};

useAllInvoicesQuery.getKey = (variables: AllInvoicesQueryVariables) => ['AllInvoices', variables];

export const useSuspenseAllInvoicesQuery = <
      TData = AllInvoicesQuery,
      TError = unknown
    >(
      variables: AllInvoicesQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<AllInvoicesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<AllInvoicesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<AllInvoicesQuery, TError, TData>(
      {
    queryKey: ['AllInvoices', variables],
    queryFn: graphqlFetch<AllInvoicesQuery, AllInvoicesQueryVariables>(AllInvoicesDocument, variables),
    ...options
  }
    )};

useSuspenseAllInvoicesQuery.getKey = (variables: AllInvoicesQueryVariables) => ['AllInvoices', variables];

export const useInfiniteAllInvoicesQuery = <
      TData = InfiniteData<AllInvoicesQuery>,
      TError = unknown
    >(
      variables: AllInvoicesQueryVariables,
      options: Omit<UseInfiniteQueryOptions<AllInvoicesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<AllInvoicesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<AllInvoicesQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AllInvoices.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AllInvoicesQuery, AllInvoicesQueryVariables>(AllInvoicesDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteAllInvoicesQuery.getKey = (variables: AllInvoicesQueryVariables) => ['AllInvoices.infinite', variables];

export const useSuspenseInfiniteAllInvoicesQuery = <
      TData = InfiniteData<AllInvoicesQuery>,
      TError = unknown
    >(
      variables: AllInvoicesQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<AllInvoicesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<AllInvoicesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<AllInvoicesQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AllInvoices.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AllInvoicesQuery, AllInvoicesQueryVariables>(AllInvoicesDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteAllInvoicesQuery.getKey = (variables: AllInvoicesQueryVariables) => ['AllInvoices.infinite', variables];


useAllInvoicesQuery.fetcher = (variables: AllInvoicesQueryVariables, options?: RequestInit['headers']) => graphqlFetch<AllInvoicesQuery, AllInvoicesQueryVariables>(AllInvoicesDocument, variables, options);

export const CreateInvoiceDocument = new TypedDocumentString(`
    mutation CreateInvoice($input: CreateInvoiceInput!) {
  createInvoice(input: $input) {
    invoice {
      rowId
      invoiceNumber
    }
  }
}
    `);

export const useCreateInvoiceMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreateInvoiceMutation, TError, CreateInvoiceMutationVariables, TContext>) => {
    
    return useMutation<CreateInvoiceMutation, TError, CreateInvoiceMutationVariables, TContext>(
      {
    mutationKey: ['CreateInvoice'],
    mutationFn: (variables?: CreateInvoiceMutationVariables) => graphqlFetch<CreateInvoiceMutation, CreateInvoiceMutationVariables>(CreateInvoiceDocument, variables)(),
    ...options
  }
    )};

useCreateInvoiceMutation.getKey = () => ['CreateInvoice'];


useCreateInvoiceMutation.fetcher = (variables: CreateInvoiceMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreateInvoiceMutation, CreateInvoiceMutationVariables>(CreateInvoiceDocument, variables, options);

export const UpdateInvoiceDocument = new TypedDocumentString(`
    mutation UpdateInvoice($input: UpdateInvoiceInput!) {
  updateInvoice(input: $input) {
    invoice {
      rowId
      invoiceNumber
    }
  }
}
    `);

export const useUpdateInvoiceMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<UpdateInvoiceMutation, TError, UpdateInvoiceMutationVariables, TContext>) => {
    
    return useMutation<UpdateInvoiceMutation, TError, UpdateInvoiceMutationVariables, TContext>(
      {
    mutationKey: ['UpdateInvoice'],
    mutationFn: (variables?: UpdateInvoiceMutationVariables) => graphqlFetch<UpdateInvoiceMutation, UpdateInvoiceMutationVariables>(UpdateInvoiceDocument, variables)(),
    ...options
  }
    )};

useUpdateInvoiceMutation.getKey = () => ['UpdateInvoice'];


useUpdateInvoiceMutation.fetcher = (variables: UpdateInvoiceMutationVariables, options?: RequestInit['headers']) => graphqlFetch<UpdateInvoiceMutation, UpdateInvoiceMutationVariables>(UpdateInvoiceDocument, variables, options);

export const DeleteInvoiceDocument = new TypedDocumentString(`
    mutation DeleteInvoice($input: DeleteInvoiceInput!) {
  deleteInvoice(input: $input) {
    deletedInvoiceId
  }
}
    `);

export const useDeleteInvoiceMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<DeleteInvoiceMutation, TError, DeleteInvoiceMutationVariables, TContext>) => {
    
    return useMutation<DeleteInvoiceMutation, TError, DeleteInvoiceMutationVariables, TContext>(
      {
    mutationKey: ['DeleteInvoice'],
    mutationFn: (variables?: DeleteInvoiceMutationVariables) => graphqlFetch<DeleteInvoiceMutation, DeleteInvoiceMutationVariables>(DeleteInvoiceDocument, variables)(),
    ...options
  }
    )};

useDeleteInvoiceMutation.getKey = () => ['DeleteInvoice'];


useDeleteInvoiceMutation.fetcher = (variables: DeleteInvoiceMutationVariables, options?: RequestInit['headers']) => graphqlFetch<DeleteInvoiceMutation, DeleteInvoiceMutationVariables>(DeleteInvoiceDocument, variables, options);

export const CreateInvoiceLineItemDocument = new TypedDocumentString(`
    mutation CreateInvoiceLineItem($input: CreateInvoiceLineItemInput!) {
  createInvoiceLineItem(input: $input) {
    invoiceLineItem {
      rowId
    }
  }
}
    `);

export const useCreateInvoiceLineItemMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreateInvoiceLineItemMutation, TError, CreateInvoiceLineItemMutationVariables, TContext>) => {
    
    return useMutation<CreateInvoiceLineItemMutation, TError, CreateInvoiceLineItemMutationVariables, TContext>(
      {
    mutationKey: ['CreateInvoiceLineItem'],
    mutationFn: (variables?: CreateInvoiceLineItemMutationVariables) => graphqlFetch<CreateInvoiceLineItemMutation, CreateInvoiceLineItemMutationVariables>(CreateInvoiceLineItemDocument, variables)(),
    ...options
  }
    )};

useCreateInvoiceLineItemMutation.getKey = () => ['CreateInvoiceLineItem'];


useCreateInvoiceLineItemMutation.fetcher = (variables: CreateInvoiceLineItemMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreateInvoiceLineItemMutation, CreateInvoiceLineItemMutationVariables>(CreateInvoiceLineItemDocument, variables, options);

export const DeleteInvoiceLineItemDocument = new TypedDocumentString(`
    mutation DeleteInvoiceLineItem($input: DeleteInvoiceLineItemInput!) {
  deleteInvoiceLineItem(input: $input) {
    deletedInvoiceLineItemId
  }
}
    `);

export const useDeleteInvoiceLineItemMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<DeleteInvoiceLineItemMutation, TError, DeleteInvoiceLineItemMutationVariables, TContext>) => {
    
    return useMutation<DeleteInvoiceLineItemMutation, TError, DeleteInvoiceLineItemMutationVariables, TContext>(
      {
    mutationKey: ['DeleteInvoiceLineItem'],
    mutationFn: (variables?: DeleteInvoiceLineItemMutationVariables) => graphqlFetch<DeleteInvoiceLineItemMutation, DeleteInvoiceLineItemMutationVariables>(DeleteInvoiceLineItemDocument, variables)(),
    ...options
  }
    )};

useDeleteInvoiceLineItemMutation.getKey = () => ['DeleteInvoiceLineItem'];


useDeleteInvoiceLineItemMutation.fetcher = (variables: DeleteInvoiceLineItemMutationVariables, options?: RequestInit['headers']) => graphqlFetch<DeleteInvoiceLineItemMutation, DeleteInvoiceLineItemMutationVariables>(DeleteInvoiceLineItemDocument, variables, options);

export const CreatePaymentDocument = new TypedDocumentString(`
    mutation CreatePayment($input: CreatePaymentInput!) {
  createPayment(input: $input) {
    payment {
      rowId
    }
  }
}
    `);

export const useCreatePaymentMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreatePaymentMutation, TError, CreatePaymentMutationVariables, TContext>) => {
    
    return useMutation<CreatePaymentMutation, TError, CreatePaymentMutationVariables, TContext>(
      {
    mutationKey: ['CreatePayment'],
    mutationFn: (variables?: CreatePaymentMutationVariables) => graphqlFetch<CreatePaymentMutation, CreatePaymentMutationVariables>(CreatePaymentDocument, variables)(),
    ...options
  }
    )};

useCreatePaymentMutation.getKey = () => ['CreatePayment'];


useCreatePaymentMutation.fetcher = (variables: CreatePaymentMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreatePaymentMutation, CreatePaymentMutationVariables>(CreatePaymentDocument, variables, options);

export const DeletePaymentDocument = new TypedDocumentString(`
    mutation DeletePayment($input: DeletePaymentInput!) {
  deletePayment(input: $input) {
    deletedPaymentId
  }
}
    `);

export const useDeletePaymentMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<DeletePaymentMutation, TError, DeletePaymentMutationVariables, TContext>) => {
    
    return useMutation<DeletePaymentMutation, TError, DeletePaymentMutationVariables, TContext>(
      {
    mutationKey: ['DeletePayment'],
    mutationFn: (variables?: DeletePaymentMutationVariables) => graphqlFetch<DeletePaymentMutation, DeletePaymentMutationVariables>(DeletePaymentDocument, variables)(),
    ...options
  }
    )};

useDeletePaymentMutation.getKey = () => ['DeletePayment'];


useDeletePaymentMutation.fetcher = (variables: DeletePaymentMutationVariables, options?: RequestInit['headers']) => graphqlFetch<DeletePaymentMutation, DeletePaymentMutationVariables>(DeletePaymentDocument, variables, options);

export const PaidInvoiceTotalsDocument = new TypedDocumentString(`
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
    `);

export const usePaidInvoiceTotalsQuery = <
      TData = PaidInvoiceTotalsQuery,
      TError = unknown
    >(
      variables: PaidInvoiceTotalsQueryVariables,
      options?: Omit<UseQueryOptions<PaidInvoiceTotalsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<PaidInvoiceTotalsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<PaidInvoiceTotalsQuery, TError, TData>(
      {
    queryKey: ['PaidInvoiceTotals', variables],
    queryFn: graphqlFetch<PaidInvoiceTotalsQuery, PaidInvoiceTotalsQueryVariables>(PaidInvoiceTotalsDocument, variables),
    ...options
  }
    )};

usePaidInvoiceTotalsQuery.getKey = (variables: PaidInvoiceTotalsQueryVariables) => ['PaidInvoiceTotals', variables];

export const useSuspensePaidInvoiceTotalsQuery = <
      TData = PaidInvoiceTotalsQuery,
      TError = unknown
    >(
      variables: PaidInvoiceTotalsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<PaidInvoiceTotalsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<PaidInvoiceTotalsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<PaidInvoiceTotalsQuery, TError, TData>(
      {
    queryKey: ['PaidInvoiceTotals', variables],
    queryFn: graphqlFetch<PaidInvoiceTotalsQuery, PaidInvoiceTotalsQueryVariables>(PaidInvoiceTotalsDocument, variables),
    ...options
  }
    )};

useSuspensePaidInvoiceTotalsQuery.getKey = (variables: PaidInvoiceTotalsQueryVariables) => ['PaidInvoiceTotals', variables];

export const useInfinitePaidInvoiceTotalsQuery = <
      TData = InfiniteData<PaidInvoiceTotalsQuery>,
      TError = unknown
    >(
      variables: PaidInvoiceTotalsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<PaidInvoiceTotalsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<PaidInvoiceTotalsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<PaidInvoiceTotalsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PaidInvoiceTotals.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PaidInvoiceTotalsQuery, PaidInvoiceTotalsQueryVariables>(PaidInvoiceTotalsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfinitePaidInvoiceTotalsQuery.getKey = (variables: PaidInvoiceTotalsQueryVariables) => ['PaidInvoiceTotals.infinite', variables];

export const useSuspenseInfinitePaidInvoiceTotalsQuery = <
      TData = InfiniteData<PaidInvoiceTotalsQuery>,
      TError = unknown
    >(
      variables: PaidInvoiceTotalsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<PaidInvoiceTotalsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<PaidInvoiceTotalsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<PaidInvoiceTotalsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PaidInvoiceTotals.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PaidInvoiceTotalsQuery, PaidInvoiceTotalsQueryVariables>(PaidInvoiceTotalsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfinitePaidInvoiceTotalsQuery.getKey = (variables: PaidInvoiceTotalsQueryVariables) => ['PaidInvoiceTotals.infinite', variables];


usePaidInvoiceTotalsQuery.fetcher = (variables: PaidInvoiceTotalsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<PaidInvoiceTotalsQuery, PaidInvoiceTotalsQueryVariables>(PaidInvoiceTotalsDocument, variables, options);

export const CompanyInvoicesDocument = new TypedDocumentString(`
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
    `);

export const useCompanyInvoicesQuery = <
      TData = CompanyInvoicesQuery,
      TError = unknown
    >(
      variables: CompanyInvoicesQueryVariables,
      options?: Omit<UseQueryOptions<CompanyInvoicesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<CompanyInvoicesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<CompanyInvoicesQuery, TError, TData>(
      {
    queryKey: ['CompanyInvoices', variables],
    queryFn: graphqlFetch<CompanyInvoicesQuery, CompanyInvoicesQueryVariables>(CompanyInvoicesDocument, variables),
    ...options
  }
    )};

useCompanyInvoicesQuery.getKey = (variables: CompanyInvoicesQueryVariables) => ['CompanyInvoices', variables];

export const useSuspenseCompanyInvoicesQuery = <
      TData = CompanyInvoicesQuery,
      TError = unknown
    >(
      variables: CompanyInvoicesQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<CompanyInvoicesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<CompanyInvoicesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<CompanyInvoicesQuery, TError, TData>(
      {
    queryKey: ['CompanyInvoices', variables],
    queryFn: graphqlFetch<CompanyInvoicesQuery, CompanyInvoicesQueryVariables>(CompanyInvoicesDocument, variables),
    ...options
  }
    )};

useSuspenseCompanyInvoicesQuery.getKey = (variables: CompanyInvoicesQueryVariables) => ['CompanyInvoices', variables];

export const useInfiniteCompanyInvoicesQuery = <
      TData = InfiniteData<CompanyInvoicesQuery>,
      TError = unknown
    >(
      variables: CompanyInvoicesQueryVariables,
      options: Omit<UseInfiniteQueryOptions<CompanyInvoicesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<CompanyInvoicesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<CompanyInvoicesQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['CompanyInvoices.infinite', variables],
      queryFn: (metaData) => graphqlFetch<CompanyInvoicesQuery, CompanyInvoicesQueryVariables>(CompanyInvoicesDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteCompanyInvoicesQuery.getKey = (variables: CompanyInvoicesQueryVariables) => ['CompanyInvoices.infinite', variables];

export const useSuspenseInfiniteCompanyInvoicesQuery = <
      TData = InfiniteData<CompanyInvoicesQuery>,
      TError = unknown
    >(
      variables: CompanyInvoicesQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<CompanyInvoicesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<CompanyInvoicesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<CompanyInvoicesQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['CompanyInvoices.infinite', variables],
      queryFn: (metaData) => graphqlFetch<CompanyInvoicesQuery, CompanyInvoicesQueryVariables>(CompanyInvoicesDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteCompanyInvoicesQuery.getKey = (variables: CompanyInvoicesQueryVariables) => ['CompanyInvoices.infinite', variables];


useCompanyInvoicesQuery.fetcher = (variables: CompanyInvoicesQueryVariables, options?: RequestInit['headers']) => graphqlFetch<CompanyInvoicesQuery, CompanyInvoicesQueryVariables>(CompanyInvoicesDocument, variables, options);

export const ContactInvoicesDocument = new TypedDocumentString(`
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
    `);

export const useContactInvoicesQuery = <
      TData = ContactInvoicesQuery,
      TError = unknown
    >(
      variables: ContactInvoicesQueryVariables,
      options?: Omit<UseQueryOptions<ContactInvoicesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<ContactInvoicesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<ContactInvoicesQuery, TError, TData>(
      {
    queryKey: ['ContactInvoices', variables],
    queryFn: graphqlFetch<ContactInvoicesQuery, ContactInvoicesQueryVariables>(ContactInvoicesDocument, variables),
    ...options
  }
    )};

useContactInvoicesQuery.getKey = (variables: ContactInvoicesQueryVariables) => ['ContactInvoices', variables];

export const useSuspenseContactInvoicesQuery = <
      TData = ContactInvoicesQuery,
      TError = unknown
    >(
      variables: ContactInvoicesQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<ContactInvoicesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<ContactInvoicesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<ContactInvoicesQuery, TError, TData>(
      {
    queryKey: ['ContactInvoices', variables],
    queryFn: graphqlFetch<ContactInvoicesQuery, ContactInvoicesQueryVariables>(ContactInvoicesDocument, variables),
    ...options
  }
    )};

useSuspenseContactInvoicesQuery.getKey = (variables: ContactInvoicesQueryVariables) => ['ContactInvoices', variables];

export const useInfiniteContactInvoicesQuery = <
      TData = InfiniteData<ContactInvoicesQuery>,
      TError = unknown
    >(
      variables: ContactInvoicesQueryVariables,
      options: Omit<UseInfiniteQueryOptions<ContactInvoicesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<ContactInvoicesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<ContactInvoicesQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['ContactInvoices.infinite', variables],
      queryFn: (metaData) => graphqlFetch<ContactInvoicesQuery, ContactInvoicesQueryVariables>(ContactInvoicesDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteContactInvoicesQuery.getKey = (variables: ContactInvoicesQueryVariables) => ['ContactInvoices.infinite', variables];

export const useSuspenseInfiniteContactInvoicesQuery = <
      TData = InfiniteData<ContactInvoicesQuery>,
      TError = unknown
    >(
      variables: ContactInvoicesQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<ContactInvoicesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<ContactInvoicesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<ContactInvoicesQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['ContactInvoices.infinite', variables],
      queryFn: (metaData) => graphqlFetch<ContactInvoicesQuery, ContactInvoicesQueryVariables>(ContactInvoicesDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteContactInvoicesQuery.getKey = (variables: ContactInvoicesQueryVariables) => ['ContactInvoices.infinite', variables];


useContactInvoicesQuery.fetcher = (variables: ContactInvoicesQueryVariables, options?: RequestInit['headers']) => graphqlFetch<ContactInvoicesQuery, ContactInvoicesQueryVariables>(ContactInvoicesDocument, variables, options);

export const PartnerProductPicksDocument = new TypedDocumentString(`
    query PartnerProductPicks($partnerId: UUID!) {
  partnerProductPicks(condition: { partnerId: $partnerId }) {
    nodes {
      ...PartnerProductPickFields
    }
  }
}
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
}`);

export const usePartnerProductPicksQuery = <
      TData = PartnerProductPicksQuery,
      TError = unknown
    >(
      variables: PartnerProductPicksQueryVariables,
      options?: Omit<UseQueryOptions<PartnerProductPicksQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<PartnerProductPicksQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<PartnerProductPicksQuery, TError, TData>(
      {
    queryKey: ['PartnerProductPicks', variables],
    queryFn: graphqlFetch<PartnerProductPicksQuery, PartnerProductPicksQueryVariables>(PartnerProductPicksDocument, variables),
    ...options
  }
    )};

usePartnerProductPicksQuery.getKey = (variables: PartnerProductPicksQueryVariables) => ['PartnerProductPicks', variables];

export const useSuspensePartnerProductPicksQuery = <
      TData = PartnerProductPicksQuery,
      TError = unknown
    >(
      variables: PartnerProductPicksQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<PartnerProductPicksQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<PartnerProductPicksQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<PartnerProductPicksQuery, TError, TData>(
      {
    queryKey: ['PartnerProductPicks', variables],
    queryFn: graphqlFetch<PartnerProductPicksQuery, PartnerProductPicksQueryVariables>(PartnerProductPicksDocument, variables),
    ...options
  }
    )};

useSuspensePartnerProductPicksQuery.getKey = (variables: PartnerProductPicksQueryVariables) => ['PartnerProductPicks', variables];

export const useInfinitePartnerProductPicksQuery = <
      TData = InfiniteData<PartnerProductPicksQuery>,
      TError = unknown
    >(
      variables: PartnerProductPicksQueryVariables,
      options: Omit<UseInfiniteQueryOptions<PartnerProductPicksQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<PartnerProductPicksQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<PartnerProductPicksQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerProductPicks.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerProductPicksQuery, PartnerProductPicksQueryVariables>(PartnerProductPicksDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfinitePartnerProductPicksQuery.getKey = (variables: PartnerProductPicksQueryVariables) => ['PartnerProductPicks.infinite', variables];

export const useSuspenseInfinitePartnerProductPicksQuery = <
      TData = InfiniteData<PartnerProductPicksQuery>,
      TError = unknown
    >(
      variables: PartnerProductPicksQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<PartnerProductPicksQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<PartnerProductPicksQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<PartnerProductPicksQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerProductPicks.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerProductPicksQuery, PartnerProductPicksQueryVariables>(PartnerProductPicksDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfinitePartnerProductPicksQuery.getKey = (variables: PartnerProductPicksQueryVariables) => ['PartnerProductPicks.infinite', variables];


usePartnerProductPicksQuery.fetcher = (variables: PartnerProductPicksQueryVariables, options?: RequestInit['headers']) => graphqlFetch<PartnerProductPicksQuery, PartnerProductPicksQueryVariables>(PartnerProductPicksDocument, variables, options);

export const CreatePartnerProductPickDocument = new TypedDocumentString(`
    mutation CreatePartnerProductPick($input: CreatePartnerProductPickInput!) {
  createPartnerProductPick(input: $input) {
    partnerProductPick {
      ...PartnerProductPickFields
    }
  }
}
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
}`);

export const useCreatePartnerProductPickMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreatePartnerProductPickMutation, TError, CreatePartnerProductPickMutationVariables, TContext>) => {
    
    return useMutation<CreatePartnerProductPickMutation, TError, CreatePartnerProductPickMutationVariables, TContext>(
      {
    mutationKey: ['CreatePartnerProductPick'],
    mutationFn: (variables?: CreatePartnerProductPickMutationVariables) => graphqlFetch<CreatePartnerProductPickMutation, CreatePartnerProductPickMutationVariables>(CreatePartnerProductPickDocument, variables)(),
    ...options
  }
    )};

useCreatePartnerProductPickMutation.getKey = () => ['CreatePartnerProductPick'];


useCreatePartnerProductPickMutation.fetcher = (variables: CreatePartnerProductPickMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreatePartnerProductPickMutation, CreatePartnerProductPickMutationVariables>(CreatePartnerProductPickDocument, variables, options);

export const DeletePartnerProductPickDocument = new TypedDocumentString(`
    mutation DeletePartnerProductPick($input: DeletePartnerProductPickInput!) {
  deletePartnerProductPick(input: $input) {
    deletedPartnerProductPickId
  }
}
    `);

export const useDeletePartnerProductPickMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<DeletePartnerProductPickMutation, TError, DeletePartnerProductPickMutationVariables, TContext>) => {
    
    return useMutation<DeletePartnerProductPickMutation, TError, DeletePartnerProductPickMutationVariables, TContext>(
      {
    mutationKey: ['DeletePartnerProductPick'],
    mutationFn: (variables?: DeletePartnerProductPickMutationVariables) => graphqlFetch<DeletePartnerProductPickMutation, DeletePartnerProductPickMutationVariables>(DeletePartnerProductPickDocument, variables)(),
    ...options
  }
    )};

useDeletePartnerProductPickMutation.getKey = () => ['DeletePartnerProductPick'];


useDeletePartnerProductPickMutation.fetcher = (variables: DeletePartnerProductPickMutationVariables, options?: RequestInit['headers']) => graphqlFetch<DeletePartnerProductPickMutation, DeletePartnerProductPickMutationVariables>(DeletePartnerProductPickDocument, variables, options);

export const PartnerFeedPreviewDocument = new TypedDocumentString(`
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
    `);

export const usePartnerFeedPreviewQuery = <
      TData = PartnerFeedPreviewQuery,
      TError = unknown
    >(
      variables: PartnerFeedPreviewQueryVariables,
      options?: Omit<UseQueryOptions<PartnerFeedPreviewQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<PartnerFeedPreviewQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<PartnerFeedPreviewQuery, TError, TData>(
      {
    queryKey: ['PartnerFeedPreview', variables],
    queryFn: graphqlFetch<PartnerFeedPreviewQuery, PartnerFeedPreviewQueryVariables>(PartnerFeedPreviewDocument, variables),
    ...options
  }
    )};

usePartnerFeedPreviewQuery.getKey = (variables: PartnerFeedPreviewQueryVariables) => ['PartnerFeedPreview', variables];

export const useSuspensePartnerFeedPreviewQuery = <
      TData = PartnerFeedPreviewQuery,
      TError = unknown
    >(
      variables: PartnerFeedPreviewQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<PartnerFeedPreviewQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<PartnerFeedPreviewQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<PartnerFeedPreviewQuery, TError, TData>(
      {
    queryKey: ['PartnerFeedPreview', variables],
    queryFn: graphqlFetch<PartnerFeedPreviewQuery, PartnerFeedPreviewQueryVariables>(PartnerFeedPreviewDocument, variables),
    ...options
  }
    )};

useSuspensePartnerFeedPreviewQuery.getKey = (variables: PartnerFeedPreviewQueryVariables) => ['PartnerFeedPreview', variables];

export const useInfinitePartnerFeedPreviewQuery = <
      TData = InfiniteData<PartnerFeedPreviewQuery>,
      TError = unknown
    >(
      variables: PartnerFeedPreviewQueryVariables,
      options: Omit<UseInfiniteQueryOptions<PartnerFeedPreviewQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<PartnerFeedPreviewQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<PartnerFeedPreviewQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerFeedPreview.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerFeedPreviewQuery, PartnerFeedPreviewQueryVariables>(PartnerFeedPreviewDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfinitePartnerFeedPreviewQuery.getKey = (variables: PartnerFeedPreviewQueryVariables) => ['PartnerFeedPreview.infinite', variables];

export const useSuspenseInfinitePartnerFeedPreviewQuery = <
      TData = InfiniteData<PartnerFeedPreviewQuery>,
      TError = unknown
    >(
      variables: PartnerFeedPreviewQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<PartnerFeedPreviewQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<PartnerFeedPreviewQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<PartnerFeedPreviewQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerFeedPreview.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerFeedPreviewQuery, PartnerFeedPreviewQueryVariables>(PartnerFeedPreviewDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfinitePartnerFeedPreviewQuery.getKey = (variables: PartnerFeedPreviewQueryVariables) => ['PartnerFeedPreview.infinite', variables];


usePartnerFeedPreviewQuery.fetcher = (variables: PartnerFeedPreviewQueryVariables, options?: RequestInit['headers']) => graphqlFetch<PartnerFeedPreviewQuery, PartnerFeedPreviewQueryVariables>(PartnerFeedPreviewDocument, variables, options);

export const PartnerSiteKeysDocument = new TypedDocumentString(`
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
    `);

export const usePartnerSiteKeysQuery = <
      TData = PartnerSiteKeysQuery,
      TError = unknown
    >(
      variables: PartnerSiteKeysQueryVariables,
      options?: Omit<UseQueryOptions<PartnerSiteKeysQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<PartnerSiteKeysQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<PartnerSiteKeysQuery, TError, TData>(
      {
    queryKey: ['PartnerSiteKeys', variables],
    queryFn: graphqlFetch<PartnerSiteKeysQuery, PartnerSiteKeysQueryVariables>(PartnerSiteKeysDocument, variables),
    ...options
  }
    )};

usePartnerSiteKeysQuery.getKey = (variables: PartnerSiteKeysQueryVariables) => ['PartnerSiteKeys', variables];

export const useSuspensePartnerSiteKeysQuery = <
      TData = PartnerSiteKeysQuery,
      TError = unknown
    >(
      variables: PartnerSiteKeysQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<PartnerSiteKeysQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<PartnerSiteKeysQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<PartnerSiteKeysQuery, TError, TData>(
      {
    queryKey: ['PartnerSiteKeys', variables],
    queryFn: graphqlFetch<PartnerSiteKeysQuery, PartnerSiteKeysQueryVariables>(PartnerSiteKeysDocument, variables),
    ...options
  }
    )};

useSuspensePartnerSiteKeysQuery.getKey = (variables: PartnerSiteKeysQueryVariables) => ['PartnerSiteKeys', variables];

export const useInfinitePartnerSiteKeysQuery = <
      TData = InfiniteData<PartnerSiteKeysQuery>,
      TError = unknown
    >(
      variables: PartnerSiteKeysQueryVariables,
      options: Omit<UseInfiniteQueryOptions<PartnerSiteKeysQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<PartnerSiteKeysQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<PartnerSiteKeysQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerSiteKeys.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerSiteKeysQuery, PartnerSiteKeysQueryVariables>(PartnerSiteKeysDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfinitePartnerSiteKeysQuery.getKey = (variables: PartnerSiteKeysQueryVariables) => ['PartnerSiteKeys.infinite', variables];

export const useSuspenseInfinitePartnerSiteKeysQuery = <
      TData = InfiniteData<PartnerSiteKeysQuery>,
      TError = unknown
    >(
      variables: PartnerSiteKeysQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<PartnerSiteKeysQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<PartnerSiteKeysQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<PartnerSiteKeysQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerSiteKeys.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerSiteKeysQuery, PartnerSiteKeysQueryVariables>(PartnerSiteKeysDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfinitePartnerSiteKeysQuery.getKey = (variables: PartnerSiteKeysQueryVariables) => ['PartnerSiteKeys.infinite', variables];


usePartnerSiteKeysQuery.fetcher = (variables: PartnerSiteKeysQueryVariables, options?: RequestInit['headers']) => graphqlFetch<PartnerSiteKeysQuery, PartnerSiteKeysQueryVariables>(PartnerSiteKeysDocument, variables, options);

export const CreatePartnerSiteKeyDocument = new TypedDocumentString(`
    mutation CreatePartnerSiteKey($input: CreatePartnerSiteKeyInput!) {
  createPartnerSiteKey(input: $input) {
    rowId
    name
    prefix
    createdAt
    secret
  }
}
    `);

export const useCreatePartnerSiteKeyMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreatePartnerSiteKeyMutation, TError, CreatePartnerSiteKeyMutationVariables, TContext>) => {
    
    return useMutation<CreatePartnerSiteKeyMutation, TError, CreatePartnerSiteKeyMutationVariables, TContext>(
      {
    mutationKey: ['CreatePartnerSiteKey'],
    mutationFn: (variables?: CreatePartnerSiteKeyMutationVariables) => graphqlFetch<CreatePartnerSiteKeyMutation, CreatePartnerSiteKeyMutationVariables>(CreatePartnerSiteKeyDocument, variables)(),
    ...options
  }
    )};

useCreatePartnerSiteKeyMutation.getKey = () => ['CreatePartnerSiteKey'];


useCreatePartnerSiteKeyMutation.fetcher = (variables: CreatePartnerSiteKeyMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreatePartnerSiteKeyMutation, CreatePartnerSiteKeyMutationVariables>(CreatePartnerSiteKeyDocument, variables, options);

export const RevokeApiKeyDocument = new TypedDocumentString(`
    mutation RevokeApiKey($rowId: UUID!) {
  revokeApiKey(rowId: $rowId)
}
    `);

export const useRevokeApiKeyMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<RevokeApiKeyMutation, TError, RevokeApiKeyMutationVariables, TContext>) => {
    
    return useMutation<RevokeApiKeyMutation, TError, RevokeApiKeyMutationVariables, TContext>(
      {
    mutationKey: ['RevokeApiKey'],
    mutationFn: (variables?: RevokeApiKeyMutationVariables) => graphqlFetch<RevokeApiKeyMutation, RevokeApiKeyMutationVariables>(RevokeApiKeyDocument, variables)(),
    ...options
  }
    )};

useRevokeApiKeyMutation.getKey = () => ['RevokeApiKey'];


useRevokeApiKeyMutation.fetcher = (variables: RevokeApiKeyMutationVariables, options?: RequestInit['headers']) => graphqlFetch<RevokeApiKeyMutation, RevokeApiKeyMutationVariables>(RevokeApiKeyDocument, variables, options);

export const PartnerProgramsDocument = new TypedDocumentString(`
    query PartnerPrograms($organizationId: String!) {
  partnerPrograms(condition: { organizationId: $organizationId }) {
    nodes {
      ...PartnerProgramFields
    }
  }
}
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
}`);

export const usePartnerProgramsQuery = <
      TData = PartnerProgramsQuery,
      TError = unknown
    >(
      variables: PartnerProgramsQueryVariables,
      options?: Omit<UseQueryOptions<PartnerProgramsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<PartnerProgramsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<PartnerProgramsQuery, TError, TData>(
      {
    queryKey: ['PartnerPrograms', variables],
    queryFn: graphqlFetch<PartnerProgramsQuery, PartnerProgramsQueryVariables>(PartnerProgramsDocument, variables),
    ...options
  }
    )};

usePartnerProgramsQuery.getKey = (variables: PartnerProgramsQueryVariables) => ['PartnerPrograms', variables];

export const useSuspensePartnerProgramsQuery = <
      TData = PartnerProgramsQuery,
      TError = unknown
    >(
      variables: PartnerProgramsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<PartnerProgramsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<PartnerProgramsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<PartnerProgramsQuery, TError, TData>(
      {
    queryKey: ['PartnerPrograms', variables],
    queryFn: graphqlFetch<PartnerProgramsQuery, PartnerProgramsQueryVariables>(PartnerProgramsDocument, variables),
    ...options
  }
    )};

useSuspensePartnerProgramsQuery.getKey = (variables: PartnerProgramsQueryVariables) => ['PartnerPrograms', variables];

export const useInfinitePartnerProgramsQuery = <
      TData = InfiniteData<PartnerProgramsQuery>,
      TError = unknown
    >(
      variables: PartnerProgramsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<PartnerProgramsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<PartnerProgramsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<PartnerProgramsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerPrograms.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerProgramsQuery, PartnerProgramsQueryVariables>(PartnerProgramsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfinitePartnerProgramsQuery.getKey = (variables: PartnerProgramsQueryVariables) => ['PartnerPrograms.infinite', variables];

export const useSuspenseInfinitePartnerProgramsQuery = <
      TData = InfiniteData<PartnerProgramsQuery>,
      TError = unknown
    >(
      variables: PartnerProgramsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<PartnerProgramsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<PartnerProgramsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<PartnerProgramsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerPrograms.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerProgramsQuery, PartnerProgramsQueryVariables>(PartnerProgramsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfinitePartnerProgramsQuery.getKey = (variables: PartnerProgramsQueryVariables) => ['PartnerPrograms.infinite', variables];


usePartnerProgramsQuery.fetcher = (variables: PartnerProgramsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<PartnerProgramsQuery, PartnerProgramsQueryVariables>(PartnerProgramsDocument, variables, options);

export const CreatePartnerProgramDocument = new TypedDocumentString(`
    mutation CreatePartnerProgram($input: CreatePartnerProgramInput!) {
  createPartnerProgram(input: $input) {
    partnerProgram {
      ...PartnerProgramFields
    }
  }
}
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
}`);

export const useCreatePartnerProgramMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreatePartnerProgramMutation, TError, CreatePartnerProgramMutationVariables, TContext>) => {
    
    return useMutation<CreatePartnerProgramMutation, TError, CreatePartnerProgramMutationVariables, TContext>(
      {
    mutationKey: ['CreatePartnerProgram'],
    mutationFn: (variables?: CreatePartnerProgramMutationVariables) => graphqlFetch<CreatePartnerProgramMutation, CreatePartnerProgramMutationVariables>(CreatePartnerProgramDocument, variables)(),
    ...options
  }
    )};

useCreatePartnerProgramMutation.getKey = () => ['CreatePartnerProgram'];


useCreatePartnerProgramMutation.fetcher = (variables: CreatePartnerProgramMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreatePartnerProgramMutation, CreatePartnerProgramMutationVariables>(CreatePartnerProgramDocument, variables, options);

export const UpdatePartnerProgramDocument = new TypedDocumentString(`
    mutation UpdatePartnerProgram($input: UpdatePartnerProgramInput!) {
  updatePartnerProgram(input: $input) {
    partnerProgram {
      ...PartnerProgramFields
    }
  }
}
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
}`);

export const useUpdatePartnerProgramMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<UpdatePartnerProgramMutation, TError, UpdatePartnerProgramMutationVariables, TContext>) => {
    
    return useMutation<UpdatePartnerProgramMutation, TError, UpdatePartnerProgramMutationVariables, TContext>(
      {
    mutationKey: ['UpdatePartnerProgram'],
    mutationFn: (variables?: UpdatePartnerProgramMutationVariables) => graphqlFetch<UpdatePartnerProgramMutation, UpdatePartnerProgramMutationVariables>(UpdatePartnerProgramDocument, variables)(),
    ...options
  }
    )};

useUpdatePartnerProgramMutation.getKey = () => ['UpdatePartnerProgram'];


useUpdatePartnerProgramMutation.fetcher = (variables: UpdatePartnerProgramMutationVariables, options?: RequestInit['headers']) => graphqlFetch<UpdatePartnerProgramMutation, UpdatePartnerProgramMutationVariables>(UpdatePartnerProgramDocument, variables, options);

export const CommissionRulesDocument = new TypedDocumentString(`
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
    fragment CommissionRuleFields on CommissionRule {
  rowId
  programId
  partnerId
  kind
  rate
  levels
  effectiveOn
  createdAt
}`);

export const useCommissionRulesQuery = <
      TData = CommissionRulesQuery,
      TError = unknown
    >(
      variables: CommissionRulesQueryVariables,
      options?: Omit<UseQueryOptions<CommissionRulesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<CommissionRulesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<CommissionRulesQuery, TError, TData>(
      {
    queryKey: ['CommissionRules', variables],
    queryFn: graphqlFetch<CommissionRulesQuery, CommissionRulesQueryVariables>(CommissionRulesDocument, variables),
    ...options
  }
    )};

useCommissionRulesQuery.getKey = (variables: CommissionRulesQueryVariables) => ['CommissionRules', variables];

export const useSuspenseCommissionRulesQuery = <
      TData = CommissionRulesQuery,
      TError = unknown
    >(
      variables: CommissionRulesQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<CommissionRulesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<CommissionRulesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<CommissionRulesQuery, TError, TData>(
      {
    queryKey: ['CommissionRules', variables],
    queryFn: graphqlFetch<CommissionRulesQuery, CommissionRulesQueryVariables>(CommissionRulesDocument, variables),
    ...options
  }
    )};

useSuspenseCommissionRulesQuery.getKey = (variables: CommissionRulesQueryVariables) => ['CommissionRules', variables];

export const useInfiniteCommissionRulesQuery = <
      TData = InfiniteData<CommissionRulesQuery>,
      TError = unknown
    >(
      variables: CommissionRulesQueryVariables,
      options: Omit<UseInfiniteQueryOptions<CommissionRulesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<CommissionRulesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<CommissionRulesQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['CommissionRules.infinite', variables],
      queryFn: (metaData) => graphqlFetch<CommissionRulesQuery, CommissionRulesQueryVariables>(CommissionRulesDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteCommissionRulesQuery.getKey = (variables: CommissionRulesQueryVariables) => ['CommissionRules.infinite', variables];

export const useSuspenseInfiniteCommissionRulesQuery = <
      TData = InfiniteData<CommissionRulesQuery>,
      TError = unknown
    >(
      variables: CommissionRulesQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<CommissionRulesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<CommissionRulesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<CommissionRulesQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['CommissionRules.infinite', variables],
      queryFn: (metaData) => graphqlFetch<CommissionRulesQuery, CommissionRulesQueryVariables>(CommissionRulesDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteCommissionRulesQuery.getKey = (variables: CommissionRulesQueryVariables) => ['CommissionRules.infinite', variables];


useCommissionRulesQuery.fetcher = (variables: CommissionRulesQueryVariables, options?: RequestInit['headers']) => graphqlFetch<CommissionRulesQuery, CommissionRulesQueryVariables>(CommissionRulesDocument, variables, options);

export const SetCommissionRuleDocument = new TypedDocumentString(`
    mutation SetCommissionRule($input: SetCommissionRuleInput!) {
  setCommissionRule(input: $input) {
    commissionRule {
      ...CommissionRuleFields
    }
  }
}
    fragment CommissionRuleFields on CommissionRule {
  rowId
  programId
  partnerId
  kind
  rate
  levels
  effectiveOn
  createdAt
}`);

export const useSetCommissionRuleMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<SetCommissionRuleMutation, TError, SetCommissionRuleMutationVariables, TContext>) => {
    
    return useMutation<SetCommissionRuleMutation, TError, SetCommissionRuleMutationVariables, TContext>(
      {
    mutationKey: ['SetCommissionRule'],
    mutationFn: (variables?: SetCommissionRuleMutationVariables) => graphqlFetch<SetCommissionRuleMutation, SetCommissionRuleMutationVariables>(SetCommissionRuleDocument, variables)(),
    ...options
  }
    )};

useSetCommissionRuleMutation.getKey = () => ['SetCommissionRule'];


useSetCommissionRuleMutation.fetcher = (variables: SetCommissionRuleMutationVariables, options?: RequestInit['headers']) => graphqlFetch<SetCommissionRuleMutation, SetCommissionRuleMutationVariables>(SetCommissionRuleDocument, variables, options);

export const CancelCommissionRuleChangeDocument = new TypedDocumentString(`
    mutation CancelCommissionRuleChange($input: CancelCommissionRuleChangeInput!) {
  cancelCommissionRuleChange(input: $input) {
    cancelledCount
  }
}
    `);

export const useCancelCommissionRuleChangeMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CancelCommissionRuleChangeMutation, TError, CancelCommissionRuleChangeMutationVariables, TContext>) => {
    
    return useMutation<CancelCommissionRuleChangeMutation, TError, CancelCommissionRuleChangeMutationVariables, TContext>(
      {
    mutationKey: ['CancelCommissionRuleChange'],
    mutationFn: (variables?: CancelCommissionRuleChangeMutationVariables) => graphqlFetch<CancelCommissionRuleChangeMutation, CancelCommissionRuleChangeMutationVariables>(CancelCommissionRuleChangeDocument, variables)(),
    ...options
  }
    )};

useCancelCommissionRuleChangeMutation.getKey = () => ['CancelCommissionRuleChange'];


useCancelCommissionRuleChangeMutation.fetcher = (variables: CancelCommissionRuleChangeMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CancelCommissionRuleChangeMutation, CancelCommissionRuleChangeMutationVariables>(CancelCommissionRuleChangeDocument, variables, options);

export const PartnersDocument = new TypedDocumentString(`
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
}`);

export const usePartnersQuery = <
      TData = PartnersQuery,
      TError = unknown
    >(
      variables: PartnersQueryVariables,
      options?: Omit<UseQueryOptions<PartnersQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<PartnersQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<PartnersQuery, TError, TData>(
      {
    queryKey: ['Partners', variables],
    queryFn: graphqlFetch<PartnersQuery, PartnersQueryVariables>(PartnersDocument, variables),
    ...options
  }
    )};

usePartnersQuery.getKey = (variables: PartnersQueryVariables) => ['Partners', variables];

export const useSuspensePartnersQuery = <
      TData = PartnersQuery,
      TError = unknown
    >(
      variables: PartnersQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<PartnersQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<PartnersQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<PartnersQuery, TError, TData>(
      {
    queryKey: ['Partners', variables],
    queryFn: graphqlFetch<PartnersQuery, PartnersQueryVariables>(PartnersDocument, variables),
    ...options
  }
    )};

useSuspensePartnersQuery.getKey = (variables: PartnersQueryVariables) => ['Partners', variables];

export const useInfinitePartnersQuery = <
      TData = InfiniteData<PartnersQuery>,
      TError = unknown
    >(
      variables: PartnersQueryVariables,
      options: Omit<UseInfiniteQueryOptions<PartnersQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<PartnersQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<PartnersQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['Partners.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnersQuery, PartnersQueryVariables>(PartnersDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfinitePartnersQuery.getKey = (variables: PartnersQueryVariables) => ['Partners.infinite', variables];

export const useSuspenseInfinitePartnersQuery = <
      TData = InfiniteData<PartnersQuery>,
      TError = unknown
    >(
      variables: PartnersQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<PartnersQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<PartnersQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<PartnersQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['Partners.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnersQuery, PartnersQueryVariables>(PartnersDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfinitePartnersQuery.getKey = (variables: PartnersQueryVariables) => ['Partners.infinite', variables];


usePartnersQuery.fetcher = (variables: PartnersQueryVariables, options?: RequestInit['headers']) => graphqlFetch<PartnersQuery, PartnersQueryVariables>(PartnersDocument, variables, options);

export const PartnerDocument = new TypedDocumentString(`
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
}`);

export const usePartnerQuery = <
      TData = PartnerQuery,
      TError = unknown
    >(
      variables: PartnerQueryVariables,
      options?: Omit<UseQueryOptions<PartnerQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<PartnerQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<PartnerQuery, TError, TData>(
      {
    queryKey: ['Partner', variables],
    queryFn: graphqlFetch<PartnerQuery, PartnerQueryVariables>(PartnerDocument, variables),
    ...options
  }
    )};

usePartnerQuery.getKey = (variables: PartnerQueryVariables) => ['Partner', variables];

export const useSuspensePartnerQuery = <
      TData = PartnerQuery,
      TError = unknown
    >(
      variables: PartnerQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<PartnerQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<PartnerQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<PartnerQuery, TError, TData>(
      {
    queryKey: ['Partner', variables],
    queryFn: graphqlFetch<PartnerQuery, PartnerQueryVariables>(PartnerDocument, variables),
    ...options
  }
    )};

useSuspensePartnerQuery.getKey = (variables: PartnerQueryVariables) => ['Partner', variables];

export const useInfinitePartnerQuery = <
      TData = InfiniteData<PartnerQuery>,
      TError = unknown
    >(
      variables: PartnerQueryVariables,
      options: Omit<UseInfiniteQueryOptions<PartnerQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<PartnerQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<PartnerQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['Partner.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerQuery, PartnerQueryVariables>(PartnerDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfinitePartnerQuery.getKey = (variables: PartnerQueryVariables) => ['Partner.infinite', variables];

export const useSuspenseInfinitePartnerQuery = <
      TData = InfiniteData<PartnerQuery>,
      TError = unknown
    >(
      variables: PartnerQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<PartnerQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<PartnerQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<PartnerQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['Partner.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerQuery, PartnerQueryVariables>(PartnerDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfinitePartnerQuery.getKey = (variables: PartnerQueryVariables) => ['Partner.infinite', variables];


usePartnerQuery.fetcher = (variables: PartnerQueryVariables, options?: RequestInit['headers']) => graphqlFetch<PartnerQuery, PartnerQueryVariables>(PartnerDocument, variables, options);

export const ContactPartnersDocument = new TypedDocumentString(`
    query ContactPartners($personId: UUID, $companyId: UUID) {
  partners(condition: { personId: $personId, companyId: $companyId }, first: 1) {
    nodes {
      rowId
    }
  }
}
    `);

export const useContactPartnersQuery = <
      TData = ContactPartnersQuery,
      TError = unknown
    >(
      variables?: ContactPartnersQueryVariables,
      options?: Omit<UseQueryOptions<ContactPartnersQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<ContactPartnersQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<ContactPartnersQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['ContactPartners'] : ['ContactPartners', variables],
    queryFn: graphqlFetch<ContactPartnersQuery, ContactPartnersQueryVariables>(ContactPartnersDocument, variables),
    ...options
  }
    )};

useContactPartnersQuery.getKey = (variables?: ContactPartnersQueryVariables) => variables === undefined ? ['ContactPartners'] : ['ContactPartners', variables];

export const useSuspenseContactPartnersQuery = <
      TData = ContactPartnersQuery,
      TError = unknown
    >(
      variables?: ContactPartnersQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<ContactPartnersQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<ContactPartnersQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<ContactPartnersQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['ContactPartners'] : ['ContactPartners', variables],
    queryFn: graphqlFetch<ContactPartnersQuery, ContactPartnersQueryVariables>(ContactPartnersDocument, variables),
    ...options
  }
    )};

useSuspenseContactPartnersQuery.getKey = (variables?: ContactPartnersQueryVariables) => variables === undefined ? ['ContactPartners'] : ['ContactPartners', variables];

export const useInfiniteContactPartnersQuery = <
      TData = InfiniteData<ContactPartnersQuery>,
      TError = unknown
    >(
      variables: ContactPartnersQueryVariables,
      options: Omit<UseInfiniteQueryOptions<ContactPartnersQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<ContactPartnersQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<ContactPartnersQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? variables === undefined ? ['ContactPartners.infinite'] : ['ContactPartners.infinite', variables],
      queryFn: (metaData) => graphqlFetch<ContactPartnersQuery, ContactPartnersQueryVariables>(ContactPartnersDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteContactPartnersQuery.getKey = (variables?: ContactPartnersQueryVariables) => variables === undefined ? ['ContactPartners.infinite'] : ['ContactPartners.infinite', variables];

export const useSuspenseInfiniteContactPartnersQuery = <
      TData = InfiniteData<ContactPartnersQuery>,
      TError = unknown
    >(
      variables: ContactPartnersQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<ContactPartnersQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<ContactPartnersQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<ContactPartnersQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? variables === undefined ? ['ContactPartners.infinite'] : ['ContactPartners.infinite', variables],
      queryFn: (metaData) => graphqlFetch<ContactPartnersQuery, ContactPartnersQueryVariables>(ContactPartnersDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteContactPartnersQuery.getKey = (variables?: ContactPartnersQueryVariables) => variables === undefined ? ['ContactPartners.infinite'] : ['ContactPartners.infinite', variables];


useContactPartnersQuery.fetcher = (variables?: ContactPartnersQueryVariables, options?: RequestInit['headers']) => graphqlFetch<ContactPartnersQuery, ContactPartnersQueryVariables>(ContactPartnersDocument, variables, options);

export const CreatePartnerDocument = new TypedDocumentString(`
    mutation CreatePartner($input: CreatePartnerInput!) {
  createPartner(input: $input) {
    partner {
      rowId
    }
  }
}
    `);

export const useCreatePartnerMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreatePartnerMutation, TError, CreatePartnerMutationVariables, TContext>) => {
    
    return useMutation<CreatePartnerMutation, TError, CreatePartnerMutationVariables, TContext>(
      {
    mutationKey: ['CreatePartner'],
    mutationFn: (variables?: CreatePartnerMutationVariables) => graphqlFetch<CreatePartnerMutation, CreatePartnerMutationVariables>(CreatePartnerDocument, variables)(),
    ...options
  }
    )};

useCreatePartnerMutation.getKey = () => ['CreatePartner'];


useCreatePartnerMutation.fetcher = (variables: CreatePartnerMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreatePartnerMutation, CreatePartnerMutationVariables>(CreatePartnerDocument, variables, options);

export const UpdatePartnerDocument = new TypedDocumentString(`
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
    `);

export const useUpdatePartnerMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<UpdatePartnerMutation, TError, UpdatePartnerMutationVariables, TContext>) => {
    
    return useMutation<UpdatePartnerMutation, TError, UpdatePartnerMutationVariables, TContext>(
      {
    mutationKey: ['UpdatePartner'],
    mutationFn: (variables?: UpdatePartnerMutationVariables) => graphqlFetch<UpdatePartnerMutation, UpdatePartnerMutationVariables>(UpdatePartnerDocument, variables)(),
    ...options
  }
    )};

useUpdatePartnerMutation.getKey = () => ['UpdatePartner'];


useUpdatePartnerMutation.fetcher = (variables: UpdatePartnerMutationVariables, options?: RequestInit['headers']) => graphqlFetch<UpdatePartnerMutation, UpdatePartnerMutationVariables>(UpdatePartnerDocument, variables, options);

export const DeletePartnerDocument = new TypedDocumentString(`
    mutation DeletePartner($input: DeletePartnerInput!) {
  deletePartner(input: $input) {
    deletedPartnerId
  }
}
    `);

export const useDeletePartnerMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<DeletePartnerMutation, TError, DeletePartnerMutationVariables, TContext>) => {
    
    return useMutation<DeletePartnerMutation, TError, DeletePartnerMutationVariables, TContext>(
      {
    mutationKey: ['DeletePartner'],
    mutationFn: (variables?: DeletePartnerMutationVariables) => graphqlFetch<DeletePartnerMutation, DeletePartnerMutationVariables>(DeletePartnerDocument, variables)(),
    ...options
  }
    )};

useDeletePartnerMutation.getKey = () => ['DeletePartner'];


useDeletePartnerMutation.fetcher = (variables: DeletePartnerMutationVariables, options?: RequestInit['headers']) => graphqlFetch<DeletePartnerMutation, DeletePartnerMutationVariables>(DeletePartnerDocument, variables, options);

export const CreateReferralCodeDocument = new TypedDocumentString(`
    mutation CreateReferralCode($input: CreateReferralCodeInput!) {
  createReferralCode(input: $input) {
    referralCode {
      ...ReferralCodeFields
    }
  }
}
    fragment ReferralCodeFields on ReferralCode {
  rowId
  partnerId
  code
  channel
  active
  etsyCouponOffAt
  etsyCouponPending
  createdAt
}`);

export const useCreateReferralCodeMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreateReferralCodeMutation, TError, CreateReferralCodeMutationVariables, TContext>) => {
    
    return useMutation<CreateReferralCodeMutation, TError, CreateReferralCodeMutationVariables, TContext>(
      {
    mutationKey: ['CreateReferralCode'],
    mutationFn: (variables?: CreateReferralCodeMutationVariables) => graphqlFetch<CreateReferralCodeMutation, CreateReferralCodeMutationVariables>(CreateReferralCodeDocument, variables)(),
    ...options
  }
    )};

useCreateReferralCodeMutation.getKey = () => ['CreateReferralCode'];


useCreateReferralCodeMutation.fetcher = (variables: CreateReferralCodeMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreateReferralCodeMutation, CreateReferralCodeMutationVariables>(CreateReferralCodeDocument, variables, options);

export const UpdateReferralCodeDocument = new TypedDocumentString(`
    mutation UpdateReferralCode($input: UpdateReferralCodeInput!) {
  updateReferralCode(input: $input) {
    referralCode {
      ...ReferralCodeFields
    }
  }
}
    fragment ReferralCodeFields on ReferralCode {
  rowId
  partnerId
  code
  channel
  active
  etsyCouponOffAt
  etsyCouponPending
  createdAt
}`);

export const useUpdateReferralCodeMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<UpdateReferralCodeMutation, TError, UpdateReferralCodeMutationVariables, TContext>) => {
    
    return useMutation<UpdateReferralCodeMutation, TError, UpdateReferralCodeMutationVariables, TContext>(
      {
    mutationKey: ['UpdateReferralCode'],
    mutationFn: (variables?: UpdateReferralCodeMutationVariables) => graphqlFetch<UpdateReferralCodeMutation, UpdateReferralCodeMutationVariables>(UpdateReferralCodeDocument, variables)(),
    ...options
  }
    )};

useUpdateReferralCodeMutation.getKey = () => ['UpdateReferralCode'];


useUpdateReferralCodeMutation.fetcher = (variables: UpdateReferralCodeMutationVariables, options?: RequestInit['headers']) => graphqlFetch<UpdateReferralCodeMutation, UpdateReferralCodeMutationVariables>(UpdateReferralCodeDocument, variables, options);

export const DeleteReferralCodeDocument = new TypedDocumentString(`
    mutation DeleteReferralCode($input: DeleteReferralCodeInput!) {
  deleteReferralCode(input: $input) {
    deletedReferralCodeId
  }
}
    `);

export const useDeleteReferralCodeMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<DeleteReferralCodeMutation, TError, DeleteReferralCodeMutationVariables, TContext>) => {
    
    return useMutation<DeleteReferralCodeMutation, TError, DeleteReferralCodeMutationVariables, TContext>(
      {
    mutationKey: ['DeleteReferralCode'],
    mutationFn: (variables?: DeleteReferralCodeMutationVariables) => graphqlFetch<DeleteReferralCodeMutation, DeleteReferralCodeMutationVariables>(DeleteReferralCodeDocument, variables)(),
    ...options
  }
    )};

useDeleteReferralCodeMutation.getKey = () => ['DeleteReferralCode'];


useDeleteReferralCodeMutation.fetcher = (variables: DeleteReferralCodeMutationVariables, options?: RequestInit['headers']) => graphqlFetch<DeleteReferralCodeMutation, DeleteReferralCodeMutationVariables>(DeleteReferralCodeDocument, variables, options);

export const PartnerStatementsDocument = new TypedDocumentString(`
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
    `);

export const usePartnerStatementsQuery = <
      TData = PartnerStatementsQuery,
      TError = unknown
    >(
      variables: PartnerStatementsQueryVariables,
      options?: Omit<UseQueryOptions<PartnerStatementsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<PartnerStatementsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<PartnerStatementsQuery, TError, TData>(
      {
    queryKey: ['PartnerStatements', variables],
    queryFn: graphqlFetch<PartnerStatementsQuery, PartnerStatementsQueryVariables>(PartnerStatementsDocument, variables),
    ...options
  }
    )};

usePartnerStatementsQuery.getKey = (variables: PartnerStatementsQueryVariables) => ['PartnerStatements', variables];

export const useSuspensePartnerStatementsQuery = <
      TData = PartnerStatementsQuery,
      TError = unknown
    >(
      variables: PartnerStatementsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<PartnerStatementsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<PartnerStatementsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<PartnerStatementsQuery, TError, TData>(
      {
    queryKey: ['PartnerStatements', variables],
    queryFn: graphqlFetch<PartnerStatementsQuery, PartnerStatementsQueryVariables>(PartnerStatementsDocument, variables),
    ...options
  }
    )};

useSuspensePartnerStatementsQuery.getKey = (variables: PartnerStatementsQueryVariables) => ['PartnerStatements', variables];

export const useInfinitePartnerStatementsQuery = <
      TData = InfiniteData<PartnerStatementsQuery>,
      TError = unknown
    >(
      variables: PartnerStatementsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<PartnerStatementsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<PartnerStatementsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<PartnerStatementsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerStatements.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerStatementsQuery, PartnerStatementsQueryVariables>(PartnerStatementsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfinitePartnerStatementsQuery.getKey = (variables: PartnerStatementsQueryVariables) => ['PartnerStatements.infinite', variables];

export const useSuspenseInfinitePartnerStatementsQuery = <
      TData = InfiniteData<PartnerStatementsQuery>,
      TError = unknown
    >(
      variables: PartnerStatementsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<PartnerStatementsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<PartnerStatementsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<PartnerStatementsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerStatements.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerStatementsQuery, PartnerStatementsQueryVariables>(PartnerStatementsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfinitePartnerStatementsQuery.getKey = (variables: PartnerStatementsQueryVariables) => ['PartnerStatements.infinite', variables];


usePartnerStatementsQuery.fetcher = (variables: PartnerStatementsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<PartnerStatementsQuery, PartnerStatementsQueryVariables>(PartnerStatementsDocument, variables, options);

export const PartnerConversionsDocument = new TypedDocumentString(`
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
    `);

export const usePartnerConversionsQuery = <
      TData = PartnerConversionsQuery,
      TError = unknown
    >(
      variables: PartnerConversionsQueryVariables,
      options?: Omit<UseQueryOptions<PartnerConversionsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<PartnerConversionsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<PartnerConversionsQuery, TError, TData>(
      {
    queryKey: ['PartnerConversions', variables],
    queryFn: graphqlFetch<PartnerConversionsQuery, PartnerConversionsQueryVariables>(PartnerConversionsDocument, variables),
    ...options
  }
    )};

usePartnerConversionsQuery.getKey = (variables: PartnerConversionsQueryVariables) => ['PartnerConversions', variables];

export const useSuspensePartnerConversionsQuery = <
      TData = PartnerConversionsQuery,
      TError = unknown
    >(
      variables: PartnerConversionsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<PartnerConversionsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<PartnerConversionsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<PartnerConversionsQuery, TError, TData>(
      {
    queryKey: ['PartnerConversions', variables],
    queryFn: graphqlFetch<PartnerConversionsQuery, PartnerConversionsQueryVariables>(PartnerConversionsDocument, variables),
    ...options
  }
    )};

useSuspensePartnerConversionsQuery.getKey = (variables: PartnerConversionsQueryVariables) => ['PartnerConversions', variables];

export const useInfinitePartnerConversionsQuery = <
      TData = InfiniteData<PartnerConversionsQuery>,
      TError = unknown
    >(
      variables: PartnerConversionsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<PartnerConversionsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<PartnerConversionsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<PartnerConversionsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerConversions.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerConversionsQuery, PartnerConversionsQueryVariables>(PartnerConversionsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfinitePartnerConversionsQuery.getKey = (variables: PartnerConversionsQueryVariables) => ['PartnerConversions.infinite', variables];

export const useSuspenseInfinitePartnerConversionsQuery = <
      TData = InfiniteData<PartnerConversionsQuery>,
      TError = unknown
    >(
      variables: PartnerConversionsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<PartnerConversionsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<PartnerConversionsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<PartnerConversionsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerConversions.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerConversionsQuery, PartnerConversionsQueryVariables>(PartnerConversionsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfinitePartnerConversionsQuery.getKey = (variables: PartnerConversionsQueryVariables) => ['PartnerConversions.infinite', variables];


usePartnerConversionsQuery.fetcher = (variables: PartnerConversionsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<PartnerConversionsQuery, PartnerConversionsQueryVariables>(PartnerConversionsDocument, variables, options);

export const PartnerPayoutsDocument = new TypedDocumentString(`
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
    `);

export const usePartnerPayoutsQuery = <
      TData = PartnerPayoutsQuery,
      TError = unknown
    >(
      variables: PartnerPayoutsQueryVariables,
      options?: Omit<UseQueryOptions<PartnerPayoutsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<PartnerPayoutsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<PartnerPayoutsQuery, TError, TData>(
      {
    queryKey: ['PartnerPayouts', variables],
    queryFn: graphqlFetch<PartnerPayoutsQuery, PartnerPayoutsQueryVariables>(PartnerPayoutsDocument, variables),
    ...options
  }
    )};

usePartnerPayoutsQuery.getKey = (variables: PartnerPayoutsQueryVariables) => ['PartnerPayouts', variables];

export const useSuspensePartnerPayoutsQuery = <
      TData = PartnerPayoutsQuery,
      TError = unknown
    >(
      variables: PartnerPayoutsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<PartnerPayoutsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<PartnerPayoutsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<PartnerPayoutsQuery, TError, TData>(
      {
    queryKey: ['PartnerPayouts', variables],
    queryFn: graphqlFetch<PartnerPayoutsQuery, PartnerPayoutsQueryVariables>(PartnerPayoutsDocument, variables),
    ...options
  }
    )};

useSuspensePartnerPayoutsQuery.getKey = (variables: PartnerPayoutsQueryVariables) => ['PartnerPayouts', variables];

export const useInfinitePartnerPayoutsQuery = <
      TData = InfiniteData<PartnerPayoutsQuery>,
      TError = unknown
    >(
      variables: PartnerPayoutsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<PartnerPayoutsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<PartnerPayoutsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<PartnerPayoutsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerPayouts.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerPayoutsQuery, PartnerPayoutsQueryVariables>(PartnerPayoutsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfinitePartnerPayoutsQuery.getKey = (variables: PartnerPayoutsQueryVariables) => ['PartnerPayouts.infinite', variables];

export const useSuspenseInfinitePartnerPayoutsQuery = <
      TData = InfiniteData<PartnerPayoutsQuery>,
      TError = unknown
    >(
      variables: PartnerPayoutsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<PartnerPayoutsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<PartnerPayoutsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<PartnerPayoutsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerPayouts.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerPayoutsQuery, PartnerPayoutsQueryVariables>(PartnerPayoutsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfinitePartnerPayoutsQuery.getKey = (variables: PartnerPayoutsQueryVariables) => ['PartnerPayouts.infinite', variables];


usePartnerPayoutsQuery.fetcher = (variables: PartnerPayoutsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<PartnerPayoutsQuery, PartnerPayoutsQueryVariables>(PartnerPayoutsDocument, variables, options);

export const PartnerNonCashItemsDocument = new TypedDocumentString(`
    query PartnerNonCashItems($partnerId: UUID!) {
  partnerNonCashItems(condition: { partnerId: $partnerId }) {
    nodes {
      ...PartnerNonCashItemFields
    }
  }
}
    fragment PartnerNonCashItemFields on PartnerNonCashItem {
  rowId
  kind
  description
  retailValue
  givenOn
  note
}`);

export const usePartnerNonCashItemsQuery = <
      TData = PartnerNonCashItemsQuery,
      TError = unknown
    >(
      variables: PartnerNonCashItemsQueryVariables,
      options?: Omit<UseQueryOptions<PartnerNonCashItemsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<PartnerNonCashItemsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<PartnerNonCashItemsQuery, TError, TData>(
      {
    queryKey: ['PartnerNonCashItems', variables],
    queryFn: graphqlFetch<PartnerNonCashItemsQuery, PartnerNonCashItemsQueryVariables>(PartnerNonCashItemsDocument, variables),
    ...options
  }
    )};

usePartnerNonCashItemsQuery.getKey = (variables: PartnerNonCashItemsQueryVariables) => ['PartnerNonCashItems', variables];

export const useSuspensePartnerNonCashItemsQuery = <
      TData = PartnerNonCashItemsQuery,
      TError = unknown
    >(
      variables: PartnerNonCashItemsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<PartnerNonCashItemsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<PartnerNonCashItemsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<PartnerNonCashItemsQuery, TError, TData>(
      {
    queryKey: ['PartnerNonCashItems', variables],
    queryFn: graphqlFetch<PartnerNonCashItemsQuery, PartnerNonCashItemsQueryVariables>(PartnerNonCashItemsDocument, variables),
    ...options
  }
    )};

useSuspensePartnerNonCashItemsQuery.getKey = (variables: PartnerNonCashItemsQueryVariables) => ['PartnerNonCashItems', variables];

export const useInfinitePartnerNonCashItemsQuery = <
      TData = InfiniteData<PartnerNonCashItemsQuery>,
      TError = unknown
    >(
      variables: PartnerNonCashItemsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<PartnerNonCashItemsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<PartnerNonCashItemsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<PartnerNonCashItemsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerNonCashItems.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerNonCashItemsQuery, PartnerNonCashItemsQueryVariables>(PartnerNonCashItemsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfinitePartnerNonCashItemsQuery.getKey = (variables: PartnerNonCashItemsQueryVariables) => ['PartnerNonCashItems.infinite', variables];

export const useSuspenseInfinitePartnerNonCashItemsQuery = <
      TData = InfiniteData<PartnerNonCashItemsQuery>,
      TError = unknown
    >(
      variables: PartnerNonCashItemsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<PartnerNonCashItemsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<PartnerNonCashItemsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<PartnerNonCashItemsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerNonCashItems.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerNonCashItemsQuery, PartnerNonCashItemsQueryVariables>(PartnerNonCashItemsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfinitePartnerNonCashItemsQuery.getKey = (variables: PartnerNonCashItemsQueryVariables) => ['PartnerNonCashItems.infinite', variables];


usePartnerNonCashItemsQuery.fetcher = (variables: PartnerNonCashItemsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<PartnerNonCashItemsQuery, PartnerNonCashItemsQueryVariables>(PartnerNonCashItemsDocument, variables, options);

export const CreatePartnerNonCashItemDocument = new TypedDocumentString(`
    mutation CreatePartnerNonCashItem($input: CreatePartnerNonCashItemInput!) {
  createPartnerNonCashItem(input: $input) {
    partnerNonCashItem {
      ...PartnerNonCashItemFields
    }
  }
}
    fragment PartnerNonCashItemFields on PartnerNonCashItem {
  rowId
  kind
  description
  retailValue
  givenOn
  note
}`);

export const useCreatePartnerNonCashItemMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreatePartnerNonCashItemMutation, TError, CreatePartnerNonCashItemMutationVariables, TContext>) => {
    
    return useMutation<CreatePartnerNonCashItemMutation, TError, CreatePartnerNonCashItemMutationVariables, TContext>(
      {
    mutationKey: ['CreatePartnerNonCashItem'],
    mutationFn: (variables?: CreatePartnerNonCashItemMutationVariables) => graphqlFetch<CreatePartnerNonCashItemMutation, CreatePartnerNonCashItemMutationVariables>(CreatePartnerNonCashItemDocument, variables)(),
    ...options
  }
    )};

useCreatePartnerNonCashItemMutation.getKey = () => ['CreatePartnerNonCashItem'];


useCreatePartnerNonCashItemMutation.fetcher = (variables: CreatePartnerNonCashItemMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreatePartnerNonCashItemMutation, CreatePartnerNonCashItemMutationVariables>(CreatePartnerNonCashItemDocument, variables, options);

export const UpdatePartnerNonCashItemDocument = new TypedDocumentString(`
    mutation UpdatePartnerNonCashItem($input: UpdatePartnerNonCashItemInput!) {
  updatePartnerNonCashItem(input: $input) {
    partnerNonCashItem {
      ...PartnerNonCashItemFields
    }
  }
}
    fragment PartnerNonCashItemFields on PartnerNonCashItem {
  rowId
  kind
  description
  retailValue
  givenOn
  note
}`);

export const useUpdatePartnerNonCashItemMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<UpdatePartnerNonCashItemMutation, TError, UpdatePartnerNonCashItemMutationVariables, TContext>) => {
    
    return useMutation<UpdatePartnerNonCashItemMutation, TError, UpdatePartnerNonCashItemMutationVariables, TContext>(
      {
    mutationKey: ['UpdatePartnerNonCashItem'],
    mutationFn: (variables?: UpdatePartnerNonCashItemMutationVariables) => graphqlFetch<UpdatePartnerNonCashItemMutation, UpdatePartnerNonCashItemMutationVariables>(UpdatePartnerNonCashItemDocument, variables)(),
    ...options
  }
    )};

useUpdatePartnerNonCashItemMutation.getKey = () => ['UpdatePartnerNonCashItem'];


useUpdatePartnerNonCashItemMutation.fetcher = (variables: UpdatePartnerNonCashItemMutationVariables, options?: RequestInit['headers']) => graphqlFetch<UpdatePartnerNonCashItemMutation, UpdatePartnerNonCashItemMutationVariables>(UpdatePartnerNonCashItemDocument, variables, options);

export const DeletePartnerNonCashItemDocument = new TypedDocumentString(`
    mutation DeletePartnerNonCashItem($input: DeletePartnerNonCashItemInput!) {
  deletePartnerNonCashItem(input: $input) {
    deletedPartnerNonCashItemId
  }
}
    `);

export const useDeletePartnerNonCashItemMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<DeletePartnerNonCashItemMutation, TError, DeletePartnerNonCashItemMutationVariables, TContext>) => {
    
    return useMutation<DeletePartnerNonCashItemMutation, TError, DeletePartnerNonCashItemMutationVariables, TContext>(
      {
    mutationKey: ['DeletePartnerNonCashItem'],
    mutationFn: (variables?: DeletePartnerNonCashItemMutationVariables) => graphqlFetch<DeletePartnerNonCashItemMutation, DeletePartnerNonCashItemMutationVariables>(DeletePartnerNonCashItemDocument, variables)(),
    ...options
  }
    )};

useDeletePartnerNonCashItemMutation.getKey = () => ['DeletePartnerNonCashItem'];


useDeletePartnerNonCashItemMutation.fetcher = (variables: DeletePartnerNonCashItemMutationVariables, options?: RequestInit['headers']) => graphqlFetch<DeletePartnerNonCashItemMutation, DeletePartnerNonCashItemMutationVariables>(DeletePartnerNonCashItemDocument, variables, options);

export const ImportEtsyPartnerOrdersDocument = new TypedDocumentString(`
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
    `);

export const useImportEtsyPartnerOrdersMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<ImportEtsyPartnerOrdersMutation, TError, ImportEtsyPartnerOrdersMutationVariables, TContext>) => {
    
    return useMutation<ImportEtsyPartnerOrdersMutation, TError, ImportEtsyPartnerOrdersMutationVariables, TContext>(
      {
    mutationKey: ['ImportEtsyPartnerOrders'],
    mutationFn: (variables?: ImportEtsyPartnerOrdersMutationVariables) => graphqlFetch<ImportEtsyPartnerOrdersMutation, ImportEtsyPartnerOrdersMutationVariables>(ImportEtsyPartnerOrdersDocument, variables)(),
    ...options
  }
    )};

useImportEtsyPartnerOrdersMutation.getKey = () => ['ImportEtsyPartnerOrders'];


useImportEtsyPartnerOrdersMutation.fetcher = (variables: ImportEtsyPartnerOrdersMutationVariables, options?: RequestInit['headers']) => graphqlFetch<ImportEtsyPartnerOrdersMutation, ImportEtsyPartnerOrdersMutationVariables>(ImportEtsyPartnerOrdersDocument, variables, options);

export const ReviewConversionsDocument = new TypedDocumentString(`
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
    `);

export const useReviewConversionsQuery = <
      TData = ReviewConversionsQuery,
      TError = unknown
    >(
      variables: ReviewConversionsQueryVariables,
      options?: Omit<UseQueryOptions<ReviewConversionsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<ReviewConversionsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<ReviewConversionsQuery, TError, TData>(
      {
    queryKey: ['ReviewConversions', variables],
    queryFn: graphqlFetch<ReviewConversionsQuery, ReviewConversionsQueryVariables>(ReviewConversionsDocument, variables),
    ...options
  }
    )};

useReviewConversionsQuery.getKey = (variables: ReviewConversionsQueryVariables) => ['ReviewConversions', variables];

export const useSuspenseReviewConversionsQuery = <
      TData = ReviewConversionsQuery,
      TError = unknown
    >(
      variables: ReviewConversionsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<ReviewConversionsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<ReviewConversionsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<ReviewConversionsQuery, TError, TData>(
      {
    queryKey: ['ReviewConversions', variables],
    queryFn: graphqlFetch<ReviewConversionsQuery, ReviewConversionsQueryVariables>(ReviewConversionsDocument, variables),
    ...options
  }
    )};

useSuspenseReviewConversionsQuery.getKey = (variables: ReviewConversionsQueryVariables) => ['ReviewConversions', variables];

export const useInfiniteReviewConversionsQuery = <
      TData = InfiniteData<ReviewConversionsQuery>,
      TError = unknown
    >(
      variables: ReviewConversionsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<ReviewConversionsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<ReviewConversionsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<ReviewConversionsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['ReviewConversions.infinite', variables],
      queryFn: (metaData) => graphqlFetch<ReviewConversionsQuery, ReviewConversionsQueryVariables>(ReviewConversionsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteReviewConversionsQuery.getKey = (variables: ReviewConversionsQueryVariables) => ['ReviewConversions.infinite', variables];

export const useSuspenseInfiniteReviewConversionsQuery = <
      TData = InfiniteData<ReviewConversionsQuery>,
      TError = unknown
    >(
      variables: ReviewConversionsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<ReviewConversionsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<ReviewConversionsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<ReviewConversionsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['ReviewConversions.infinite', variables],
      queryFn: (metaData) => graphqlFetch<ReviewConversionsQuery, ReviewConversionsQueryVariables>(ReviewConversionsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteReviewConversionsQuery.getKey = (variables: ReviewConversionsQueryVariables) => ['ReviewConversions.infinite', variables];


useReviewConversionsQuery.fetcher = (variables: ReviewConversionsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<ReviewConversionsQuery, ReviewConversionsQueryVariables>(ReviewConversionsDocument, variables, options);

export const ResolvePartnerConversionDocument = new TypedDocumentString(`
    mutation ResolvePartnerConversion($input: ResolvePartnerConversionInput!) {
  resolvePartnerConversion(input: $input) {
    conversion {
      rowId
      state
    }
  }
}
    `);

export const useResolvePartnerConversionMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<ResolvePartnerConversionMutation, TError, ResolvePartnerConversionMutationVariables, TContext>) => {
    
    return useMutation<ResolvePartnerConversionMutation, TError, ResolvePartnerConversionMutationVariables, TContext>(
      {
    mutationKey: ['ResolvePartnerConversion'],
    mutationFn: (variables?: ResolvePartnerConversionMutationVariables) => graphqlFetch<ResolvePartnerConversionMutation, ResolvePartnerConversionMutationVariables>(ResolvePartnerConversionDocument, variables)(),
    ...options
  }
    )};

useResolvePartnerConversionMutation.getKey = () => ['ResolvePartnerConversion'];


useResolvePartnerConversionMutation.fetcher = (variables: ResolvePartnerConversionMutationVariables, options?: RequestInit['headers']) => graphqlFetch<ResolvePartnerConversionMutation, ResolvePartnerConversionMutationVariables>(ResolvePartnerConversionDocument, variables, options);

export const StatusCommissionsDocument = new TypedDocumentString(`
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
    `);

export const useStatusCommissionsQuery = <
      TData = StatusCommissionsQuery,
      TError = unknown
    >(
      variables: StatusCommissionsQueryVariables,
      options?: Omit<UseQueryOptions<StatusCommissionsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<StatusCommissionsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<StatusCommissionsQuery, TError, TData>(
      {
    queryKey: ['StatusCommissions', variables],
    queryFn: graphqlFetch<StatusCommissionsQuery, StatusCommissionsQueryVariables>(StatusCommissionsDocument, variables),
    ...options
  }
    )};

useStatusCommissionsQuery.getKey = (variables: StatusCommissionsQueryVariables) => ['StatusCommissions', variables];

export const useSuspenseStatusCommissionsQuery = <
      TData = StatusCommissionsQuery,
      TError = unknown
    >(
      variables: StatusCommissionsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<StatusCommissionsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<StatusCommissionsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<StatusCommissionsQuery, TError, TData>(
      {
    queryKey: ['StatusCommissions', variables],
    queryFn: graphqlFetch<StatusCommissionsQuery, StatusCommissionsQueryVariables>(StatusCommissionsDocument, variables),
    ...options
  }
    )};

useSuspenseStatusCommissionsQuery.getKey = (variables: StatusCommissionsQueryVariables) => ['StatusCommissions', variables];

export const useInfiniteStatusCommissionsQuery = <
      TData = InfiniteData<StatusCommissionsQuery>,
      TError = unknown
    >(
      variables: StatusCommissionsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<StatusCommissionsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<StatusCommissionsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<StatusCommissionsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['StatusCommissions.infinite', variables],
      queryFn: (metaData) => graphqlFetch<StatusCommissionsQuery, StatusCommissionsQueryVariables>(StatusCommissionsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteStatusCommissionsQuery.getKey = (variables: StatusCommissionsQueryVariables) => ['StatusCommissions.infinite', variables];

export const useSuspenseInfiniteStatusCommissionsQuery = <
      TData = InfiniteData<StatusCommissionsQuery>,
      TError = unknown
    >(
      variables: StatusCommissionsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<StatusCommissionsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<StatusCommissionsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<StatusCommissionsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['StatusCommissions.infinite', variables],
      queryFn: (metaData) => graphqlFetch<StatusCommissionsQuery, StatusCommissionsQueryVariables>(StatusCommissionsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteStatusCommissionsQuery.getKey = (variables: StatusCommissionsQueryVariables) => ['StatusCommissions.infinite', variables];


useStatusCommissionsQuery.fetcher = (variables: StatusCommissionsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<StatusCommissionsQuery, StatusCommissionsQueryVariables>(StatusCommissionsDocument, variables, options);

export const ApprovePartnerCommissionsDocument = new TypedDocumentString(`
    mutation ApprovePartnerCommissions($input: ApprovePartnerCommissionsInput!) {
  approvePartnerCommissions(input: $input) {
    approvedCount
    approvedAmount
  }
}
    `);

export const useApprovePartnerCommissionsMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<ApprovePartnerCommissionsMutation, TError, ApprovePartnerCommissionsMutationVariables, TContext>) => {
    
    return useMutation<ApprovePartnerCommissionsMutation, TError, ApprovePartnerCommissionsMutationVariables, TContext>(
      {
    mutationKey: ['ApprovePartnerCommissions'],
    mutationFn: (variables?: ApprovePartnerCommissionsMutationVariables) => graphqlFetch<ApprovePartnerCommissionsMutation, ApprovePartnerCommissionsMutationVariables>(ApprovePartnerCommissionsDocument, variables)(),
    ...options
  }
    )};

useApprovePartnerCommissionsMutation.getKey = () => ['ApprovePartnerCommissions'];


useApprovePartnerCommissionsMutation.fetcher = (variables: ApprovePartnerCommissionsMutationVariables, options?: RequestInit['headers']) => graphqlFetch<ApprovePartnerCommissionsMutation, ApprovePartnerCommissionsMutationVariables>(ApprovePartnerCommissionsDocument, variables, options);

export const WorkspacePayoutsDocument = new TypedDocumentString(`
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
    `);

export const useWorkspacePayoutsQuery = <
      TData = WorkspacePayoutsQuery,
      TError = unknown
    >(
      variables: WorkspacePayoutsQueryVariables,
      options?: Omit<UseQueryOptions<WorkspacePayoutsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<WorkspacePayoutsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<WorkspacePayoutsQuery, TError, TData>(
      {
    queryKey: ['WorkspacePayouts', variables],
    queryFn: graphqlFetch<WorkspacePayoutsQuery, WorkspacePayoutsQueryVariables>(WorkspacePayoutsDocument, variables),
    ...options
  }
    )};

useWorkspacePayoutsQuery.getKey = (variables: WorkspacePayoutsQueryVariables) => ['WorkspacePayouts', variables];

export const useSuspenseWorkspacePayoutsQuery = <
      TData = WorkspacePayoutsQuery,
      TError = unknown
    >(
      variables: WorkspacePayoutsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<WorkspacePayoutsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<WorkspacePayoutsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<WorkspacePayoutsQuery, TError, TData>(
      {
    queryKey: ['WorkspacePayouts', variables],
    queryFn: graphqlFetch<WorkspacePayoutsQuery, WorkspacePayoutsQueryVariables>(WorkspacePayoutsDocument, variables),
    ...options
  }
    )};

useSuspenseWorkspacePayoutsQuery.getKey = (variables: WorkspacePayoutsQueryVariables) => ['WorkspacePayouts', variables];

export const useInfiniteWorkspacePayoutsQuery = <
      TData = InfiniteData<WorkspacePayoutsQuery>,
      TError = unknown
    >(
      variables: WorkspacePayoutsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<WorkspacePayoutsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<WorkspacePayoutsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<WorkspacePayoutsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['WorkspacePayouts.infinite', variables],
      queryFn: (metaData) => graphqlFetch<WorkspacePayoutsQuery, WorkspacePayoutsQueryVariables>(WorkspacePayoutsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteWorkspacePayoutsQuery.getKey = (variables: WorkspacePayoutsQueryVariables) => ['WorkspacePayouts.infinite', variables];

export const useSuspenseInfiniteWorkspacePayoutsQuery = <
      TData = InfiniteData<WorkspacePayoutsQuery>,
      TError = unknown
    >(
      variables: WorkspacePayoutsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<WorkspacePayoutsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<WorkspacePayoutsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<WorkspacePayoutsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['WorkspacePayouts.infinite', variables],
      queryFn: (metaData) => graphqlFetch<WorkspacePayoutsQuery, WorkspacePayoutsQueryVariables>(WorkspacePayoutsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteWorkspacePayoutsQuery.getKey = (variables: WorkspacePayoutsQueryVariables) => ['WorkspacePayouts.infinite', variables];


useWorkspacePayoutsQuery.fetcher = (variables: WorkspacePayoutsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<WorkspacePayoutsQuery, WorkspacePayoutsQueryVariables>(WorkspacePayoutsDocument, variables, options);

export const RecordPartnerPayoutDocument = new TypedDocumentString(`
    mutation RecordPartnerPayout($input: RecordPartnerPayoutInput!) {
  recordPartnerPayout(input: $input) {
    payout {
      rowId
      amount
    }
  }
}
    `);

export const useRecordPartnerPayoutMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<RecordPartnerPayoutMutation, TError, RecordPartnerPayoutMutationVariables, TContext>) => {
    
    return useMutation<RecordPartnerPayoutMutation, TError, RecordPartnerPayoutMutationVariables, TContext>(
      {
    mutationKey: ['RecordPartnerPayout'],
    mutationFn: (variables?: RecordPartnerPayoutMutationVariables) => graphqlFetch<RecordPartnerPayoutMutation, RecordPartnerPayoutMutationVariables>(RecordPartnerPayoutDocument, variables)(),
    ...options
  }
    )};

useRecordPartnerPayoutMutation.getKey = () => ['RecordPartnerPayout'];


useRecordPartnerPayoutMutation.fetcher = (variables: RecordPartnerPayoutMutationVariables, options?: RequestInit['headers']) => graphqlFetch<RecordPartnerPayoutMutation, RecordPartnerPayoutMutationVariables>(RecordPartnerPayoutDocument, variables, options);

export const SendPartnerOnboardingDocument = new TypedDocumentString(`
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
    `);

export const useSendPartnerOnboardingMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<SendPartnerOnboardingMutation, TError, SendPartnerOnboardingMutationVariables, TContext>) => {
    
    return useMutation<SendPartnerOnboardingMutation, TError, SendPartnerOnboardingMutationVariables, TContext>(
      {
    mutationKey: ['SendPartnerOnboarding'],
    mutationFn: (variables?: SendPartnerOnboardingMutationVariables) => graphqlFetch<SendPartnerOnboardingMutation, SendPartnerOnboardingMutationVariables>(SendPartnerOnboardingDocument, variables)(),
    ...options
  }
    )};

useSendPartnerOnboardingMutation.getKey = () => ['SendPartnerOnboarding'];


useSendPartnerOnboardingMutation.fetcher = (variables: SendPartnerOnboardingMutationVariables, options?: RequestInit['headers']) => graphqlFetch<SendPartnerOnboardingMutation, SendPartnerOnboardingMutationVariables>(SendPartnerOnboardingDocument, variables, options);

export const ResendPartnerStatementDocument = new TypedDocumentString(`
    mutation ResendPartnerStatement($input: ResendPartnerStatementInput!) {
  resendPartnerStatement(input: $input) {
    payout {
      rowId
      statementSentAt
    }
  }
}
    `);

export const useResendPartnerStatementMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<ResendPartnerStatementMutation, TError, ResendPartnerStatementMutationVariables, TContext>) => {
    
    return useMutation<ResendPartnerStatementMutation, TError, ResendPartnerStatementMutationVariables, TContext>(
      {
    mutationKey: ['ResendPartnerStatement'],
    mutationFn: (variables?: ResendPartnerStatementMutationVariables) => graphqlFetch<ResendPartnerStatementMutation, ResendPartnerStatementMutationVariables>(ResendPartnerStatementDocument, variables)(),
    ...options
  }
    )};

useResendPartnerStatementMutation.getKey = () => ['ResendPartnerStatement'];


useResendPartnerStatementMutation.fetcher = (variables: ResendPartnerStatementMutationVariables, options?: RequestInit['headers']) => graphqlFetch<ResendPartnerStatementMutation, ResendPartnerStatementMutationVariables>(ResendPartnerStatementDocument, variables, options);

export const VoidPartnerPayoutDocument = new TypedDocumentString(`
    mutation VoidPartnerPayout($input: VoidPartnerPayoutInput!) {
  voidPartnerPayout(input: $input) {
    payout {
      rowId
      voidedAt
    }
  }
}
    `);

export const useVoidPartnerPayoutMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<VoidPartnerPayoutMutation, TError, VoidPartnerPayoutMutationVariables, TContext>) => {
    
    return useMutation<VoidPartnerPayoutMutation, TError, VoidPartnerPayoutMutationVariables, TContext>(
      {
    mutationKey: ['VoidPartnerPayout'],
    mutationFn: (variables?: VoidPartnerPayoutMutationVariables) => graphqlFetch<VoidPartnerPayoutMutation, VoidPartnerPayoutMutationVariables>(VoidPartnerPayoutDocument, variables)(),
    ...options
  }
    )};

useVoidPartnerPayoutMutation.getKey = () => ['VoidPartnerPayout'];


useVoidPartnerPayoutMutation.fetcher = (variables: VoidPartnerPayoutMutationVariables, options?: RequestInit['headers']) => graphqlFetch<VoidPartnerPayoutMutation, VoidPartnerPayoutMutationVariables>(VoidPartnerPayoutDocument, variables, options);

export const ReversePartnerCommissionDocument = new TypedDocumentString(`
    mutation ReversePartnerCommission($input: ReversePartnerCommissionInput!) {
  reversePartnerCommission(input: $input) {
    commission {
      rowId
      status
    }
  }
}
    `);

export const useReversePartnerCommissionMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<ReversePartnerCommissionMutation, TError, ReversePartnerCommissionMutationVariables, TContext>) => {
    
    return useMutation<ReversePartnerCommissionMutation, TError, ReversePartnerCommissionMutationVariables, TContext>(
      {
    mutationKey: ['ReversePartnerCommission'],
    mutationFn: (variables?: ReversePartnerCommissionMutationVariables) => graphqlFetch<ReversePartnerCommissionMutation, ReversePartnerCommissionMutationVariables>(ReversePartnerCommissionDocument, variables)(),
    ...options
  }
    )};

useReversePartnerCommissionMutation.getKey = () => ['ReversePartnerCommission'];


useReversePartnerCommissionMutation.fetcher = (variables: ReversePartnerCommissionMutationVariables, options?: RequestInit['headers']) => graphqlFetch<ReversePartnerCommissionMutation, ReversePartnerCommissionMutationVariables>(ReversePartnerCommissionDocument, variables, options);

export const PartnerCodeAlertsDocument = new TypedDocumentString(`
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
    `);

export const usePartnerCodeAlertsQuery = <
      TData = PartnerCodeAlertsQuery,
      TError = unknown
    >(
      variables: PartnerCodeAlertsQueryVariables,
      options?: Omit<UseQueryOptions<PartnerCodeAlertsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<PartnerCodeAlertsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<PartnerCodeAlertsQuery, TError, TData>(
      {
    queryKey: ['PartnerCodeAlerts', variables],
    queryFn: graphqlFetch<PartnerCodeAlertsQuery, PartnerCodeAlertsQueryVariables>(PartnerCodeAlertsDocument, variables),
    ...options
  }
    )};

usePartnerCodeAlertsQuery.getKey = (variables: PartnerCodeAlertsQueryVariables) => ['PartnerCodeAlerts', variables];

export const useSuspensePartnerCodeAlertsQuery = <
      TData = PartnerCodeAlertsQuery,
      TError = unknown
    >(
      variables: PartnerCodeAlertsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<PartnerCodeAlertsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<PartnerCodeAlertsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<PartnerCodeAlertsQuery, TError, TData>(
      {
    queryKey: ['PartnerCodeAlerts', variables],
    queryFn: graphqlFetch<PartnerCodeAlertsQuery, PartnerCodeAlertsQueryVariables>(PartnerCodeAlertsDocument, variables),
    ...options
  }
    )};

useSuspensePartnerCodeAlertsQuery.getKey = (variables: PartnerCodeAlertsQueryVariables) => ['PartnerCodeAlerts', variables];

export const useInfinitePartnerCodeAlertsQuery = <
      TData = InfiniteData<PartnerCodeAlertsQuery>,
      TError = unknown
    >(
      variables: PartnerCodeAlertsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<PartnerCodeAlertsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<PartnerCodeAlertsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<PartnerCodeAlertsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerCodeAlerts.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerCodeAlertsQuery, PartnerCodeAlertsQueryVariables>(PartnerCodeAlertsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfinitePartnerCodeAlertsQuery.getKey = (variables: PartnerCodeAlertsQueryVariables) => ['PartnerCodeAlerts.infinite', variables];

export const useSuspenseInfinitePartnerCodeAlertsQuery = <
      TData = InfiniteData<PartnerCodeAlertsQuery>,
      TError = unknown
    >(
      variables: PartnerCodeAlertsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<PartnerCodeAlertsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<PartnerCodeAlertsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<PartnerCodeAlertsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerCodeAlerts.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerCodeAlertsQuery, PartnerCodeAlertsQueryVariables>(PartnerCodeAlertsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfinitePartnerCodeAlertsQuery.getKey = (variables: PartnerCodeAlertsQueryVariables) => ['PartnerCodeAlerts.infinite', variables];


usePartnerCodeAlertsQuery.fetcher = (variables: PartnerCodeAlertsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<PartnerCodeAlertsQuery, PartnerCodeAlertsQueryVariables>(PartnerCodeAlertsDocument, variables, options);

export const PartnerImportStatusDocument = new TypedDocumentString(`
    query PartnerImportStatus($organizationId: String!) {
  partnerImportStatus(organizationId: $organizationId) {
    lastImportAt
    lastImportedOrderOn
    unimportedCouponOrders
  }
}
    `);

export const usePartnerImportStatusQuery = <
      TData = PartnerImportStatusQuery,
      TError = unknown
    >(
      variables: PartnerImportStatusQueryVariables,
      options?: Omit<UseQueryOptions<PartnerImportStatusQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<PartnerImportStatusQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<PartnerImportStatusQuery, TError, TData>(
      {
    queryKey: ['PartnerImportStatus', variables],
    queryFn: graphqlFetch<PartnerImportStatusQuery, PartnerImportStatusQueryVariables>(PartnerImportStatusDocument, variables),
    ...options
  }
    )};

usePartnerImportStatusQuery.getKey = (variables: PartnerImportStatusQueryVariables) => ['PartnerImportStatus', variables];

export const useSuspensePartnerImportStatusQuery = <
      TData = PartnerImportStatusQuery,
      TError = unknown
    >(
      variables: PartnerImportStatusQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<PartnerImportStatusQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<PartnerImportStatusQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<PartnerImportStatusQuery, TError, TData>(
      {
    queryKey: ['PartnerImportStatus', variables],
    queryFn: graphqlFetch<PartnerImportStatusQuery, PartnerImportStatusQueryVariables>(PartnerImportStatusDocument, variables),
    ...options
  }
    )};

useSuspensePartnerImportStatusQuery.getKey = (variables: PartnerImportStatusQueryVariables) => ['PartnerImportStatus', variables];

export const useInfinitePartnerImportStatusQuery = <
      TData = InfiniteData<PartnerImportStatusQuery>,
      TError = unknown
    >(
      variables: PartnerImportStatusQueryVariables,
      options: Omit<UseInfiniteQueryOptions<PartnerImportStatusQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<PartnerImportStatusQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<PartnerImportStatusQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerImportStatus.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerImportStatusQuery, PartnerImportStatusQueryVariables>(PartnerImportStatusDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfinitePartnerImportStatusQuery.getKey = (variables: PartnerImportStatusQueryVariables) => ['PartnerImportStatus.infinite', variables];

export const useSuspenseInfinitePartnerImportStatusQuery = <
      TData = InfiniteData<PartnerImportStatusQuery>,
      TError = unknown
    >(
      variables: PartnerImportStatusQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<PartnerImportStatusQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<PartnerImportStatusQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<PartnerImportStatusQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerImportStatus.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerImportStatusQuery, PartnerImportStatusQueryVariables>(PartnerImportStatusDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfinitePartnerImportStatusQuery.getKey = (variables: PartnerImportStatusQueryVariables) => ['PartnerImportStatus.infinite', variables];


usePartnerImportStatusQuery.fetcher = (variables: PartnerImportStatusQueryVariables, options?: RequestInit['headers']) => graphqlFetch<PartnerImportStatusQuery, PartnerImportStatusQueryVariables>(PartnerImportStatusDocument, variables, options);

export const PartnerApplicationsDocument = new TypedDocumentString(`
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
}`);

export const usePartnerApplicationsQuery = <
      TData = PartnerApplicationsQuery,
      TError = unknown
    >(
      variables: PartnerApplicationsQueryVariables,
      options?: Omit<UseQueryOptions<PartnerApplicationsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<PartnerApplicationsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<PartnerApplicationsQuery, TError, TData>(
      {
    queryKey: ['PartnerApplications', variables],
    queryFn: graphqlFetch<PartnerApplicationsQuery, PartnerApplicationsQueryVariables>(PartnerApplicationsDocument, variables),
    ...options
  }
    )};

usePartnerApplicationsQuery.getKey = (variables: PartnerApplicationsQueryVariables) => ['PartnerApplications', variables];

export const useSuspensePartnerApplicationsQuery = <
      TData = PartnerApplicationsQuery,
      TError = unknown
    >(
      variables: PartnerApplicationsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<PartnerApplicationsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<PartnerApplicationsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<PartnerApplicationsQuery, TError, TData>(
      {
    queryKey: ['PartnerApplications', variables],
    queryFn: graphqlFetch<PartnerApplicationsQuery, PartnerApplicationsQueryVariables>(PartnerApplicationsDocument, variables),
    ...options
  }
    )};

useSuspensePartnerApplicationsQuery.getKey = (variables: PartnerApplicationsQueryVariables) => ['PartnerApplications', variables];

export const useInfinitePartnerApplicationsQuery = <
      TData = InfiniteData<PartnerApplicationsQuery>,
      TError = unknown
    >(
      variables: PartnerApplicationsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<PartnerApplicationsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<PartnerApplicationsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<PartnerApplicationsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerApplications.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerApplicationsQuery, PartnerApplicationsQueryVariables>(PartnerApplicationsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfinitePartnerApplicationsQuery.getKey = (variables: PartnerApplicationsQueryVariables) => ['PartnerApplications.infinite', variables];

export const useSuspenseInfinitePartnerApplicationsQuery = <
      TData = InfiniteData<PartnerApplicationsQuery>,
      TError = unknown
    >(
      variables: PartnerApplicationsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<PartnerApplicationsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<PartnerApplicationsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<PartnerApplicationsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerApplications.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerApplicationsQuery, PartnerApplicationsQueryVariables>(PartnerApplicationsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfinitePartnerApplicationsQuery.getKey = (variables: PartnerApplicationsQueryVariables) => ['PartnerApplications.infinite', variables];


usePartnerApplicationsQuery.fetcher = (variables: PartnerApplicationsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<PartnerApplicationsQuery, PartnerApplicationsQueryVariables>(PartnerApplicationsDocument, variables, options);

export const InvitePartnerDocument = new TypedDocumentString(`
    mutation InvitePartner($input: InvitePartnerInput!) {
  invitePartner(input: $input) {
    partnerApplication {
      rowId
    }
  }
}
    `);

export const useInvitePartnerMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<InvitePartnerMutation, TError, InvitePartnerMutationVariables, TContext>) => {
    
    return useMutation<InvitePartnerMutation, TError, InvitePartnerMutationVariables, TContext>(
      {
    mutationKey: ['InvitePartner'],
    mutationFn: (variables?: InvitePartnerMutationVariables) => graphqlFetch<InvitePartnerMutation, InvitePartnerMutationVariables>(InvitePartnerDocument, variables)(),
    ...options
  }
    )};

useInvitePartnerMutation.getKey = () => ['InvitePartner'];


useInvitePartnerMutation.fetcher = (variables: InvitePartnerMutationVariables, options?: RequestInit['headers']) => graphqlFetch<InvitePartnerMutation, InvitePartnerMutationVariables>(InvitePartnerDocument, variables, options);

export const ApprovePartnerApplicationDocument = new TypedDocumentString(`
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
    `);

export const useApprovePartnerApplicationMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<ApprovePartnerApplicationMutation, TError, ApprovePartnerApplicationMutationVariables, TContext>) => {
    
    return useMutation<ApprovePartnerApplicationMutation, TError, ApprovePartnerApplicationMutationVariables, TContext>(
      {
    mutationKey: ['ApprovePartnerApplication'],
    mutationFn: (variables?: ApprovePartnerApplicationMutationVariables) => graphqlFetch<ApprovePartnerApplicationMutation, ApprovePartnerApplicationMutationVariables>(ApprovePartnerApplicationDocument, variables)(),
    ...options
  }
    )};

useApprovePartnerApplicationMutation.getKey = () => ['ApprovePartnerApplication'];


useApprovePartnerApplicationMutation.fetcher = (variables: ApprovePartnerApplicationMutationVariables, options?: RequestInit['headers']) => graphqlFetch<ApprovePartnerApplicationMutation, ApprovePartnerApplicationMutationVariables>(ApprovePartnerApplicationDocument, variables, options);

export const DeclinePartnerApplicationDocument = new TypedDocumentString(`
    mutation DeclinePartnerApplication($input: DeclinePartnerApplicationInput!) {
  declinePartnerApplication(input: $input) {
    partnerApplication {
      rowId
      status
    }
  }
}
    `);

export const useDeclinePartnerApplicationMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<DeclinePartnerApplicationMutation, TError, DeclinePartnerApplicationMutationVariables, TContext>) => {
    
    return useMutation<DeclinePartnerApplicationMutation, TError, DeclinePartnerApplicationMutationVariables, TContext>(
      {
    mutationKey: ['DeclinePartnerApplication'],
    mutationFn: (variables?: DeclinePartnerApplicationMutationVariables) => graphqlFetch<DeclinePartnerApplicationMutation, DeclinePartnerApplicationMutationVariables>(DeclinePartnerApplicationDocument, variables)(),
    ...options
  }
    )};

useDeclinePartnerApplicationMutation.getKey = () => ['DeclinePartnerApplication'];


useDeclinePartnerApplicationMutation.fetcher = (variables: DeclinePartnerApplicationMutationVariables, options?: RequestInit['headers']) => graphqlFetch<DeclinePartnerApplicationMutation, DeclinePartnerApplicationMutationVariables>(DeclinePartnerApplicationDocument, variables, options);

export const DeletePartnerApplicationDocument = new TypedDocumentString(`
    mutation DeletePartnerApplication($input: DeletePartnerApplicationInput!) {
  deletePartnerApplication(input: $input) {
    deletedPartnerApplicationId
  }
}
    `);

export const useDeletePartnerApplicationMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<DeletePartnerApplicationMutation, TError, DeletePartnerApplicationMutationVariables, TContext>) => {
    
    return useMutation<DeletePartnerApplicationMutation, TError, DeletePartnerApplicationMutationVariables, TContext>(
      {
    mutationKey: ['DeletePartnerApplication'],
    mutationFn: (variables?: DeletePartnerApplicationMutationVariables) => graphqlFetch<DeletePartnerApplicationMutation, DeletePartnerApplicationMutationVariables>(DeletePartnerApplicationDocument, variables)(),
    ...options
  }
    )};

useDeletePartnerApplicationMutation.getKey = () => ['DeletePartnerApplication'];


useDeletePartnerApplicationMutation.fetcher = (variables: DeletePartnerApplicationMutationVariables, options?: RequestInit['headers']) => graphqlFetch<DeletePartnerApplicationMutation, DeletePartnerApplicationMutationVariables>(DeletePartnerApplicationDocument, variables, options);

export const DefaultPartnerWelcomeDocument = new TypedDocumentString(`
    query DefaultPartnerWelcome {
  defaultPartnerWelcome {
    subject
    message
    blanks
  }
}
    `);

export const useDefaultPartnerWelcomeQuery = <
      TData = DefaultPartnerWelcomeQuery,
      TError = unknown
    >(
      variables?: DefaultPartnerWelcomeQueryVariables,
      options?: Omit<UseQueryOptions<DefaultPartnerWelcomeQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<DefaultPartnerWelcomeQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<DefaultPartnerWelcomeQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['DefaultPartnerWelcome'] : ['DefaultPartnerWelcome', variables],
    queryFn: graphqlFetch<DefaultPartnerWelcomeQuery, DefaultPartnerWelcomeQueryVariables>(DefaultPartnerWelcomeDocument, variables),
    ...options
  }
    )};

useDefaultPartnerWelcomeQuery.getKey = (variables?: DefaultPartnerWelcomeQueryVariables) => variables === undefined ? ['DefaultPartnerWelcome'] : ['DefaultPartnerWelcome', variables];

export const useSuspenseDefaultPartnerWelcomeQuery = <
      TData = DefaultPartnerWelcomeQuery,
      TError = unknown
    >(
      variables?: DefaultPartnerWelcomeQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<DefaultPartnerWelcomeQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<DefaultPartnerWelcomeQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<DefaultPartnerWelcomeQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['DefaultPartnerWelcome'] : ['DefaultPartnerWelcome', variables],
    queryFn: graphqlFetch<DefaultPartnerWelcomeQuery, DefaultPartnerWelcomeQueryVariables>(DefaultPartnerWelcomeDocument, variables),
    ...options
  }
    )};

useSuspenseDefaultPartnerWelcomeQuery.getKey = (variables?: DefaultPartnerWelcomeQueryVariables) => variables === undefined ? ['DefaultPartnerWelcome'] : ['DefaultPartnerWelcome', variables];

export const useInfiniteDefaultPartnerWelcomeQuery = <
      TData = InfiniteData<DefaultPartnerWelcomeQuery>,
      TError = unknown
    >(
      variables: DefaultPartnerWelcomeQueryVariables,
      options: Omit<UseInfiniteQueryOptions<DefaultPartnerWelcomeQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<DefaultPartnerWelcomeQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<DefaultPartnerWelcomeQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? variables === undefined ? ['DefaultPartnerWelcome.infinite'] : ['DefaultPartnerWelcome.infinite', variables],
      queryFn: (metaData) => graphqlFetch<DefaultPartnerWelcomeQuery, DefaultPartnerWelcomeQueryVariables>(DefaultPartnerWelcomeDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteDefaultPartnerWelcomeQuery.getKey = (variables?: DefaultPartnerWelcomeQueryVariables) => variables === undefined ? ['DefaultPartnerWelcome.infinite'] : ['DefaultPartnerWelcome.infinite', variables];

export const useSuspenseInfiniteDefaultPartnerWelcomeQuery = <
      TData = InfiniteData<DefaultPartnerWelcomeQuery>,
      TError = unknown
    >(
      variables: DefaultPartnerWelcomeQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<DefaultPartnerWelcomeQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<DefaultPartnerWelcomeQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<DefaultPartnerWelcomeQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? variables === undefined ? ['DefaultPartnerWelcome.infinite'] : ['DefaultPartnerWelcome.infinite', variables],
      queryFn: (metaData) => graphqlFetch<DefaultPartnerWelcomeQuery, DefaultPartnerWelcomeQueryVariables>(DefaultPartnerWelcomeDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteDefaultPartnerWelcomeQuery.getKey = (variables?: DefaultPartnerWelcomeQueryVariables) => variables === undefined ? ['DefaultPartnerWelcome.infinite'] : ['DefaultPartnerWelcome.infinite', variables];


useDefaultPartnerWelcomeQuery.fetcher = (variables?: DefaultPartnerWelcomeQueryVariables, options?: RequestInit['headers']) => graphqlFetch<DefaultPartnerWelcomeQuery, DefaultPartnerWelcomeQueryVariables>(DefaultPartnerWelcomeDocument, variables, options);

export const DispatchPartnerDocument = new TypedDocumentString(`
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
    fragment PartnerDispatchFields on PartnerDispatch {
  status
  code
  welcomeSent
  onboardingSent
}`);

export const useDispatchPartnerMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<DispatchPartnerMutation, TError, DispatchPartnerMutationVariables, TContext>) => {
    
    return useMutation<DispatchPartnerMutation, TError, DispatchPartnerMutationVariables, TContext>(
      {
    mutationKey: ['DispatchPartner'],
    mutationFn: (variables?: DispatchPartnerMutationVariables) => graphqlFetch<DispatchPartnerMutation, DispatchPartnerMutationVariables>(DispatchPartnerDocument, variables)(),
    ...options
  }
    )};

useDispatchPartnerMutation.getKey = () => ['DispatchPartner'];


useDispatchPartnerMutation.fetcher = (variables: DispatchPartnerMutationVariables, options?: RequestInit['headers']) => graphqlFetch<DispatchPartnerMutation, DispatchPartnerMutationVariables>(DispatchPartnerDocument, variables, options);

export const ConfirmEtsyCouponDocument = new TypedDocumentString(`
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
    fragment PartnerDispatchFields on PartnerDispatch {
  status
  code
  welcomeSent
  onboardingSent
}`);

export const useConfirmEtsyCouponMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<ConfirmEtsyCouponMutation, TError, ConfirmEtsyCouponMutationVariables, TContext>) => {
    
    return useMutation<ConfirmEtsyCouponMutation, TError, ConfirmEtsyCouponMutationVariables, TContext>(
      {
    mutationKey: ['ConfirmEtsyCoupon'],
    mutationFn: (variables?: ConfirmEtsyCouponMutationVariables) => graphqlFetch<ConfirmEtsyCouponMutation, ConfirmEtsyCouponMutationVariables>(ConfirmEtsyCouponDocument, variables)(),
    ...options
  }
    )};

useConfirmEtsyCouponMutation.getKey = () => ['ConfirmEtsyCoupon'];


useConfirmEtsyCouponMutation.fetcher = (variables: ConfirmEtsyCouponMutationVariables, options?: RequestInit['headers']) => graphqlFetch<ConfirmEtsyCouponMutation, ConfirmEtsyCouponMutationVariables>(ConfirmEtsyCouponDocument, variables, options);

export const PreparePartnerInviteDocument = new TypedDocumentString(`
    mutation PreparePartnerInvite($organizationId: String!) {
  preparePartnerInvite(organizationId: $organizationId) {
    savedViewId
    audienceId
    templateId
    templateCreated
  }
}
    `);

export const usePreparePartnerInviteMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<PreparePartnerInviteMutation, TError, PreparePartnerInviteMutationVariables, TContext>) => {
    
    return useMutation<PreparePartnerInviteMutation, TError, PreparePartnerInviteMutationVariables, TContext>(
      {
    mutationKey: ['PreparePartnerInvite'],
    mutationFn: (variables?: PreparePartnerInviteMutationVariables) => graphqlFetch<PreparePartnerInviteMutation, PreparePartnerInviteMutationVariables>(PreparePartnerInviteDocument, variables)(),
    ...options
  }
    )};

usePreparePartnerInviteMutation.getKey = () => ['PreparePartnerInvite'];


usePreparePartnerInviteMutation.fetcher = (variables: PreparePartnerInviteMutationVariables, options?: RequestInit['headers']) => graphqlFetch<PreparePartnerInviteMutation, PreparePartnerInviteMutationVariables>(PreparePartnerInviteDocument, variables, options);

export const PartnerCodeRequestsDocument = new TypedDocumentString(`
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
    `);

export const usePartnerCodeRequestsQuery = <
      TData = PartnerCodeRequestsQuery,
      TError = unknown
    >(
      variables: PartnerCodeRequestsQueryVariables,
      options?: Omit<UseQueryOptions<PartnerCodeRequestsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<PartnerCodeRequestsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<PartnerCodeRequestsQuery, TError, TData>(
      {
    queryKey: ['PartnerCodeRequests', variables],
    queryFn: graphqlFetch<PartnerCodeRequestsQuery, PartnerCodeRequestsQueryVariables>(PartnerCodeRequestsDocument, variables),
    ...options
  }
    )};

usePartnerCodeRequestsQuery.getKey = (variables: PartnerCodeRequestsQueryVariables) => ['PartnerCodeRequests', variables];

export const useSuspensePartnerCodeRequestsQuery = <
      TData = PartnerCodeRequestsQuery,
      TError = unknown
    >(
      variables: PartnerCodeRequestsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<PartnerCodeRequestsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<PartnerCodeRequestsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<PartnerCodeRequestsQuery, TError, TData>(
      {
    queryKey: ['PartnerCodeRequests', variables],
    queryFn: graphqlFetch<PartnerCodeRequestsQuery, PartnerCodeRequestsQueryVariables>(PartnerCodeRequestsDocument, variables),
    ...options
  }
    )};

useSuspensePartnerCodeRequestsQuery.getKey = (variables: PartnerCodeRequestsQueryVariables) => ['PartnerCodeRequests', variables];

export const useInfinitePartnerCodeRequestsQuery = <
      TData = InfiniteData<PartnerCodeRequestsQuery>,
      TError = unknown
    >(
      variables: PartnerCodeRequestsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<PartnerCodeRequestsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<PartnerCodeRequestsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<PartnerCodeRequestsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerCodeRequests.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerCodeRequestsQuery, PartnerCodeRequestsQueryVariables>(PartnerCodeRequestsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfinitePartnerCodeRequestsQuery.getKey = (variables: PartnerCodeRequestsQueryVariables) => ['PartnerCodeRequests.infinite', variables];

export const useSuspenseInfinitePartnerCodeRequestsQuery = <
      TData = InfiniteData<PartnerCodeRequestsQuery>,
      TError = unknown
    >(
      variables: PartnerCodeRequestsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<PartnerCodeRequestsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<PartnerCodeRequestsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<PartnerCodeRequestsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerCodeRequests.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerCodeRequestsQuery, PartnerCodeRequestsQueryVariables>(PartnerCodeRequestsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfinitePartnerCodeRequestsQuery.getKey = (variables: PartnerCodeRequestsQueryVariables) => ['PartnerCodeRequests.infinite', variables];


usePartnerCodeRequestsQuery.fetcher = (variables: PartnerCodeRequestsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<PartnerCodeRequestsQuery, PartnerCodeRequestsQueryVariables>(PartnerCodeRequestsDocument, variables, options);

export const ReviewPartnerCodeRequestDocument = new TypedDocumentString(`
    mutation ReviewPartnerCodeRequest($input: ReviewPartnerCodeRequestInput!) {
  reviewPartnerCodeRequest(input: $input) {
    partnerId
    code
    pending
  }
}
    `);

export const useReviewPartnerCodeRequestMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<ReviewPartnerCodeRequestMutation, TError, ReviewPartnerCodeRequestMutationVariables, TContext>) => {
    
    return useMutation<ReviewPartnerCodeRequestMutation, TError, ReviewPartnerCodeRequestMutationVariables, TContext>(
      {
    mutationKey: ['ReviewPartnerCodeRequest'],
    mutationFn: (variables?: ReviewPartnerCodeRequestMutationVariables) => graphqlFetch<ReviewPartnerCodeRequestMutation, ReviewPartnerCodeRequestMutationVariables>(ReviewPartnerCodeRequestDocument, variables)(),
    ...options
  }
    )};

useReviewPartnerCodeRequestMutation.getKey = () => ['ReviewPartnerCodeRequest'];


useReviewPartnerCodeRequestMutation.fetcher = (variables: ReviewPartnerCodeRequestMutationVariables, options?: RequestInit['headers']) => graphqlFetch<ReviewPartnerCodeRequestMutation, ReviewPartnerCodeRequestMutationVariables>(ReviewPartnerCodeRequestDocument, variables, options);

export const PartnerGuideDocument = new TypedDocumentString(`
    query PartnerGuide($partnerId: UUID!) {
  partnerGuide(partnerId: $partnerId) {
    dashboardUrl
    pdfBase64
  }
}
    `);

export const usePartnerGuideQuery = <
      TData = PartnerGuideQuery,
      TError = unknown
    >(
      variables: PartnerGuideQueryVariables,
      options?: Omit<UseQueryOptions<PartnerGuideQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<PartnerGuideQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<PartnerGuideQuery, TError, TData>(
      {
    queryKey: ['PartnerGuide', variables],
    queryFn: graphqlFetch<PartnerGuideQuery, PartnerGuideQueryVariables>(PartnerGuideDocument, variables),
    ...options
  }
    )};

usePartnerGuideQuery.getKey = (variables: PartnerGuideQueryVariables) => ['PartnerGuide', variables];

export const useSuspensePartnerGuideQuery = <
      TData = PartnerGuideQuery,
      TError = unknown
    >(
      variables: PartnerGuideQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<PartnerGuideQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<PartnerGuideQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<PartnerGuideQuery, TError, TData>(
      {
    queryKey: ['PartnerGuide', variables],
    queryFn: graphqlFetch<PartnerGuideQuery, PartnerGuideQueryVariables>(PartnerGuideDocument, variables),
    ...options
  }
    )};

useSuspensePartnerGuideQuery.getKey = (variables: PartnerGuideQueryVariables) => ['PartnerGuide', variables];

export const useInfinitePartnerGuideQuery = <
      TData = InfiniteData<PartnerGuideQuery>,
      TError = unknown
    >(
      variables: PartnerGuideQueryVariables,
      options: Omit<UseInfiniteQueryOptions<PartnerGuideQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<PartnerGuideQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<PartnerGuideQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerGuide.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerGuideQuery, PartnerGuideQueryVariables>(PartnerGuideDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfinitePartnerGuideQuery.getKey = (variables: PartnerGuideQueryVariables) => ['PartnerGuide.infinite', variables];

export const useSuspenseInfinitePartnerGuideQuery = <
      TData = InfiniteData<PartnerGuideQuery>,
      TError = unknown
    >(
      variables: PartnerGuideQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<PartnerGuideQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<PartnerGuideQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<PartnerGuideQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PartnerGuide.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PartnerGuideQuery, PartnerGuideQueryVariables>(PartnerGuideDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfinitePartnerGuideQuery.getKey = (variables: PartnerGuideQueryVariables) => ['PartnerGuide.infinite', variables];


usePartnerGuideQuery.fetcher = (variables: PartnerGuideQueryVariables, options?: RequestInit['headers']) => graphqlFetch<PartnerGuideQuery, PartnerGuideQueryVariables>(PartnerGuideDocument, variables, options);

export const AllPeopleDocument = new TypedDocumentString(`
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
    `);

export const useAllPeopleQuery = <
      TData = AllPeopleQuery,
      TError = unknown
    >(
      variables: AllPeopleQueryVariables,
      options?: Omit<UseQueryOptions<AllPeopleQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<AllPeopleQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<AllPeopleQuery, TError, TData>(
      {
    queryKey: ['AllPeople', variables],
    queryFn: graphqlFetch<AllPeopleQuery, AllPeopleQueryVariables>(AllPeopleDocument, variables),
    ...options
  }
    )};

useAllPeopleQuery.getKey = (variables: AllPeopleQueryVariables) => ['AllPeople', variables];

export const useSuspenseAllPeopleQuery = <
      TData = AllPeopleQuery,
      TError = unknown
    >(
      variables: AllPeopleQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<AllPeopleQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<AllPeopleQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<AllPeopleQuery, TError, TData>(
      {
    queryKey: ['AllPeople', variables],
    queryFn: graphqlFetch<AllPeopleQuery, AllPeopleQueryVariables>(AllPeopleDocument, variables),
    ...options
  }
    )};

useSuspenseAllPeopleQuery.getKey = (variables: AllPeopleQueryVariables) => ['AllPeople', variables];

export const useInfiniteAllPeopleQuery = <
      TData = InfiniteData<AllPeopleQuery>,
      TError = unknown
    >(
      variables: AllPeopleQueryVariables,
      options: Omit<UseInfiniteQueryOptions<AllPeopleQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<AllPeopleQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<AllPeopleQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AllPeople.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AllPeopleQuery, AllPeopleQueryVariables>(AllPeopleDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteAllPeopleQuery.getKey = (variables: AllPeopleQueryVariables) => ['AllPeople.infinite', variables];

export const useSuspenseInfiniteAllPeopleQuery = <
      TData = InfiniteData<AllPeopleQuery>,
      TError = unknown
    >(
      variables: AllPeopleQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<AllPeopleQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<AllPeopleQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<AllPeopleQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AllPeople.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AllPeopleQuery, AllPeopleQueryVariables>(AllPeopleDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteAllPeopleQuery.getKey = (variables: AllPeopleQueryVariables) => ['AllPeople.infinite', variables];


useAllPeopleQuery.fetcher = (variables: AllPeopleQueryVariables, options?: RequestInit['headers']) => graphqlFetch<AllPeopleQuery, AllPeopleQueryVariables>(AllPeopleDocument, variables, options);

export const CreatePersonDocument = new TypedDocumentString(`
    mutation CreatePerson($input: CreatePersonInput!) {
  createPerson(input: $input) {
    person {
      rowId
      firstName
      lastName
    }
  }
}
    `);

export const useCreatePersonMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreatePersonMutation, TError, CreatePersonMutationVariables, TContext>) => {
    
    return useMutation<CreatePersonMutation, TError, CreatePersonMutationVariables, TContext>(
      {
    mutationKey: ['CreatePerson'],
    mutationFn: (variables?: CreatePersonMutationVariables) => graphqlFetch<CreatePersonMutation, CreatePersonMutationVariables>(CreatePersonDocument, variables)(),
    ...options
  }
    )};

useCreatePersonMutation.getKey = () => ['CreatePerson'];


useCreatePersonMutation.fetcher = (variables: CreatePersonMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreatePersonMutation, CreatePersonMutationVariables>(CreatePersonDocument, variables, options);

export const UpdatePersonDocument = new TypedDocumentString(`
    mutation UpdatePerson($input: UpdatePersonInput!) {
  updatePerson(input: $input) {
    person {
      rowId
      firstName
      lastName
    }
  }
}
    `);

export const useUpdatePersonMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<UpdatePersonMutation, TError, UpdatePersonMutationVariables, TContext>) => {
    
    return useMutation<UpdatePersonMutation, TError, UpdatePersonMutationVariables, TContext>(
      {
    mutationKey: ['UpdatePerson'],
    mutationFn: (variables?: UpdatePersonMutationVariables) => graphqlFetch<UpdatePersonMutation, UpdatePersonMutationVariables>(UpdatePersonDocument, variables)(),
    ...options
  }
    )};

useUpdatePersonMutation.getKey = () => ['UpdatePerson'];


useUpdatePersonMutation.fetcher = (variables: UpdatePersonMutationVariables, options?: RequestInit['headers']) => graphqlFetch<UpdatePersonMutation, UpdatePersonMutationVariables>(UpdatePersonDocument, variables, options);

export const DeletePersonDocument = new TypedDocumentString(`
    mutation DeletePerson($input: DeletePersonInput!) {
  deletePerson(input: $input) {
    deletedPersonId
  }
}
    `);

export const useDeletePersonMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<DeletePersonMutation, TError, DeletePersonMutationVariables, TContext>) => {
    
    return useMutation<DeletePersonMutation, TError, DeletePersonMutationVariables, TContext>(
      {
    mutationKey: ['DeletePerson'],
    mutationFn: (variables?: DeletePersonMutationVariables) => graphqlFetch<DeletePersonMutation, DeletePersonMutationVariables>(DeletePersonDocument, variables)(),
    ...options
  }
    )};

useDeletePersonMutation.getKey = () => ['DeletePerson'];


useDeletePersonMutation.fetcher = (variables: DeletePersonMutationVariables, options?: RequestInit['headers']) => graphqlFetch<DeletePersonMutation, DeletePersonMutationVariables>(DeletePersonDocument, variables, options);

export const PeopleSourcesSettingsDocument = new TypedDocumentString(`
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
    `);

export const usePeopleSourcesSettingsQuery = <
      TData = PeopleSourcesSettingsQuery,
      TError = unknown
    >(
      variables: PeopleSourcesSettingsQueryVariables,
      options?: Omit<UseQueryOptions<PeopleSourcesSettingsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<PeopleSourcesSettingsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<PeopleSourcesSettingsQuery, TError, TData>(
      {
    queryKey: ['PeopleSourcesSettings', variables],
    queryFn: graphqlFetch<PeopleSourcesSettingsQuery, PeopleSourcesSettingsQueryVariables>(PeopleSourcesSettingsDocument, variables),
    ...options
  }
    )};

usePeopleSourcesSettingsQuery.getKey = (variables: PeopleSourcesSettingsQueryVariables) => ['PeopleSourcesSettings', variables];

export const useSuspensePeopleSourcesSettingsQuery = <
      TData = PeopleSourcesSettingsQuery,
      TError = unknown
    >(
      variables: PeopleSourcesSettingsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<PeopleSourcesSettingsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<PeopleSourcesSettingsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<PeopleSourcesSettingsQuery, TError, TData>(
      {
    queryKey: ['PeopleSourcesSettings', variables],
    queryFn: graphqlFetch<PeopleSourcesSettingsQuery, PeopleSourcesSettingsQueryVariables>(PeopleSourcesSettingsDocument, variables),
    ...options
  }
    )};

useSuspensePeopleSourcesSettingsQuery.getKey = (variables: PeopleSourcesSettingsQueryVariables) => ['PeopleSourcesSettings', variables];

export const useInfinitePeopleSourcesSettingsQuery = <
      TData = InfiniteData<PeopleSourcesSettingsQuery>,
      TError = unknown
    >(
      variables: PeopleSourcesSettingsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<PeopleSourcesSettingsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<PeopleSourcesSettingsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<PeopleSourcesSettingsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PeopleSourcesSettings.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PeopleSourcesSettingsQuery, PeopleSourcesSettingsQueryVariables>(PeopleSourcesSettingsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfinitePeopleSourcesSettingsQuery.getKey = (variables: PeopleSourcesSettingsQueryVariables) => ['PeopleSourcesSettings.infinite', variables];

export const useSuspenseInfinitePeopleSourcesSettingsQuery = <
      TData = InfiniteData<PeopleSourcesSettingsQuery>,
      TError = unknown
    >(
      variables: PeopleSourcesSettingsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<PeopleSourcesSettingsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<PeopleSourcesSettingsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<PeopleSourcesSettingsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PeopleSourcesSettings.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PeopleSourcesSettingsQuery, PeopleSourcesSettingsQueryVariables>(PeopleSourcesSettingsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfinitePeopleSourcesSettingsQuery.getKey = (variables: PeopleSourcesSettingsQueryVariables) => ['PeopleSourcesSettings.infinite', variables];


usePeopleSourcesSettingsQuery.fetcher = (variables: PeopleSourcesSettingsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<PeopleSourcesSettingsQuery, PeopleSourcesSettingsQueryVariables>(PeopleSourcesSettingsDocument, variables, options);

export const CreatePeopleSourcesSettingsDocument = new TypedDocumentString(`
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
    `);

export const useCreatePeopleSourcesSettingsMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreatePeopleSourcesSettingsMutation, TError, CreatePeopleSourcesSettingsMutationVariables, TContext>) => {
    
    return useMutation<CreatePeopleSourcesSettingsMutation, TError, CreatePeopleSourcesSettingsMutationVariables, TContext>(
      {
    mutationKey: ['CreatePeopleSourcesSettings'],
    mutationFn: (variables?: CreatePeopleSourcesSettingsMutationVariables) => graphqlFetch<CreatePeopleSourcesSettingsMutation, CreatePeopleSourcesSettingsMutationVariables>(CreatePeopleSourcesSettingsDocument, variables)(),
    ...options
  }
    )};

useCreatePeopleSourcesSettingsMutation.getKey = () => ['CreatePeopleSourcesSettings'];


useCreatePeopleSourcesSettingsMutation.fetcher = (variables: CreatePeopleSourcesSettingsMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreatePeopleSourcesSettingsMutation, CreatePeopleSourcesSettingsMutationVariables>(CreatePeopleSourcesSettingsDocument, variables, options);

export const UpdatePeopleSourcesSettingsDocument = new TypedDocumentString(`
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
    `);

export const useUpdatePeopleSourcesSettingsMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<UpdatePeopleSourcesSettingsMutation, TError, UpdatePeopleSourcesSettingsMutationVariables, TContext>) => {
    
    return useMutation<UpdatePeopleSourcesSettingsMutation, TError, UpdatePeopleSourcesSettingsMutationVariables, TContext>(
      {
    mutationKey: ['UpdatePeopleSourcesSettings'],
    mutationFn: (variables?: UpdatePeopleSourcesSettingsMutationVariables) => graphqlFetch<UpdatePeopleSourcesSettingsMutation, UpdatePeopleSourcesSettingsMutationVariables>(UpdatePeopleSourcesSettingsDocument, variables)(),
    ...options
  }
    )};

useUpdatePeopleSourcesSettingsMutation.getKey = () => ['UpdatePeopleSourcesSettings'];


useUpdatePeopleSourcesSettingsMutation.fetcher = (variables: UpdatePeopleSourcesSettingsMutationVariables, options?: RequestInit['headers']) => graphqlFetch<UpdatePeopleSourcesSettingsMutation, UpdatePeopleSourcesSettingsMutationVariables>(UpdatePeopleSourcesSettingsDocument, variables, options);

export const PersonActivitiesDocument = new TypedDocumentString(`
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
    `);

export const usePersonActivitiesQuery = <
      TData = PersonActivitiesQuery,
      TError = unknown
    >(
      variables: PersonActivitiesQueryVariables,
      options?: Omit<UseQueryOptions<PersonActivitiesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<PersonActivitiesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<PersonActivitiesQuery, TError, TData>(
      {
    queryKey: ['PersonActivities', variables],
    queryFn: graphqlFetch<PersonActivitiesQuery, PersonActivitiesQueryVariables>(PersonActivitiesDocument, variables),
    ...options
  }
    )};

usePersonActivitiesQuery.getKey = (variables: PersonActivitiesQueryVariables) => ['PersonActivities', variables];

export const useSuspensePersonActivitiesQuery = <
      TData = PersonActivitiesQuery,
      TError = unknown
    >(
      variables: PersonActivitiesQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<PersonActivitiesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<PersonActivitiesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<PersonActivitiesQuery, TError, TData>(
      {
    queryKey: ['PersonActivities', variables],
    queryFn: graphqlFetch<PersonActivitiesQuery, PersonActivitiesQueryVariables>(PersonActivitiesDocument, variables),
    ...options
  }
    )};

useSuspensePersonActivitiesQuery.getKey = (variables: PersonActivitiesQueryVariables) => ['PersonActivities', variables];

export const useInfinitePersonActivitiesQuery = <
      TData = InfiniteData<PersonActivitiesQuery>,
      TError = unknown
    >(
      variables: PersonActivitiesQueryVariables,
      options: Omit<UseInfiniteQueryOptions<PersonActivitiesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<PersonActivitiesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<PersonActivitiesQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PersonActivities.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PersonActivitiesQuery, PersonActivitiesQueryVariables>(PersonActivitiesDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfinitePersonActivitiesQuery.getKey = (variables: PersonActivitiesQueryVariables) => ['PersonActivities.infinite', variables];

export const useSuspenseInfinitePersonActivitiesQuery = <
      TData = InfiniteData<PersonActivitiesQuery>,
      TError = unknown
    >(
      variables: PersonActivitiesQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<PersonActivitiesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<PersonActivitiesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<PersonActivitiesQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PersonActivities.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PersonActivitiesQuery, PersonActivitiesQueryVariables>(PersonActivitiesDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfinitePersonActivitiesQuery.getKey = (variables: PersonActivitiesQueryVariables) => ['PersonActivities.infinite', variables];


usePersonActivitiesQuery.fetcher = (variables: PersonActivitiesQueryVariables, options?: RequestInit['headers']) => graphqlFetch<PersonActivitiesQuery, PersonActivitiesQueryVariables>(PersonActivitiesDocument, variables, options);

export const KeystoneFormMessageDocument = new TypedDocumentString(`
    query KeystoneFormMessage($organizationId: String!, $activityId: UUID!) {
  keystoneFormMessage(organizationId: $organizationId, activityId: $activityId) {
    status
    siteName
    formName
    submittedAt
    message
  }
}
    `);

export const useKeystoneFormMessageQuery = <
      TData = KeystoneFormMessageQuery,
      TError = unknown
    >(
      variables: KeystoneFormMessageQueryVariables,
      options?: Omit<UseQueryOptions<KeystoneFormMessageQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<KeystoneFormMessageQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<KeystoneFormMessageQuery, TError, TData>(
      {
    queryKey: ['KeystoneFormMessage', variables],
    queryFn: graphqlFetch<KeystoneFormMessageQuery, KeystoneFormMessageQueryVariables>(KeystoneFormMessageDocument, variables),
    ...options
  }
    )};

useKeystoneFormMessageQuery.getKey = (variables: KeystoneFormMessageQueryVariables) => ['KeystoneFormMessage', variables];

export const useSuspenseKeystoneFormMessageQuery = <
      TData = KeystoneFormMessageQuery,
      TError = unknown
    >(
      variables: KeystoneFormMessageQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<KeystoneFormMessageQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<KeystoneFormMessageQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<KeystoneFormMessageQuery, TError, TData>(
      {
    queryKey: ['KeystoneFormMessage', variables],
    queryFn: graphqlFetch<KeystoneFormMessageQuery, KeystoneFormMessageQueryVariables>(KeystoneFormMessageDocument, variables),
    ...options
  }
    )};

useSuspenseKeystoneFormMessageQuery.getKey = (variables: KeystoneFormMessageQueryVariables) => ['KeystoneFormMessage', variables];

export const useInfiniteKeystoneFormMessageQuery = <
      TData = InfiniteData<KeystoneFormMessageQuery>,
      TError = unknown
    >(
      variables: KeystoneFormMessageQueryVariables,
      options: Omit<UseInfiniteQueryOptions<KeystoneFormMessageQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<KeystoneFormMessageQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<KeystoneFormMessageQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['KeystoneFormMessage.infinite', variables],
      queryFn: (metaData) => graphqlFetch<KeystoneFormMessageQuery, KeystoneFormMessageQueryVariables>(KeystoneFormMessageDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteKeystoneFormMessageQuery.getKey = (variables: KeystoneFormMessageQueryVariables) => ['KeystoneFormMessage.infinite', variables];

export const useSuspenseInfiniteKeystoneFormMessageQuery = <
      TData = InfiniteData<KeystoneFormMessageQuery>,
      TError = unknown
    >(
      variables: KeystoneFormMessageQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<KeystoneFormMessageQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<KeystoneFormMessageQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<KeystoneFormMessageQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['KeystoneFormMessage.infinite', variables],
      queryFn: (metaData) => graphqlFetch<KeystoneFormMessageQuery, KeystoneFormMessageQueryVariables>(KeystoneFormMessageDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteKeystoneFormMessageQuery.getKey = (variables: KeystoneFormMessageQueryVariables) => ['KeystoneFormMessage.infinite', variables];


useKeystoneFormMessageQuery.fetcher = (variables: KeystoneFormMessageQueryVariables, options?: RequestInit['headers']) => graphqlFetch<KeystoneFormMessageQuery, KeystoneFormMessageQueryVariables>(KeystoneFormMessageDocument, variables, options);

export const AllProductsDocument = new TypedDocumentString(`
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
    `);

export const useAllProductsQuery = <
      TData = AllProductsQuery,
      TError = unknown
    >(
      variables: AllProductsQueryVariables,
      options?: Omit<UseQueryOptions<AllProductsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<AllProductsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<AllProductsQuery, TError, TData>(
      {
    queryKey: ['AllProducts', variables],
    queryFn: graphqlFetch<AllProductsQuery, AllProductsQueryVariables>(AllProductsDocument, variables),
    ...options
  }
    )};

useAllProductsQuery.getKey = (variables: AllProductsQueryVariables) => ['AllProducts', variables];

export const useSuspenseAllProductsQuery = <
      TData = AllProductsQuery,
      TError = unknown
    >(
      variables: AllProductsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<AllProductsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<AllProductsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<AllProductsQuery, TError, TData>(
      {
    queryKey: ['AllProducts', variables],
    queryFn: graphqlFetch<AllProductsQuery, AllProductsQueryVariables>(AllProductsDocument, variables),
    ...options
  }
    )};

useSuspenseAllProductsQuery.getKey = (variables: AllProductsQueryVariables) => ['AllProducts', variables];

export const useInfiniteAllProductsQuery = <
      TData = InfiniteData<AllProductsQuery>,
      TError = unknown
    >(
      variables: AllProductsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<AllProductsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<AllProductsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<AllProductsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AllProducts.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AllProductsQuery, AllProductsQueryVariables>(AllProductsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteAllProductsQuery.getKey = (variables: AllProductsQueryVariables) => ['AllProducts.infinite', variables];

export const useSuspenseInfiniteAllProductsQuery = <
      TData = InfiniteData<AllProductsQuery>,
      TError = unknown
    >(
      variables: AllProductsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<AllProductsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<AllProductsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<AllProductsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AllProducts.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AllProductsQuery, AllProductsQueryVariables>(AllProductsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteAllProductsQuery.getKey = (variables: AllProductsQueryVariables) => ['AllProducts.infinite', variables];


useAllProductsQuery.fetcher = (variables: AllProductsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<AllProductsQuery, AllProductsQueryVariables>(AllProductsDocument, variables, options);

export const CreateProductDocument = new TypedDocumentString(`
    mutation CreateProduct($input: CreateProductInput!) {
  createProduct(input: $input) {
    product {
      rowId
      name
    }
  }
}
    `);

export const useCreateProductMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreateProductMutation, TError, CreateProductMutationVariables, TContext>) => {
    
    return useMutation<CreateProductMutation, TError, CreateProductMutationVariables, TContext>(
      {
    mutationKey: ['CreateProduct'],
    mutationFn: (variables?: CreateProductMutationVariables) => graphqlFetch<CreateProductMutation, CreateProductMutationVariables>(CreateProductDocument, variables)(),
    ...options
  }
    )};

useCreateProductMutation.getKey = () => ['CreateProduct'];


useCreateProductMutation.fetcher = (variables: CreateProductMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreateProductMutation, CreateProductMutationVariables>(CreateProductDocument, variables, options);

export const UpdateProductDocument = new TypedDocumentString(`
    mutation UpdateProduct($input: UpdateProductInput!) {
  updateProduct(input: $input) {
    product {
      rowId
      name
    }
  }
}
    `);

export const useUpdateProductMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<UpdateProductMutation, TError, UpdateProductMutationVariables, TContext>) => {
    
    return useMutation<UpdateProductMutation, TError, UpdateProductMutationVariables, TContext>(
      {
    mutationKey: ['UpdateProduct'],
    mutationFn: (variables?: UpdateProductMutationVariables) => graphqlFetch<UpdateProductMutation, UpdateProductMutationVariables>(UpdateProductDocument, variables)(),
    ...options
  }
    )};

useUpdateProductMutation.getKey = () => ['UpdateProduct'];


useUpdateProductMutation.fetcher = (variables: UpdateProductMutationVariables, options?: RequestInit['headers']) => graphqlFetch<UpdateProductMutation, UpdateProductMutationVariables>(UpdateProductDocument, variables, options);

export const DeleteProductDocument = new TypedDocumentString(`
    mutation DeleteProduct($input: DeleteProductInput!) {
  deleteProduct(input: $input) {
    deletedProductId
  }
}
    `);

export const useDeleteProductMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<DeleteProductMutation, TError, DeleteProductMutationVariables, TContext>) => {
    
    return useMutation<DeleteProductMutation, TError, DeleteProductMutationVariables, TContext>(
      {
    mutationKey: ['DeleteProduct'],
    mutationFn: (variables?: DeleteProductMutationVariables) => graphqlFetch<DeleteProductMutation, DeleteProductMutationVariables>(DeleteProductDocument, variables)(),
    ...options
  }
    )};

useDeleteProductMutation.getKey = () => ['DeleteProduct'];


useDeleteProductMutation.fetcher = (variables: DeleteProductMutationVariables, options?: RequestInit['headers']) => graphqlFetch<DeleteProductMutation, DeleteProductMutationVariables>(DeleteProductDocument, variables, options);

export const InventoryAdjustmentsDocument = new TypedDocumentString(`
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
    `);

export const useInventoryAdjustmentsQuery = <
      TData = InventoryAdjustmentsQuery,
      TError = unknown
    >(
      variables: InventoryAdjustmentsQueryVariables,
      options?: Omit<UseQueryOptions<InventoryAdjustmentsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<InventoryAdjustmentsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<InventoryAdjustmentsQuery, TError, TData>(
      {
    queryKey: ['InventoryAdjustments', variables],
    queryFn: graphqlFetch<InventoryAdjustmentsQuery, InventoryAdjustmentsQueryVariables>(InventoryAdjustmentsDocument, variables),
    ...options
  }
    )};

useInventoryAdjustmentsQuery.getKey = (variables: InventoryAdjustmentsQueryVariables) => ['InventoryAdjustments', variables];

export const useSuspenseInventoryAdjustmentsQuery = <
      TData = InventoryAdjustmentsQuery,
      TError = unknown
    >(
      variables: InventoryAdjustmentsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<InventoryAdjustmentsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<InventoryAdjustmentsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<InventoryAdjustmentsQuery, TError, TData>(
      {
    queryKey: ['InventoryAdjustments', variables],
    queryFn: graphqlFetch<InventoryAdjustmentsQuery, InventoryAdjustmentsQueryVariables>(InventoryAdjustmentsDocument, variables),
    ...options
  }
    )};

useSuspenseInventoryAdjustmentsQuery.getKey = (variables: InventoryAdjustmentsQueryVariables) => ['InventoryAdjustments', variables];

export const useInfiniteInventoryAdjustmentsQuery = <
      TData = InfiniteData<InventoryAdjustmentsQuery>,
      TError = unknown
    >(
      variables: InventoryAdjustmentsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<InventoryAdjustmentsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<InventoryAdjustmentsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<InventoryAdjustmentsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['InventoryAdjustments.infinite', variables],
      queryFn: (metaData) => graphqlFetch<InventoryAdjustmentsQuery, InventoryAdjustmentsQueryVariables>(InventoryAdjustmentsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteInventoryAdjustmentsQuery.getKey = (variables: InventoryAdjustmentsQueryVariables) => ['InventoryAdjustments.infinite', variables];

export const useSuspenseInfiniteInventoryAdjustmentsQuery = <
      TData = InfiniteData<InventoryAdjustmentsQuery>,
      TError = unknown
    >(
      variables: InventoryAdjustmentsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<InventoryAdjustmentsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<InventoryAdjustmentsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<InventoryAdjustmentsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['InventoryAdjustments.infinite', variables],
      queryFn: (metaData) => graphqlFetch<InventoryAdjustmentsQuery, InventoryAdjustmentsQueryVariables>(InventoryAdjustmentsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteInventoryAdjustmentsQuery.getKey = (variables: InventoryAdjustmentsQueryVariables) => ['InventoryAdjustments.infinite', variables];


useInventoryAdjustmentsQuery.fetcher = (variables: InventoryAdjustmentsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<InventoryAdjustmentsQuery, InventoryAdjustmentsQueryVariables>(InventoryAdjustmentsDocument, variables, options);

export const CreateInventoryAdjustmentDocument = new TypedDocumentString(`
    mutation CreateInventoryAdjustment($input: CreateInventoryAdjustmentInput!) {
  createInventoryAdjustment(input: $input) {
    inventoryAdjustment {
      rowId
      quantityChange
    }
  }
}
    `);

export const useCreateInventoryAdjustmentMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreateInventoryAdjustmentMutation, TError, CreateInventoryAdjustmentMutationVariables, TContext>) => {
    
    return useMutation<CreateInventoryAdjustmentMutation, TError, CreateInventoryAdjustmentMutationVariables, TContext>(
      {
    mutationKey: ['CreateInventoryAdjustment'],
    mutationFn: (variables?: CreateInventoryAdjustmentMutationVariables) => graphqlFetch<CreateInventoryAdjustmentMutation, CreateInventoryAdjustmentMutationVariables>(CreateInventoryAdjustmentDocument, variables)(),
    ...options
  }
    )};

useCreateInventoryAdjustmentMutation.getKey = () => ['CreateInventoryAdjustment'];


useCreateInventoryAdjustmentMutation.fetcher = (variables: CreateInventoryAdjustmentMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreateInventoryAdjustmentMutation, CreateInventoryAdjustmentMutationVariables>(CreateInventoryAdjustmentDocument, variables, options);

export const AllQuotesDocument = new TypedDocumentString(`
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
    `);

export const useAllQuotesQuery = <
      TData = AllQuotesQuery,
      TError = unknown
    >(
      variables: AllQuotesQueryVariables,
      options?: Omit<UseQueryOptions<AllQuotesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<AllQuotesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<AllQuotesQuery, TError, TData>(
      {
    queryKey: ['AllQuotes', variables],
    queryFn: graphqlFetch<AllQuotesQuery, AllQuotesQueryVariables>(AllQuotesDocument, variables),
    ...options
  }
    )};

useAllQuotesQuery.getKey = (variables: AllQuotesQueryVariables) => ['AllQuotes', variables];

export const useSuspenseAllQuotesQuery = <
      TData = AllQuotesQuery,
      TError = unknown
    >(
      variables: AllQuotesQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<AllQuotesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<AllQuotesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<AllQuotesQuery, TError, TData>(
      {
    queryKey: ['AllQuotes', variables],
    queryFn: graphqlFetch<AllQuotesQuery, AllQuotesQueryVariables>(AllQuotesDocument, variables),
    ...options
  }
    )};

useSuspenseAllQuotesQuery.getKey = (variables: AllQuotesQueryVariables) => ['AllQuotes', variables];

export const useInfiniteAllQuotesQuery = <
      TData = InfiniteData<AllQuotesQuery>,
      TError = unknown
    >(
      variables: AllQuotesQueryVariables,
      options: Omit<UseInfiniteQueryOptions<AllQuotesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<AllQuotesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<AllQuotesQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AllQuotes.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AllQuotesQuery, AllQuotesQueryVariables>(AllQuotesDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteAllQuotesQuery.getKey = (variables: AllQuotesQueryVariables) => ['AllQuotes.infinite', variables];

export const useSuspenseInfiniteAllQuotesQuery = <
      TData = InfiniteData<AllQuotesQuery>,
      TError = unknown
    >(
      variables: AllQuotesQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<AllQuotesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<AllQuotesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<AllQuotesQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AllQuotes.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AllQuotesQuery, AllQuotesQueryVariables>(AllQuotesDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteAllQuotesQuery.getKey = (variables: AllQuotesQueryVariables) => ['AllQuotes.infinite', variables];


useAllQuotesQuery.fetcher = (variables: AllQuotesQueryVariables, options?: RequestInit['headers']) => graphqlFetch<AllQuotesQuery, AllQuotesQueryVariables>(AllQuotesDocument, variables, options);

export const CreateQuoteDocument = new TypedDocumentString(`
    mutation CreateQuote($input: CreateQuoteInput!) {
  createQuote(input: $input) {
    quote {
      rowId
      quoteNumber
    }
  }
}
    `);

export const useCreateQuoteMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreateQuoteMutation, TError, CreateQuoteMutationVariables, TContext>) => {
    
    return useMutation<CreateQuoteMutation, TError, CreateQuoteMutationVariables, TContext>(
      {
    mutationKey: ['CreateQuote'],
    mutationFn: (variables?: CreateQuoteMutationVariables) => graphqlFetch<CreateQuoteMutation, CreateQuoteMutationVariables>(CreateQuoteDocument, variables)(),
    ...options
  }
    )};

useCreateQuoteMutation.getKey = () => ['CreateQuote'];


useCreateQuoteMutation.fetcher = (variables: CreateQuoteMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreateQuoteMutation, CreateQuoteMutationVariables>(CreateQuoteDocument, variables, options);

export const UpdateQuoteDocument = new TypedDocumentString(`
    mutation UpdateQuote($input: UpdateQuoteInput!) {
  updateQuote(input: $input) {
    quote {
      rowId
      quoteNumber
    }
  }
}
    `);

export const useUpdateQuoteMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<UpdateQuoteMutation, TError, UpdateQuoteMutationVariables, TContext>) => {
    
    return useMutation<UpdateQuoteMutation, TError, UpdateQuoteMutationVariables, TContext>(
      {
    mutationKey: ['UpdateQuote'],
    mutationFn: (variables?: UpdateQuoteMutationVariables) => graphqlFetch<UpdateQuoteMutation, UpdateQuoteMutationVariables>(UpdateQuoteDocument, variables)(),
    ...options
  }
    )};

useUpdateQuoteMutation.getKey = () => ['UpdateQuote'];


useUpdateQuoteMutation.fetcher = (variables: UpdateQuoteMutationVariables, options?: RequestInit['headers']) => graphqlFetch<UpdateQuoteMutation, UpdateQuoteMutationVariables>(UpdateQuoteDocument, variables, options);

export const DeleteQuoteDocument = new TypedDocumentString(`
    mutation DeleteQuote($input: DeleteQuoteInput!) {
  deleteQuote(input: $input) {
    deletedQuoteId
  }
}
    `);

export const useDeleteQuoteMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<DeleteQuoteMutation, TError, DeleteQuoteMutationVariables, TContext>) => {
    
    return useMutation<DeleteQuoteMutation, TError, DeleteQuoteMutationVariables, TContext>(
      {
    mutationKey: ['DeleteQuote'],
    mutationFn: (variables?: DeleteQuoteMutationVariables) => graphqlFetch<DeleteQuoteMutation, DeleteQuoteMutationVariables>(DeleteQuoteDocument, variables)(),
    ...options
  }
    )};

useDeleteQuoteMutation.getKey = () => ['DeleteQuote'];


useDeleteQuoteMutation.fetcher = (variables: DeleteQuoteMutationVariables, options?: RequestInit['headers']) => graphqlFetch<DeleteQuoteMutation, DeleteQuoteMutationVariables>(DeleteQuoteDocument, variables, options);

export const CreateQuoteLineItemDocument = new TypedDocumentString(`
    mutation CreateQuoteLineItem($input: CreateQuoteLineItemInput!) {
  createQuoteLineItem(input: $input) {
    quoteLineItem {
      rowId
    }
  }
}
    `);

export const useCreateQuoteLineItemMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreateQuoteLineItemMutation, TError, CreateQuoteLineItemMutationVariables, TContext>) => {
    
    return useMutation<CreateQuoteLineItemMutation, TError, CreateQuoteLineItemMutationVariables, TContext>(
      {
    mutationKey: ['CreateQuoteLineItem'],
    mutationFn: (variables?: CreateQuoteLineItemMutationVariables) => graphqlFetch<CreateQuoteLineItemMutation, CreateQuoteLineItemMutationVariables>(CreateQuoteLineItemDocument, variables)(),
    ...options
  }
    )};

useCreateQuoteLineItemMutation.getKey = () => ['CreateQuoteLineItem'];


useCreateQuoteLineItemMutation.fetcher = (variables: CreateQuoteLineItemMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreateQuoteLineItemMutation, CreateQuoteLineItemMutationVariables>(CreateQuoteLineItemDocument, variables, options);

export const DeleteQuoteLineItemDocument = new TypedDocumentString(`
    mutation DeleteQuoteLineItem($input: DeleteQuoteLineItemInput!) {
  deleteQuoteLineItem(input: $input) {
    deletedQuoteLineItemId
  }
}
    `);

export const useDeleteQuoteLineItemMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<DeleteQuoteLineItemMutation, TError, DeleteQuoteLineItemMutationVariables, TContext>) => {
    
    return useMutation<DeleteQuoteLineItemMutation, TError, DeleteQuoteLineItemMutationVariables, TContext>(
      {
    mutationKey: ['DeleteQuoteLineItem'],
    mutationFn: (variables?: DeleteQuoteLineItemMutationVariables) => graphqlFetch<DeleteQuoteLineItemMutation, DeleteQuoteLineItemMutationVariables>(DeleteQuoteLineItemDocument, variables)(),
    ...options
  }
    )};

useDeleteQuoteLineItemMutation.getKey = () => ['DeleteQuoteLineItem'];


useDeleteQuoteLineItemMutation.fetcher = (variables: DeleteQuoteLineItemMutationVariables, options?: RequestInit['headers']) => graphqlFetch<DeleteQuoteLineItemMutation, DeleteQuoteLineItemMutationVariables>(DeleteQuoteLineItemDocument, variables, options);

export const ConvertQuoteToInvoiceDocument = new TypedDocumentString(`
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
    `);

export const useConvertQuoteToInvoiceMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<ConvertQuoteToInvoiceMutation, TError, ConvertQuoteToInvoiceMutationVariables, TContext>) => {
    
    return useMutation<ConvertQuoteToInvoiceMutation, TError, ConvertQuoteToInvoiceMutationVariables, TContext>(
      {
    mutationKey: ['ConvertQuoteToInvoice'],
    mutationFn: (variables?: ConvertQuoteToInvoiceMutationVariables) => graphqlFetch<ConvertQuoteToInvoiceMutation, ConvertQuoteToInvoiceMutationVariables>(ConvertQuoteToInvoiceDocument, variables)(),
    ...options
  }
    )};

useConvertQuoteToInvoiceMutation.getKey = () => ['ConvertQuoteToInvoice'];


useConvertQuoteToInvoiceMutation.fetcher = (variables: ConvertQuoteToInvoiceMutationVariables, options?: RequestInit['headers']) => graphqlFetch<ConvertQuoteToInvoiceMutation, ConvertQuoteToInvoiceMutationVariables>(ConvertQuoteToInvoiceDocument, variables, options);

export const SavedViewsDocument = new TypedDocumentString(`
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
    `);

export const useSavedViewsQuery = <
      TData = SavedViewsQuery,
      TError = unknown
    >(
      variables: SavedViewsQueryVariables,
      options?: Omit<UseQueryOptions<SavedViewsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<SavedViewsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<SavedViewsQuery, TError, TData>(
      {
    queryKey: ['SavedViews', variables],
    queryFn: graphqlFetch<SavedViewsQuery, SavedViewsQueryVariables>(SavedViewsDocument, variables),
    ...options
  }
    )};

useSavedViewsQuery.getKey = (variables: SavedViewsQueryVariables) => ['SavedViews', variables];

export const useSuspenseSavedViewsQuery = <
      TData = SavedViewsQuery,
      TError = unknown
    >(
      variables: SavedViewsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<SavedViewsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<SavedViewsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<SavedViewsQuery, TError, TData>(
      {
    queryKey: ['SavedViews', variables],
    queryFn: graphqlFetch<SavedViewsQuery, SavedViewsQueryVariables>(SavedViewsDocument, variables),
    ...options
  }
    )};

useSuspenseSavedViewsQuery.getKey = (variables: SavedViewsQueryVariables) => ['SavedViews', variables];

export const useInfiniteSavedViewsQuery = <
      TData = InfiniteData<SavedViewsQuery>,
      TError = unknown
    >(
      variables: SavedViewsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<SavedViewsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<SavedViewsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<SavedViewsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['SavedViews.infinite', variables],
      queryFn: (metaData) => graphqlFetch<SavedViewsQuery, SavedViewsQueryVariables>(SavedViewsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteSavedViewsQuery.getKey = (variables: SavedViewsQueryVariables) => ['SavedViews.infinite', variables];

export const useSuspenseInfiniteSavedViewsQuery = <
      TData = InfiniteData<SavedViewsQuery>,
      TError = unknown
    >(
      variables: SavedViewsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<SavedViewsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<SavedViewsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<SavedViewsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['SavedViews.infinite', variables],
      queryFn: (metaData) => graphqlFetch<SavedViewsQuery, SavedViewsQueryVariables>(SavedViewsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteSavedViewsQuery.getKey = (variables: SavedViewsQueryVariables) => ['SavedViews.infinite', variables];


useSavedViewsQuery.fetcher = (variables: SavedViewsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<SavedViewsQuery, SavedViewsQueryVariables>(SavedViewsDocument, variables, options);

export const CreateSavedViewDocument = new TypedDocumentString(`
    mutation CreateSavedView($input: CreateSavedViewInput!) {
  createSavedView(input: $input) {
    savedView {
      rowId
    }
  }
}
    `);

export const useCreateSavedViewMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreateSavedViewMutation, TError, CreateSavedViewMutationVariables, TContext>) => {
    
    return useMutation<CreateSavedViewMutation, TError, CreateSavedViewMutationVariables, TContext>(
      {
    mutationKey: ['CreateSavedView'],
    mutationFn: (variables?: CreateSavedViewMutationVariables) => graphqlFetch<CreateSavedViewMutation, CreateSavedViewMutationVariables>(CreateSavedViewDocument, variables)(),
    ...options
  }
    )};

useCreateSavedViewMutation.getKey = () => ['CreateSavedView'];


useCreateSavedViewMutation.fetcher = (variables: CreateSavedViewMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreateSavedViewMutation, CreateSavedViewMutationVariables>(CreateSavedViewDocument, variables, options);

export const UpdateSavedViewDocument = new TypedDocumentString(`
    mutation UpdateSavedView($input: UpdateSavedViewInput!) {
  updateSavedView(input: $input) {
    savedView {
      rowId
    }
  }
}
    `);

export const useUpdateSavedViewMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<UpdateSavedViewMutation, TError, UpdateSavedViewMutationVariables, TContext>) => {
    
    return useMutation<UpdateSavedViewMutation, TError, UpdateSavedViewMutationVariables, TContext>(
      {
    mutationKey: ['UpdateSavedView'],
    mutationFn: (variables?: UpdateSavedViewMutationVariables) => graphqlFetch<UpdateSavedViewMutation, UpdateSavedViewMutationVariables>(UpdateSavedViewDocument, variables)(),
    ...options
  }
    )};

useUpdateSavedViewMutation.getKey = () => ['UpdateSavedView'];


useUpdateSavedViewMutation.fetcher = (variables: UpdateSavedViewMutationVariables, options?: RequestInit['headers']) => graphqlFetch<UpdateSavedViewMutation, UpdateSavedViewMutationVariables>(UpdateSavedViewDocument, variables, options);

export const DeleteSavedViewDocument = new TypedDocumentString(`
    mutation DeleteSavedView($input: DeleteSavedViewInput!) {
  deleteSavedView(input: $input) {
    deletedSavedViewId
  }
}
    `);

export const useDeleteSavedViewMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<DeleteSavedViewMutation, TError, DeleteSavedViewMutationVariables, TContext>) => {
    
    return useMutation<DeleteSavedViewMutation, TError, DeleteSavedViewMutationVariables, TContext>(
      {
    mutationKey: ['DeleteSavedView'],
    mutationFn: (variables?: DeleteSavedViewMutationVariables) => graphqlFetch<DeleteSavedViewMutation, DeleteSavedViewMutationVariables>(DeleteSavedViewDocument, variables)(),
    ...options
  }
    )};

useDeleteSavedViewMutation.getKey = () => ['DeleteSavedView'];


useDeleteSavedViewMutation.fetcher = (variables: DeleteSavedViewMutationVariables, options?: RequestInit['headers']) => graphqlFetch<DeleteSavedViewMutation, DeleteSavedViewMutationVariables>(DeleteSavedViewDocument, variables, options);

export const StartHeraldEmailDocument = new TypedDocumentString(`
    mutation StartHeraldEmail($organizationId: String!, $savedViewId: UUID) {
  startHeraldEmail(organizationId: $organizationId, savedViewId: $savedViewId) {
    audienceId
    created
  }
}
    `);

export const useStartHeraldEmailMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<StartHeraldEmailMutation, TError, StartHeraldEmailMutationVariables, TContext>) => {
    
    return useMutation<StartHeraldEmailMutation, TError, StartHeraldEmailMutationVariables, TContext>(
      {
    mutationKey: ['StartHeraldEmail'],
    mutationFn: (variables?: StartHeraldEmailMutationVariables) => graphqlFetch<StartHeraldEmailMutation, StartHeraldEmailMutationVariables>(StartHeraldEmailDocument, variables)(),
    ...options
  }
    )};

useStartHeraldEmailMutation.getKey = () => ['StartHeraldEmail'];


useStartHeraldEmailMutation.fetcher = (variables: StartHeraldEmailMutationVariables, options?: RequestInit['headers']) => graphqlFetch<StartHeraldEmailMutation, StartHeraldEmailMutationVariables>(StartHeraldEmailDocument, variables, options);

export const WorkspaceProfileDocument = new TypedDocumentString(`
    query WorkspaceProfile($organizationId: String!) {
  organizationSettings(condition: { organizationId: $organizationId }, first: 1) {
    nodes {
      ...WorkspaceProfileFields
    }
  }
}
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
}`);

export const useWorkspaceProfileQuery = <
      TData = WorkspaceProfileQuery,
      TError = unknown
    >(
      variables: WorkspaceProfileQueryVariables,
      options?: Omit<UseQueryOptions<WorkspaceProfileQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<WorkspaceProfileQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<WorkspaceProfileQuery, TError, TData>(
      {
    queryKey: ['WorkspaceProfile', variables],
    queryFn: graphqlFetch<WorkspaceProfileQuery, WorkspaceProfileQueryVariables>(WorkspaceProfileDocument, variables),
    ...options
  }
    )};

useWorkspaceProfileQuery.getKey = (variables: WorkspaceProfileQueryVariables) => ['WorkspaceProfile', variables];

export const useSuspenseWorkspaceProfileQuery = <
      TData = WorkspaceProfileQuery,
      TError = unknown
    >(
      variables: WorkspaceProfileQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<WorkspaceProfileQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<WorkspaceProfileQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<WorkspaceProfileQuery, TError, TData>(
      {
    queryKey: ['WorkspaceProfile', variables],
    queryFn: graphqlFetch<WorkspaceProfileQuery, WorkspaceProfileQueryVariables>(WorkspaceProfileDocument, variables),
    ...options
  }
    )};

useSuspenseWorkspaceProfileQuery.getKey = (variables: WorkspaceProfileQueryVariables) => ['WorkspaceProfile', variables];

export const useInfiniteWorkspaceProfileQuery = <
      TData = InfiniteData<WorkspaceProfileQuery>,
      TError = unknown
    >(
      variables: WorkspaceProfileQueryVariables,
      options: Omit<UseInfiniteQueryOptions<WorkspaceProfileQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<WorkspaceProfileQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<WorkspaceProfileQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['WorkspaceProfile.infinite', variables],
      queryFn: (metaData) => graphqlFetch<WorkspaceProfileQuery, WorkspaceProfileQueryVariables>(WorkspaceProfileDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteWorkspaceProfileQuery.getKey = (variables: WorkspaceProfileQueryVariables) => ['WorkspaceProfile.infinite', variables];

export const useSuspenseInfiniteWorkspaceProfileQuery = <
      TData = InfiniteData<WorkspaceProfileQuery>,
      TError = unknown
    >(
      variables: WorkspaceProfileQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<WorkspaceProfileQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<WorkspaceProfileQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<WorkspaceProfileQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['WorkspaceProfile.infinite', variables],
      queryFn: (metaData) => graphqlFetch<WorkspaceProfileQuery, WorkspaceProfileQueryVariables>(WorkspaceProfileDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteWorkspaceProfileQuery.getKey = (variables: WorkspaceProfileQueryVariables) => ['WorkspaceProfile.infinite', variables];


useWorkspaceProfileQuery.fetcher = (variables: WorkspaceProfileQueryVariables, options?: RequestInit['headers']) => graphqlFetch<WorkspaceProfileQuery, WorkspaceProfileQueryVariables>(WorkspaceProfileDocument, variables, options);

export const CreateWorkspaceProfileDocument = new TypedDocumentString(`
    mutation CreateWorkspaceProfile($input: CreateOrganizationSettingInput!) {
  createOrganizationSetting(input: $input) {
    organizationSetting {
      ...WorkspaceProfileFields
    }
  }
}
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
}`);

export const useCreateWorkspaceProfileMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreateWorkspaceProfileMutation, TError, CreateWorkspaceProfileMutationVariables, TContext>) => {
    
    return useMutation<CreateWorkspaceProfileMutation, TError, CreateWorkspaceProfileMutationVariables, TContext>(
      {
    mutationKey: ['CreateWorkspaceProfile'],
    mutationFn: (variables?: CreateWorkspaceProfileMutationVariables) => graphqlFetch<CreateWorkspaceProfileMutation, CreateWorkspaceProfileMutationVariables>(CreateWorkspaceProfileDocument, variables)(),
    ...options
  }
    )};

useCreateWorkspaceProfileMutation.getKey = () => ['CreateWorkspaceProfile'];


useCreateWorkspaceProfileMutation.fetcher = (variables: CreateWorkspaceProfileMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreateWorkspaceProfileMutation, CreateWorkspaceProfileMutationVariables>(CreateWorkspaceProfileDocument, variables, options);

export const UpdateWorkspaceProfileDocument = new TypedDocumentString(`
    mutation UpdateWorkspaceProfile($input: UpdateOrganizationSettingInput!) {
  updateOrganizationSetting(input: $input) {
    organizationSetting {
      ...WorkspaceProfileFields
    }
  }
}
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
}`);

export const useUpdateWorkspaceProfileMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<UpdateWorkspaceProfileMutation, TError, UpdateWorkspaceProfileMutationVariables, TContext>) => {
    
    return useMutation<UpdateWorkspaceProfileMutation, TError, UpdateWorkspaceProfileMutationVariables, TContext>(
      {
    mutationKey: ['UpdateWorkspaceProfile'],
    mutationFn: (variables?: UpdateWorkspaceProfileMutationVariables) => graphqlFetch<UpdateWorkspaceProfileMutation, UpdateWorkspaceProfileMutationVariables>(UpdateWorkspaceProfileDocument, variables)(),
    ...options
  }
    )};

useUpdateWorkspaceProfileMutation.getKey = () => ['UpdateWorkspaceProfile'];


useUpdateWorkspaceProfileMutation.fetcher = (variables: UpdateWorkspaceProfileMutationVariables, options?: RequestInit['headers']) => graphqlFetch<UpdateWorkspaceProfileMutation, UpdateWorkspaceProfileMutationVariables>(UpdateWorkspaceProfileDocument, variables, options);

export const WorkspacePlanDocument = new TypedDocumentString(`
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
    `);

export const useWorkspacePlanQuery = <
      TData = WorkspacePlanQuery,
      TError = unknown
    >(
      variables: WorkspacePlanQueryVariables,
      options?: Omit<UseQueryOptions<WorkspacePlanQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<WorkspacePlanQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<WorkspacePlanQuery, TError, TData>(
      {
    queryKey: ['WorkspacePlan', variables],
    queryFn: graphqlFetch<WorkspacePlanQuery, WorkspacePlanQueryVariables>(WorkspacePlanDocument, variables),
    ...options
  }
    )};

useWorkspacePlanQuery.getKey = (variables: WorkspacePlanQueryVariables) => ['WorkspacePlan', variables];

export const useSuspenseWorkspacePlanQuery = <
      TData = WorkspacePlanQuery,
      TError = unknown
    >(
      variables: WorkspacePlanQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<WorkspacePlanQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<WorkspacePlanQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<WorkspacePlanQuery, TError, TData>(
      {
    queryKey: ['WorkspacePlan', variables],
    queryFn: graphqlFetch<WorkspacePlanQuery, WorkspacePlanQueryVariables>(WorkspacePlanDocument, variables),
    ...options
  }
    )};

useSuspenseWorkspacePlanQuery.getKey = (variables: WorkspacePlanQueryVariables) => ['WorkspacePlan', variables];

export const useInfiniteWorkspacePlanQuery = <
      TData = InfiniteData<WorkspacePlanQuery>,
      TError = unknown
    >(
      variables: WorkspacePlanQueryVariables,
      options: Omit<UseInfiniteQueryOptions<WorkspacePlanQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<WorkspacePlanQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<WorkspacePlanQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['WorkspacePlan.infinite', variables],
      queryFn: (metaData) => graphqlFetch<WorkspacePlanQuery, WorkspacePlanQueryVariables>(WorkspacePlanDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteWorkspacePlanQuery.getKey = (variables: WorkspacePlanQueryVariables) => ['WorkspacePlan.infinite', variables];

export const useSuspenseInfiniteWorkspacePlanQuery = <
      TData = InfiniteData<WorkspacePlanQuery>,
      TError = unknown
    >(
      variables: WorkspacePlanQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<WorkspacePlanQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<WorkspacePlanQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<WorkspacePlanQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['WorkspacePlan.infinite', variables],
      queryFn: (metaData) => graphqlFetch<WorkspacePlanQuery, WorkspacePlanQueryVariables>(WorkspacePlanDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteWorkspacePlanQuery.getKey = (variables: WorkspacePlanQueryVariables) => ['WorkspacePlan.infinite', variables];


useWorkspacePlanQuery.fetcher = (variables: WorkspacePlanQueryVariables, options?: RequestInit['headers']) => graphqlFetch<WorkspacePlanQuery, WorkspacePlanQueryVariables>(WorkspacePlanDocument, variables, options);

export const WorkspaceHiddenFieldsDocument = new TypedDocumentString(`
    query WorkspaceHiddenFields($organizationId: String!) {
  organizationSettings(condition: { organizationId: $organizationId }, first: 1) {
    nodes {
      rowId
      hiddenFields
    }
  }
}
    `);

export const useWorkspaceHiddenFieldsQuery = <
      TData = WorkspaceHiddenFieldsQuery,
      TError = unknown
    >(
      variables: WorkspaceHiddenFieldsQueryVariables,
      options?: Omit<UseQueryOptions<WorkspaceHiddenFieldsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<WorkspaceHiddenFieldsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<WorkspaceHiddenFieldsQuery, TError, TData>(
      {
    queryKey: ['WorkspaceHiddenFields', variables],
    queryFn: graphqlFetch<WorkspaceHiddenFieldsQuery, WorkspaceHiddenFieldsQueryVariables>(WorkspaceHiddenFieldsDocument, variables),
    ...options
  }
    )};

useWorkspaceHiddenFieldsQuery.getKey = (variables: WorkspaceHiddenFieldsQueryVariables) => ['WorkspaceHiddenFields', variables];

export const useSuspenseWorkspaceHiddenFieldsQuery = <
      TData = WorkspaceHiddenFieldsQuery,
      TError = unknown
    >(
      variables: WorkspaceHiddenFieldsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<WorkspaceHiddenFieldsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<WorkspaceHiddenFieldsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<WorkspaceHiddenFieldsQuery, TError, TData>(
      {
    queryKey: ['WorkspaceHiddenFields', variables],
    queryFn: graphqlFetch<WorkspaceHiddenFieldsQuery, WorkspaceHiddenFieldsQueryVariables>(WorkspaceHiddenFieldsDocument, variables),
    ...options
  }
    )};

useSuspenseWorkspaceHiddenFieldsQuery.getKey = (variables: WorkspaceHiddenFieldsQueryVariables) => ['WorkspaceHiddenFields', variables];

export const useInfiniteWorkspaceHiddenFieldsQuery = <
      TData = InfiniteData<WorkspaceHiddenFieldsQuery>,
      TError = unknown
    >(
      variables: WorkspaceHiddenFieldsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<WorkspaceHiddenFieldsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<WorkspaceHiddenFieldsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<WorkspaceHiddenFieldsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['WorkspaceHiddenFields.infinite', variables],
      queryFn: (metaData) => graphqlFetch<WorkspaceHiddenFieldsQuery, WorkspaceHiddenFieldsQueryVariables>(WorkspaceHiddenFieldsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteWorkspaceHiddenFieldsQuery.getKey = (variables: WorkspaceHiddenFieldsQueryVariables) => ['WorkspaceHiddenFields.infinite', variables];

export const useSuspenseInfiniteWorkspaceHiddenFieldsQuery = <
      TData = InfiniteData<WorkspaceHiddenFieldsQuery>,
      TError = unknown
    >(
      variables: WorkspaceHiddenFieldsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<WorkspaceHiddenFieldsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<WorkspaceHiddenFieldsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<WorkspaceHiddenFieldsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['WorkspaceHiddenFields.infinite', variables],
      queryFn: (metaData) => graphqlFetch<WorkspaceHiddenFieldsQuery, WorkspaceHiddenFieldsQueryVariables>(WorkspaceHiddenFieldsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteWorkspaceHiddenFieldsQuery.getKey = (variables: WorkspaceHiddenFieldsQueryVariables) => ['WorkspaceHiddenFields.infinite', variables];


useWorkspaceHiddenFieldsQuery.fetcher = (variables: WorkspaceHiddenFieldsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<WorkspaceHiddenFieldsQuery, WorkspaceHiddenFieldsQueryVariables>(WorkspaceHiddenFieldsDocument, variables, options);

export const CreateWorkspaceHiddenFieldsDocument = new TypedDocumentString(`
    mutation CreateWorkspaceHiddenFields($input: CreateOrganizationSettingInput!) {
  createOrganizationSetting(input: $input) {
    organizationSetting {
      rowId
      hiddenFields
    }
  }
}
    `);

export const useCreateWorkspaceHiddenFieldsMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreateWorkspaceHiddenFieldsMutation, TError, CreateWorkspaceHiddenFieldsMutationVariables, TContext>) => {
    
    return useMutation<CreateWorkspaceHiddenFieldsMutation, TError, CreateWorkspaceHiddenFieldsMutationVariables, TContext>(
      {
    mutationKey: ['CreateWorkspaceHiddenFields'],
    mutationFn: (variables?: CreateWorkspaceHiddenFieldsMutationVariables) => graphqlFetch<CreateWorkspaceHiddenFieldsMutation, CreateWorkspaceHiddenFieldsMutationVariables>(CreateWorkspaceHiddenFieldsDocument, variables)(),
    ...options
  }
    )};

useCreateWorkspaceHiddenFieldsMutation.getKey = () => ['CreateWorkspaceHiddenFields'];


useCreateWorkspaceHiddenFieldsMutation.fetcher = (variables: CreateWorkspaceHiddenFieldsMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreateWorkspaceHiddenFieldsMutation, CreateWorkspaceHiddenFieldsMutationVariables>(CreateWorkspaceHiddenFieldsDocument, variables, options);

export const UpdateWorkspaceHiddenFieldsDocument = new TypedDocumentString(`
    mutation UpdateWorkspaceHiddenFields($input: UpdateOrganizationSettingInput!) {
  updateOrganizationSetting(input: $input) {
    organizationSetting {
      rowId
      hiddenFields
    }
  }
}
    `);

export const useUpdateWorkspaceHiddenFieldsMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<UpdateWorkspaceHiddenFieldsMutation, TError, UpdateWorkspaceHiddenFieldsMutationVariables, TContext>) => {
    
    return useMutation<UpdateWorkspaceHiddenFieldsMutation, TError, UpdateWorkspaceHiddenFieldsMutationVariables, TContext>(
      {
    mutationKey: ['UpdateWorkspaceHiddenFields'],
    mutationFn: (variables?: UpdateWorkspaceHiddenFieldsMutationVariables) => graphqlFetch<UpdateWorkspaceHiddenFieldsMutation, UpdateWorkspaceHiddenFieldsMutationVariables>(UpdateWorkspaceHiddenFieldsDocument, variables)(),
    ...options
  }
    )};

useUpdateWorkspaceHiddenFieldsMutation.getKey = () => ['UpdateWorkspaceHiddenFields'];


useUpdateWorkspaceHiddenFieldsMutation.fetcher = (variables: UpdateWorkspaceHiddenFieldsMutationVariables, options?: RequestInit['headers']) => graphqlFetch<UpdateWorkspaceHiddenFieldsMutation, UpdateWorkspaceHiddenFieldsMutationVariables>(UpdateWorkspaceHiddenFieldsDocument, variables, options);

export const WorkspaceModulesDocument = new TypedDocumentString(`
    query WorkspaceModules($organizationId: String!) {
  workspaceModules(organizationId: $organizationId) {
    ...WorkspaceModuleFields
  }
}
    fragment WorkspaceModuleFields on WorkspaceModule {
  id
  label
  mode
  enabled
  available
  unavailableReason
}`);

export const useWorkspaceModulesQuery = <
      TData = WorkspaceModulesQuery,
      TError = unknown
    >(
      variables: WorkspaceModulesQueryVariables,
      options?: Omit<UseQueryOptions<WorkspaceModulesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<WorkspaceModulesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<WorkspaceModulesQuery, TError, TData>(
      {
    queryKey: ['WorkspaceModules', variables],
    queryFn: graphqlFetch<WorkspaceModulesQuery, WorkspaceModulesQueryVariables>(WorkspaceModulesDocument, variables),
    ...options
  }
    )};

useWorkspaceModulesQuery.getKey = (variables: WorkspaceModulesQueryVariables) => ['WorkspaceModules', variables];

export const useSuspenseWorkspaceModulesQuery = <
      TData = WorkspaceModulesQuery,
      TError = unknown
    >(
      variables: WorkspaceModulesQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<WorkspaceModulesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<WorkspaceModulesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<WorkspaceModulesQuery, TError, TData>(
      {
    queryKey: ['WorkspaceModules', variables],
    queryFn: graphqlFetch<WorkspaceModulesQuery, WorkspaceModulesQueryVariables>(WorkspaceModulesDocument, variables),
    ...options
  }
    )};

useSuspenseWorkspaceModulesQuery.getKey = (variables: WorkspaceModulesQueryVariables) => ['WorkspaceModules', variables];

export const useInfiniteWorkspaceModulesQuery = <
      TData = InfiniteData<WorkspaceModulesQuery>,
      TError = unknown
    >(
      variables: WorkspaceModulesQueryVariables,
      options: Omit<UseInfiniteQueryOptions<WorkspaceModulesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<WorkspaceModulesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<WorkspaceModulesQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['WorkspaceModules.infinite', variables],
      queryFn: (metaData) => graphqlFetch<WorkspaceModulesQuery, WorkspaceModulesQueryVariables>(WorkspaceModulesDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteWorkspaceModulesQuery.getKey = (variables: WorkspaceModulesQueryVariables) => ['WorkspaceModules.infinite', variables];

export const useSuspenseInfiniteWorkspaceModulesQuery = <
      TData = InfiniteData<WorkspaceModulesQuery>,
      TError = unknown
    >(
      variables: WorkspaceModulesQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<WorkspaceModulesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<WorkspaceModulesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<WorkspaceModulesQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['WorkspaceModules.infinite', variables],
      queryFn: (metaData) => graphqlFetch<WorkspaceModulesQuery, WorkspaceModulesQueryVariables>(WorkspaceModulesDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteWorkspaceModulesQuery.getKey = (variables: WorkspaceModulesQueryVariables) => ['WorkspaceModules.infinite', variables];


useWorkspaceModulesQuery.fetcher = (variables: WorkspaceModulesQueryVariables, options?: RequestInit['headers']) => graphqlFetch<WorkspaceModulesQuery, WorkspaceModulesQueryVariables>(WorkspaceModulesDocument, variables, options);

export const SetWorkspaceModuleDocument = new TypedDocumentString(`
    mutation SetWorkspaceModule($input: SetWorkspaceModuleInput!) {
  setWorkspaceModule(input: $input) {
    module {
      ...WorkspaceModuleFields
    }
  }
}
    fragment WorkspaceModuleFields on WorkspaceModule {
  id
  label
  mode
  enabled
  available
  unavailableReason
}`);

export const useSetWorkspaceModuleMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<SetWorkspaceModuleMutation, TError, SetWorkspaceModuleMutationVariables, TContext>) => {
    
    return useMutation<SetWorkspaceModuleMutation, TError, SetWorkspaceModuleMutationVariables, TContext>(
      {
    mutationKey: ['SetWorkspaceModule'],
    mutationFn: (variables?: SetWorkspaceModuleMutationVariables) => graphqlFetch<SetWorkspaceModuleMutation, SetWorkspaceModuleMutationVariables>(SetWorkspaceModuleDocument, variables)(),
    ...options
  }
    )};

useSetWorkspaceModuleMutation.getKey = () => ['SetWorkspaceModule'];


useSetWorkspaceModuleMutation.fetcher = (variables: SetWorkspaceModuleMutationVariables, options?: RequestInit['headers']) => graphqlFetch<SetWorkspaceModuleMutation, SetWorkspaceModuleMutationVariables>(SetWorkspaceModuleDocument, variables, options);
