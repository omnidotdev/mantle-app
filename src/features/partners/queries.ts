import { useRouteContext } from "@tanstack/react-router";
import { useMemo } from "react";

import { parseLevels } from "@/features/partners/levels";
import {
  CommissionRulesDocument,
  PartnerApplicationsDocument,
  PartnerConversionsDocument,
  PartnerPayoutsDocument,
  PartnersDocument,
  ReviewConversionsDocument,
  StatusCommissionsDocument,
  WorkspacePayoutsDocument,
  useCommissionRulesQuery,
  usePartnerApplicationsQuery,
  usePartnerConversionsQuery,
  usePartnerPayoutsQuery,
  usePartnerProgramsQuery,
  usePartnersQuery,
  useReviewConversionsQuery,
  useStatusCommissionsQuery,
  useWorkspacePayoutsQuery,
} from "@/generated/graphql";
import { fetchAllPages } from "@/lib/graphql/fetchAllPages";
import { graphqlFetch } from "@/lib/graphql/graphqlFetch";

import type { QueryClient, UseQueryOptions } from "@tanstack/react-query";
import type { Level } from "@/features/partners/levels";
import type {
  CommissionRuleFieldsFragment,
  CommissionRulesQuery,
  CommissionRulesQueryVariables,
  PartnerApplicationsQuery,
  PartnerApplicationsQueryVariables,
  PartnerConversionsQuery,
  PartnerConversionsQueryVariables,
  PartnerFieldsFragment,
  PartnerPayoutsQuery,
  PartnerPayoutsQueryVariables,
  PartnerProgramFieldsFragment,
  PartnersQuery,
  PartnersQueryVariables,
  ReviewConversionsQuery,
  ReviewConversionsQueryVariables,
  StatusCommissionsQuery,
  StatusCommissionsQueryVariables,
  WorkspacePayoutsQuery,
  WorkspacePayoutsQueryVariables,
} from "@/generated/graphql";

/**
 * Partners data, read in full. The API serves at most 100 rows per request,
 * so the list hooks follow every page; query keys match the generated hooks,
 * so `use*Query.getKey` still invalidates them
 */

type ListOptions<TQuery> = Omit<
  UseQueryOptions<TQuery, unknown, TQuery>,
  "queryKey" | "queryFn"
>;

/** Every partner in a workspace, with their contact and codes */
export const useAllPartners = (
  variables: PartnersQueryVariables,
  options?: ListOptions<PartnersQuery>,
) =>
  usePartnersQuery<PartnersQuery>(variables, {
    ...options,
    queryFn: async (): Promise<PartnersQuery> => ({
      partners: await fetchAllPages(async (page) => {
        const data = await graphqlFetch<PartnersQuery, PartnersQueryVariables>(
          PartnersDocument.toString(),
          { ...variables, ...page },
        )();
        return data.partners;
      }),
    }),
  });

/** Every commission rule in a workspace (program defaults and custom deals) */
export const useAllCommissionRules = (
  variables: CommissionRulesQueryVariables,
  options?: ListOptions<CommissionRulesQuery>,
) =>
  useCommissionRulesQuery<CommissionRulesQuery>(variables, {
    ...options,
    queryFn: async (): Promise<CommissionRulesQuery> => ({
      commissionRules: await fetchAllPages(async (page) => {
        const data = await graphqlFetch<
          CommissionRulesQuery,
          CommissionRulesQueryVariables
        >(CommissionRulesDocument.toString(), { ...variables, ...page })();
        return data.commissionRules;
      }),
    }),
  });

/** Every application to a workspace's partner program */
export const useAllPartnerApplications = (
  variables: PartnerApplicationsQueryVariables,
  options?: ListOptions<PartnerApplicationsQuery>,
) =>
  usePartnerApplicationsQuery<PartnerApplicationsQuery>(variables, {
    ...options,
    queryFn: async (): Promise<PartnerApplicationsQuery> => ({
      partnerApplications: await fetchAllPages(async (page) => {
        const data = await graphqlFetch<
          PartnerApplicationsQuery,
          PartnerApplicationsQueryVariables
        >(PartnerApplicationsDocument.toString(), { ...variables, ...page })();
        return data.partnerApplications;
      }),
    }),
  });

/** Every sale credited to a partner, newest first */
export const useAllPartnerConversions = (
  variables: PartnerConversionsQueryVariables,
  options?: ListOptions<PartnerConversionsQuery>,
) =>
  usePartnerConversionsQuery<PartnerConversionsQuery>(variables, {
    ...options,
    queryFn: async (): Promise<PartnerConversionsQuery> => ({
      conversions: await fetchAllPages(async (page) => {
        const data = await graphqlFetch<
          PartnerConversionsQuery,
          PartnerConversionsQueryVariables
        >(PartnerConversionsDocument.toString(), { ...variables, ...page })();
        return data.conversions;
      }),
    }),
  });

/** Every payment recorded for a partner */
export const useAllPartnerPayouts = (
  variables: PartnerPayoutsQueryVariables,
  options?: ListOptions<PartnerPayoutsQuery>,
) =>
  usePartnerPayoutsQuery<PartnerPayoutsQuery>(variables, {
    ...options,
    queryFn: async (): Promise<PartnerPayoutsQuery> => ({
      payouts: await fetchAllPages(async (page) => {
        const data = await graphqlFetch<
          PartnerPayoutsQuery,
          PartnerPayoutsQueryVariables
        >(PartnerPayoutsDocument.toString(), { ...variables, ...page })();
        return data.payouts;
      }),
    }),
  });

/** Every order held for review in a workspace, newest first */
export const useAllReviewConversions = (
  variables: ReviewConversionsQueryVariables,
  options?: ListOptions<ReviewConversionsQuery>,
) =>
  useReviewConversionsQuery<ReviewConversionsQuery>(variables, {
    ...options,
    queryFn: async (): Promise<ReviewConversionsQuery> => ({
      conversions: await fetchAllPages(async (page) => {
        const data = await graphqlFetch<
          ReviewConversionsQuery,
          ReviewConversionsQueryVariables
        >(ReviewConversionsDocument.toString(), { ...variables, ...page })();
        return data.conversions;
      }),
    }),
  });

/** Every commission in a workspace with one status, earliest hold first */
export const useAllStatusCommissions = (
  variables: StatusCommissionsQueryVariables,
  options?: ListOptions<StatusCommissionsQuery>,
) =>
  useStatusCommissionsQuery<StatusCommissionsQuery>(variables, {
    ...options,
    queryFn: async (): Promise<StatusCommissionsQuery> => ({
      commissions: await fetchAllPages(async (page) => {
        const data = await graphqlFetch<
          StatusCommissionsQuery,
          StatusCommissionsQueryVariables
        >(StatusCommissionsDocument.toString(), { ...variables, ...page })();
        return data.commissions;
      }),
    }),
  });

/** Every payment recorded in a workspace */
export const useAllWorkspacePayouts = (
  variables: WorkspacePayoutsQueryVariables,
  options?: ListOptions<WorkspacePayoutsQuery>,
) =>
  useWorkspacePayoutsQuery<WorkspacePayoutsQuery>(variables, {
    ...options,
    queryFn: async (): Promise<WorkspacePayoutsQuery> => ({
      payouts: await fetchAllPages(async (page) => {
        const data = await graphqlFetch<
          WorkspacePayoutsQuery,
          WorkspacePayoutsQueryVariables
        >(WorkspacePayoutsDocument.toString(), { ...variables, ...page })();
        return data.payouts;
      }),
    }),
  });

/** Queries the partner ledger feeds (statements, orders, commissions, payments) */
const PARTNER_LEDGER_KEYS = [
  "PartnerStatements",
  "PartnerConversions",
  "PartnerPayouts",
  "ReviewConversions",
  "StatusCommissions",
  "WorkspacePayouts",
  "Partners",
  "Partner",
] as const;

/** Refetch the ledger after an import, decision, approval, or payment */
export const refreshPartnerLedger = (queryClient: QueryClient) =>
  Promise.all(
    PARTNER_LEDGER_KEYS.map((key) =>
      queryClient.invalidateQueries({ queryKey: [key] }),
    ),
  );

/** A commission rule read for display and editing */
export interface RuleView {
  rowId: string;
  partnerId: string | null;
  rate: string | null;
  levels: Level[] | null;
}

const toRuleView = (rule: CommissionRuleFieldsFragment): RuleView => ({
  rowId: rule.rowId,
  partnerId: rule.partnerId ?? null,
  rate: rule.rate ?? null,
  levels: parseLevels(rule.levels),
});

/**
 * The workspace's partner program (the first one; plans above Free may hold
 * more later), its default commission rule, and every partner's own rule
 */
export const usePartnerProgram = (organizationId: string | undefined) => {
  const enabled = !!organizationId;
  const variables = { organizationId: organizationId ?? "" };

  const programs = usePartnerProgramsQuery(variables, { enabled });
  const rules = useAllCommissionRules(variables, { enabled });

  return useMemo(() => {
    const program: PartnerProgramFieldsFragment | null =
      (programs.data?.partnerPrograms?.nodes ?? [])
        .flatMap((node) => (node ? [node] : []))
        .sort((a, b) =>
          String(a.createdAt ?? "").localeCompare(String(b.createdAt ?? "")),
        )[0] ?? null;

    const programRules = (rules.data?.commissionRules?.nodes ?? []).flatMap(
      (node) => (node && node.programId === program?.rowId ? [node] : []),
    );

    const defaultRule = programRules.find((rule) => !rule.partnerId);

    return {
      program,
      defaultRule: defaultRule ? toRuleView(defaultRule) : null,
      partnerRules: new Map(
        programRules.flatMap((rule) =>
          rule.partnerId ? [[rule.partnerId, toRuleView(rule)] as const] : [],
        ),
      ),
      isLoading: programs.isLoading || rules.isLoading,
    };
  }, [programs.data, programs.isLoading, rules.data, rules.isLoading]);
};

/** Owners and admins manage the program, custom deals, and payouts */
export const useCanManagePartners = () => {
  const { session, organizationId } = useRouteContext({
    from: "/_app/@{$workspaceSlug}",
  });
  const roles =
    session?.organizations?.find((org) => org.id === organizationId)?.roles ??
    [];

  return roles.includes("owner") || roles.includes("admin");
};

/** The partners in a list, without the gaps a connection may hold */
export const partnerNodes = (
  data: PartnersQuery | undefined,
): PartnerFieldsFragment[] =>
  (data?.partners?.nodes ?? []).flatMap((node) => (node ? [node] : []));
