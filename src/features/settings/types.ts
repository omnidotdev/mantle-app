type OrganizationProfile = {
  id: string;
  organizationId: string;
  companyName: string;
  contactName: string;
  contactTitle: string | null;
  /** The owner's title beside their name when they countersign agreements */
  signerTitle: string | null;
  /**
   * Where the company was formed and what kind of entity it is, and its
   * privacy policy, as partner agreements state them
   */
  stateOfFormation: string | null;
  entityType: string | null;
  privacyUrl: string | null;
  /**
   * The workspace's IANA time zone (e.g. America/Chicago): the days it
   * records, such as signed and paid days, are its days. UTC when null
   */
  timezone: string | null;
  email: string;
  phone: string | null;
  website: string | null;
  addressLine1: string | null;
  addressLine2: string | null;
  city: string | null;
  state: string | null;
  postalCode: string | null;
  country: string | null;
  logoUrl: string | null;
  registrationState: string | null;
  accentColor: string | null;
  createdAt: string;
  updatedAt: string;
};

export type { OrganizationProfile };
