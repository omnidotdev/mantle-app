// @ts-nocheck
import { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
import { useQuery, useSuspenseQuery, useInfiniteQuery, useSuspenseInfiniteQuery, useMutation, UseQueryOptions, UseSuspenseQueryOptions, UseInfiniteQueryOptions, InfiniteData, UseSuspenseInfiniteQueryOptions, UseMutationOptions } from '@tanstack/react-query';
import { graphqlFetch } from '@/lib/graphql/graphqlFetch';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AddEmailCampaignRecipientsInput = {
  campaignId: string;
  personIds: Array<string>;
};

export type ApplyInvoiceCreditInput = {
  amount: string;
  invoiceId: string;
  note?: string | null | undefined;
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

export type ConnectHeraldInput = {
  apiKey: string;
  organizationId: string;
};

export type ConnectReplyMailboxInput = {
  host: string;
  organizationId: string;
  password: string;
  port: number;
  username: string;
};

export type ConvertQuoteToInvoiceInput = {
  quoteId: string;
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

/** All input for the create `EmailCampaign` mutation. */
export type CreateEmailCampaignInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** The `EmailCampaign` to be created by this mutation. */
  emailCampaign: EmailCampaignInput;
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

/** All input for the `deleteEmailRecipient` mutation. */
export type DeleteEmailRecipientInput = {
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

/** All input for the `deleteSavedView` mutation. */
export type DeleteSavedViewInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  rowId: string;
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

/** An input for mutations affecting `EmailCampaign` */
export type EmailCampaignInput = {
  createdAt?: Date | null | undefined;
  fromAddress: string;
  html?: string | null | undefined;
  name: string;
  organizationId: string;
  replyTo?: string | null | undefined;
  rowId?: string | null | undefined;
  subject: string;
  text?: string | null | undefined;
  updatedAt?: Date | null | undefined;
};

/** Represents an update to a `EmailCampaign`. Fields that are set will be updated. */
export type EmailCampaignPatch = {
  createdAt?: Date | null | undefined;
  fromAddress?: string | null | undefined;
  html?: string | null | undefined;
  name?: string | null | undefined;
  replyTo?: string | null | undefined;
  rowId?: string | null | undefined;
  subject?: string | null | undefined;
  text?: string | null | undefined;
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
  hiddenFields?: unknown;
  logoUrl?: string | null | undefined;
  organizationId: string;
  phone?: string | null | undefined;
  postalCode?: string | null | undefined;
  registrationState?: string | null | undefined;
  rowId?: string | null | undefined;
  state?: string | null | undefined;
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
  hiddenFields?: unknown;
  logoUrl?: string | null | undefined;
  phone?: string | null | undefined;
  postalCode?: string | null | undefined;
  registrationState?: string | null | undefined;
  rowId?: string | null | undefined;
  state?: string | null | undefined;
  updatedAt?: Date | null | undefined;
  website?: string | null | undefined;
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

export type SendEmailCampaignInput = {
  campaignId: string;
  /** Send at this time instead of now (the campaign waits as scheduled) */
  sendAt?: Date | null | undefined;
  /** Send one preview copy here instead of sending the campaign */
  testEmail?: string | null | undefined;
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

/** All input for the `updateEmailCampaign` mutation. */
export type UpdateEmailCampaignInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: string | null | undefined;
  /** An object where the defined keys will be set on the `EmailCampaign` being updated. */
  patch: EmailCampaignPatch;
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


export type EmailSendingQuery = { emailSending: { connected: boolean, domains: Array<string>, replyTracking: boolean, contactsLinked: boolean } };

export type CreateEmailCampaignMutationVariables = Exact<{
  input: CreateEmailCampaignInput;
}>;


export type CreateEmailCampaignMutation = { createEmailCampaign: { emailCampaign: { rowId: string } | null } | null };

export type UpdateEmailCampaignMutationVariables = Exact<{
  input: UpdateEmailCampaignInput;
}>;


export type UpdateEmailCampaignMutation = { updateEmailCampaign: { emailCampaign: { rowId: string } | null } | null };

export type DeleteEmailCampaignMutationVariables = Exact<{
  input: DeleteEmailCampaignInput;
}>;


export type DeleteEmailCampaignMutation = { deleteEmailCampaign: { deletedEmailCampaignId: string | null } | null };

export type UpdateEmailRecipientMutationVariables = Exact<{
  input: UpdateEmailRecipientInput;
}>;


export type UpdateEmailRecipientMutation = { updateEmailRecipient: { emailRecipient: { rowId: string, repliedAt: string | null } | null } | null };

export type DeleteEmailRecipientMutationVariables = Exact<{
  input: DeleteEmailRecipientInput;
}>;


export type DeleteEmailRecipientMutation = { deleteEmailRecipient: { deletedEmailRecipientId: string | null } | null };

export type AddEmailCampaignRecipientsMutationVariables = Exact<{
  input: AddEmailCampaignRecipientsInput;
}>;


export type AddEmailCampaignRecipientsMutation = { addEmailCampaignRecipients: { added: number, skipped: number } };

export type SendEmailCampaignMutationVariables = Exact<{
  input: SendEmailCampaignInput;
}>;


export type SendEmailCampaignMutation = { sendEmailCampaign: { sent: number, failed: number, scheduledAt: string | null } };

export type CancelScheduledEmailCampaignMutationVariables = Exact<{
  campaignId: string;
}>;


export type CancelScheduledEmailCampaignMutation = { cancelScheduledEmailCampaign: boolean };

export type ConnectHeraldMutationVariables = Exact<{
  input: ConnectHeraldInput;
}>;


export type ConnectHeraldMutation = { connectHerald: { connected: boolean, domains: Array<string>, replyTracking: boolean, contactsLinked: boolean } };

export type LinkHeraldContactsMutationVariables = Exact<{
  organizationId: string;
}>;


export type LinkHeraldContactsMutation = { linkHeraldContacts: { connected: boolean, domains: Array<string>, replyTracking: boolean, contactsLinked: boolean } };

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

export type AllPeopleQueryVariables = Exact<{
  organizationId: string;
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type AllPeopleQuery = { people: { pageInfo: { hasNextPage: boolean, endCursor: string | null }, nodes: Array<{ rowId: string, organizationId: string, firstName: string, lastName: string, emails: Array<string | null> | null, phone: string | null, internal: boolean, emailConsent: boolean, avatarUrl: string | null, tags: Array<string | null> | null, notes: string | null, referredById: string | null, customFields: unknown, createdAt: string | null, updatedAt: string | null } | null> } | null };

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

export type AllProductsQueryVariables = Exact<{
  organizationId: string;
}>;


export type AllProductsQuery = { products: { nodes: Array<{ rowId: string, organizationId: string, name: string, description: string | null, sku: string | null, unitPrice: string | null, currentQuantity: number | null, lowStockThreshold: number | null, isActive: boolean | null, createdAt: string | null, updatedAt: string | null } | null> } | null };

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

export type ConnectReplyMailboxMutationVariables = Exact<{
  input: ConnectReplyMailboxInput;
}>;


export type ConnectReplyMailboxMutation = { connectReplyMailbox: { connected: boolean, domains: Array<string>, replyTracking: boolean } };

export type CheckCampaignRepliesMutationVariables = Exact<{
  campaignId: string;
}>;


export type CheckCampaignRepliesMutation = { checkCampaignReplies: number };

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

export type WorkspaceProfileFieldsFragment = { rowId: string, organizationId: string, accentColor: string | null, companyName: string | null, contactName: string | null, contactTitle: string | null, email: string | null, phone: string | null, website: string | null, addressLine1: string | null, addressLine2: string | null, city: string | null, state: string | null, postalCode: string | null, country: string | null, logoUrl: string | null, registrationState: string | null, createdAt: string | null, updatedAt: string | null };

export type WorkspaceProfileQueryVariables = Exact<{
  organizationId: string;
}>;


export type WorkspaceProfileQuery = { organizationSettings: { nodes: Array<{ rowId: string, organizationId: string, accentColor: string | null, companyName: string | null, contactName: string | null, contactTitle: string | null, email: string | null, phone: string | null, website: string | null, addressLine1: string | null, addressLine2: string | null, city: string | null, state: string | null, postalCode: string | null, country: string | null, logoUrl: string | null, registrationState: string | null, createdAt: string | null, updatedAt: string | null } | null> } | null };

export type CreateWorkspaceProfileMutationVariables = Exact<{
  input: CreateOrganizationSettingInput;
}>;


export type CreateWorkspaceProfileMutation = { createOrganizationSetting: { organizationSetting: { rowId: string, organizationId: string, accentColor: string | null, companyName: string | null, contactName: string | null, contactTitle: string | null, email: string | null, phone: string | null, website: string | null, addressLine1: string | null, addressLine2: string | null, city: string | null, state: string | null, postalCode: string | null, country: string | null, logoUrl: string | null, registrationState: string | null, createdAt: string | null, updatedAt: string | null } | null } | null };

export type UpdateWorkspaceProfileMutationVariables = Exact<{
  input: UpdateOrganizationSettingInput;
}>;


export type UpdateWorkspaceProfileMutation = { updateOrganizationSetting: { organizationSetting: { rowId: string, organizationId: string, accentColor: string | null, companyName: string | null, contactName: string | null, contactTitle: string | null, email: string | null, phone: string | null, website: string | null, addressLine1: string | null, addressLine2: string | null, city: string | null, state: string | null, postalCode: string | null, country: string | null, logoUrl: string | null, registrationState: string | null, createdAt: string | null, updatedAt: string | null } | null } | null };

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
export const WorkspaceProfileFieldsFragmentDoc = new TypedDocumentString(`
    fragment WorkspaceProfileFields on OrganizationSetting {
  rowId
  organizationId
  accentColor
  companyName
  contactName
  contactTitle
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
    replyTracking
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

export const CreateEmailCampaignDocument = new TypedDocumentString(`
    mutation CreateEmailCampaign($input: CreateEmailCampaignInput!) {
  createEmailCampaign(input: $input) {
    emailCampaign {
      rowId
    }
  }
}
    `);

export const useCreateEmailCampaignMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CreateEmailCampaignMutation, TError, CreateEmailCampaignMutationVariables, TContext>) => {
    
    return useMutation<CreateEmailCampaignMutation, TError, CreateEmailCampaignMutationVariables, TContext>(
      {
    mutationKey: ['CreateEmailCampaign'],
    mutationFn: (variables?: CreateEmailCampaignMutationVariables) => graphqlFetch<CreateEmailCampaignMutation, CreateEmailCampaignMutationVariables>(CreateEmailCampaignDocument, variables)(),
    ...options
  }
    )};

useCreateEmailCampaignMutation.getKey = () => ['CreateEmailCampaign'];


useCreateEmailCampaignMutation.fetcher = (variables: CreateEmailCampaignMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CreateEmailCampaignMutation, CreateEmailCampaignMutationVariables>(CreateEmailCampaignDocument, variables, options);

export const UpdateEmailCampaignDocument = new TypedDocumentString(`
    mutation UpdateEmailCampaign($input: UpdateEmailCampaignInput!) {
  updateEmailCampaign(input: $input) {
    emailCampaign {
      rowId
    }
  }
}
    `);

export const useUpdateEmailCampaignMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<UpdateEmailCampaignMutation, TError, UpdateEmailCampaignMutationVariables, TContext>) => {
    
    return useMutation<UpdateEmailCampaignMutation, TError, UpdateEmailCampaignMutationVariables, TContext>(
      {
    mutationKey: ['UpdateEmailCampaign'],
    mutationFn: (variables?: UpdateEmailCampaignMutationVariables) => graphqlFetch<UpdateEmailCampaignMutation, UpdateEmailCampaignMutationVariables>(UpdateEmailCampaignDocument, variables)(),
    ...options
  }
    )};

useUpdateEmailCampaignMutation.getKey = () => ['UpdateEmailCampaign'];


useUpdateEmailCampaignMutation.fetcher = (variables: UpdateEmailCampaignMutationVariables, options?: RequestInit['headers']) => graphqlFetch<UpdateEmailCampaignMutation, UpdateEmailCampaignMutationVariables>(UpdateEmailCampaignDocument, variables, options);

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

export const DeleteEmailRecipientDocument = new TypedDocumentString(`
    mutation DeleteEmailRecipient($input: DeleteEmailRecipientInput!) {
  deleteEmailRecipient(input: $input) {
    deletedEmailRecipientId
  }
}
    `);

export const useDeleteEmailRecipientMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<DeleteEmailRecipientMutation, TError, DeleteEmailRecipientMutationVariables, TContext>) => {
    
    return useMutation<DeleteEmailRecipientMutation, TError, DeleteEmailRecipientMutationVariables, TContext>(
      {
    mutationKey: ['DeleteEmailRecipient'],
    mutationFn: (variables?: DeleteEmailRecipientMutationVariables) => graphqlFetch<DeleteEmailRecipientMutation, DeleteEmailRecipientMutationVariables>(DeleteEmailRecipientDocument, variables)(),
    ...options
  }
    )};

useDeleteEmailRecipientMutation.getKey = () => ['DeleteEmailRecipient'];


useDeleteEmailRecipientMutation.fetcher = (variables: DeleteEmailRecipientMutationVariables, options?: RequestInit['headers']) => graphqlFetch<DeleteEmailRecipientMutation, DeleteEmailRecipientMutationVariables>(DeleteEmailRecipientDocument, variables, options);

export const AddEmailCampaignRecipientsDocument = new TypedDocumentString(`
    mutation AddEmailCampaignRecipients($input: AddEmailCampaignRecipientsInput!) {
  addEmailCampaignRecipients(input: $input) {
    added
    skipped
  }
}
    `);

export const useAddEmailCampaignRecipientsMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<AddEmailCampaignRecipientsMutation, TError, AddEmailCampaignRecipientsMutationVariables, TContext>) => {
    
    return useMutation<AddEmailCampaignRecipientsMutation, TError, AddEmailCampaignRecipientsMutationVariables, TContext>(
      {
    mutationKey: ['AddEmailCampaignRecipients'],
    mutationFn: (variables?: AddEmailCampaignRecipientsMutationVariables) => graphqlFetch<AddEmailCampaignRecipientsMutation, AddEmailCampaignRecipientsMutationVariables>(AddEmailCampaignRecipientsDocument, variables)(),
    ...options
  }
    )};

useAddEmailCampaignRecipientsMutation.getKey = () => ['AddEmailCampaignRecipients'];


useAddEmailCampaignRecipientsMutation.fetcher = (variables: AddEmailCampaignRecipientsMutationVariables, options?: RequestInit['headers']) => graphqlFetch<AddEmailCampaignRecipientsMutation, AddEmailCampaignRecipientsMutationVariables>(AddEmailCampaignRecipientsDocument, variables, options);

export const SendEmailCampaignDocument = new TypedDocumentString(`
    mutation SendEmailCampaign($input: SendEmailCampaignInput!) {
  sendEmailCampaign(input: $input) {
    sent
    failed
    scheduledAt
  }
}
    `);

export const useSendEmailCampaignMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<SendEmailCampaignMutation, TError, SendEmailCampaignMutationVariables, TContext>) => {
    
    return useMutation<SendEmailCampaignMutation, TError, SendEmailCampaignMutationVariables, TContext>(
      {
    mutationKey: ['SendEmailCampaign'],
    mutationFn: (variables?: SendEmailCampaignMutationVariables) => graphqlFetch<SendEmailCampaignMutation, SendEmailCampaignMutationVariables>(SendEmailCampaignDocument, variables)(),
    ...options
  }
    )};

useSendEmailCampaignMutation.getKey = () => ['SendEmailCampaign'];


useSendEmailCampaignMutation.fetcher = (variables: SendEmailCampaignMutationVariables, options?: RequestInit['headers']) => graphqlFetch<SendEmailCampaignMutation, SendEmailCampaignMutationVariables>(SendEmailCampaignDocument, variables, options);

export const CancelScheduledEmailCampaignDocument = new TypedDocumentString(`
    mutation CancelScheduledEmailCampaign($campaignId: UUID!) {
  cancelScheduledEmailCampaign(campaignId: $campaignId)
}
    `);

export const useCancelScheduledEmailCampaignMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CancelScheduledEmailCampaignMutation, TError, CancelScheduledEmailCampaignMutationVariables, TContext>) => {
    
    return useMutation<CancelScheduledEmailCampaignMutation, TError, CancelScheduledEmailCampaignMutationVariables, TContext>(
      {
    mutationKey: ['CancelScheduledEmailCampaign'],
    mutationFn: (variables?: CancelScheduledEmailCampaignMutationVariables) => graphqlFetch<CancelScheduledEmailCampaignMutation, CancelScheduledEmailCampaignMutationVariables>(CancelScheduledEmailCampaignDocument, variables)(),
    ...options
  }
    )};

useCancelScheduledEmailCampaignMutation.getKey = () => ['CancelScheduledEmailCampaign'];


useCancelScheduledEmailCampaignMutation.fetcher = (variables: CancelScheduledEmailCampaignMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CancelScheduledEmailCampaignMutation, CancelScheduledEmailCampaignMutationVariables>(CancelScheduledEmailCampaignDocument, variables, options);

export const ConnectHeraldDocument = new TypedDocumentString(`
    mutation ConnectHerald($input: ConnectHeraldInput!) {
  connectHerald(input: $input) {
    connected
    domains
    replyTracking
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
    replyTracking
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

export const ConnectReplyMailboxDocument = new TypedDocumentString(`
    mutation ConnectReplyMailbox($input: ConnectReplyMailboxInput!) {
  connectReplyMailbox(input: $input) {
    connected
    domains
    replyTracking
  }
}
    `);

export const useConnectReplyMailboxMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<ConnectReplyMailboxMutation, TError, ConnectReplyMailboxMutationVariables, TContext>) => {
    
    return useMutation<ConnectReplyMailboxMutation, TError, ConnectReplyMailboxMutationVariables, TContext>(
      {
    mutationKey: ['ConnectReplyMailbox'],
    mutationFn: (variables?: ConnectReplyMailboxMutationVariables) => graphqlFetch<ConnectReplyMailboxMutation, ConnectReplyMailboxMutationVariables>(ConnectReplyMailboxDocument, variables)(),
    ...options
  }
    )};

useConnectReplyMailboxMutation.getKey = () => ['ConnectReplyMailbox'];


useConnectReplyMailboxMutation.fetcher = (variables: ConnectReplyMailboxMutationVariables, options?: RequestInit['headers']) => graphqlFetch<ConnectReplyMailboxMutation, ConnectReplyMailboxMutationVariables>(ConnectReplyMailboxDocument, variables, options);

export const CheckCampaignRepliesDocument = new TypedDocumentString(`
    mutation CheckCampaignReplies($campaignId: UUID!) {
  checkCampaignReplies(campaignId: $campaignId)
}
    `);

export const useCheckCampaignRepliesMutation = <
      TError = unknown,
      TContext = unknown
    >(options?: UseMutationOptions<CheckCampaignRepliesMutation, TError, CheckCampaignRepliesMutationVariables, TContext>) => {
    
    return useMutation<CheckCampaignRepliesMutation, TError, CheckCampaignRepliesMutationVariables, TContext>(
      {
    mutationKey: ['CheckCampaignReplies'],
    mutationFn: (variables?: CheckCampaignRepliesMutationVariables) => graphqlFetch<CheckCampaignRepliesMutation, CheckCampaignRepliesMutationVariables>(CheckCampaignRepliesDocument, variables)(),
    ...options
  }
    )};

useCheckCampaignRepliesMutation.getKey = () => ['CheckCampaignReplies'];


useCheckCampaignRepliesMutation.fetcher = (variables: CheckCampaignRepliesMutationVariables, options?: RequestInit['headers']) => graphqlFetch<CheckCampaignRepliesMutation, CheckCampaignRepliesMutationVariables>(CheckCampaignRepliesDocument, variables, options);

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
