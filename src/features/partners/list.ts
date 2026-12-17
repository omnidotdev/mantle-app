import { partnerDisplayName } from "@/features/partners/partner";

/** One row of the partners list */
export interface PartnerListRow {
  id: string;
  name: string;
  status: string;
  /** Active codes */
  codes: string[];
  lifetimeSales: number;
  currentRate: number;
  conversionCount: number;
  pendingCount: number;
  pendingAmount: number;
  owed: number;
  payNow: boolean;
  /** An ended partner's final payment, paid even below the minimum */
  finalPayment: boolean;
  reviewCount: number;
  /** The agreement version they were sent, when Mantle keeps their copy */
  agreementVersion: number | null;
  /** They were sent an older version than the program's */
  agreementOutdated: boolean;
}

interface ListPartner {
  rowId: string;
  programId: string;
  status: string;
  person?: {
    firstName?: string | null;
    middleName?: string | null;
    lastName?: string | null;
  } | null;
  company?: { name?: string | null } | null;
  referralCodes: { nodes: ({ code: string; active: boolean } | null)[] };
  agreementTermsVersion?: number | null;
}

interface ListStatement {
  partnerId: string;
  lifetimeSales: string;
  currentRate: string;
  owed: string;
  payNow: boolean;
  finalPayment: boolean;
  pendingCount: number;
  pendingAmount: string;
  reviewCount: number;
  conversionCount: number;
}

/**
 * The program's partners with their earnings, current partners first, each
 * group by name. A partner without a statement yet shows zeros
 */
export const partnerListRows = (
  partners: ListPartner[],
  statements: ListStatement[],
  programId: string,
  /** The program's agreement version */
  programVersion?: number | null,
): PartnerListRow[] => {
  const byPartner = new Map(statements.map((s) => [s.partnerId, s]));

  return partners
    .filter((partner) => partner.programId === programId)
    .map((partner) => {
      const s = byPartner.get(partner.rowId);

      return {
        id: partner.rowId,
        name: partnerDisplayName(partner),
        status: partner.status,
        codes: partner.referralCodes.nodes.flatMap((code) =>
          code?.active ? [code.code] : [],
        ),
        lifetimeSales: Number(s?.lifetimeSales ?? 0),
        currentRate: Number(s?.currentRate ?? 0),
        conversionCount: s?.conversionCount ?? 0,
        pendingCount: s?.pendingCount ?? 0,
        pendingAmount: Number(s?.pendingAmount ?? 0),
        owed: Number(s?.owed ?? 0),
        payNow: s?.payNow ?? false,
        finalPayment: s?.finalPayment ?? false,
        reviewCount: s?.reviewCount ?? 0,
        agreementVersion: partner.agreementTermsVersion ?? null,
        agreementOutdated:
          partner.agreementTermsVersion != null &&
          programVersion != null &&
          partner.agreementTermsVersion < programVersion,
      };
    })
    .sort(
      (a, b) =>
        Number(a.status === "removed") - Number(b.status === "removed") ||
        a.name.localeCompare(b.name),
    );
};
