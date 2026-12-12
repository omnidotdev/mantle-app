import {
  AllCompaniesDocument,
  AllPeopleDocument,
  CompanyMembersByCompanyDocument,
  CompanyMembersByPersonDocument,
  HeraldEmailActivityDocument,
  PaidInvoiceTotalsDocument,
  WorkspaceCompanyMembersDocument,
  WorkspaceEmailEngagementDocument,
  useAllCompaniesQuery,
  useAllPeopleQuery,
  useCompanyMembersByCompanyQuery,
  useCompanyMembersByPersonQuery,
  useHeraldEmailActivityQuery,
  usePaidInvoiceTotalsQuery,
  useWorkspaceCompanyMembersQuery,
  useWorkspaceEmailEngagementQuery,
} from "@/generated/graphql";
import { fetchAllPages } from "@/lib/graphql/fetchAllPages";
import { graphqlFetch } from "@/lib/graphql/graphqlFetch";

import type { UseQueryOptions } from "@tanstack/react-query";
import type {
  AllCompaniesQuery,
  AllCompaniesQueryVariables,
  AllPeopleQuery,
  AllPeopleQueryVariables,
  CompanyMembersByCompanyQuery,
  CompanyMembersByCompanyQueryVariables,
  CompanyMembersByPersonQuery,
  CompanyMembersByPersonQueryVariables,
  HeraldEmailActivityQuery,
  HeraldEmailActivityQueryVariables,
  PaidInvoiceTotalsQuery,
  PaidInvoiceTotalsQueryVariables,
  WorkspaceCompanyMembersQuery,
  WorkspaceCompanyMembersQueryVariables,
  WorkspaceEmailEngagementQuery,
  WorkspaceEmailEngagementQueryVariables,
} from "@/generated/graphql";

/**
 * Workspace-wide lists, read in full
 * The API serves at most 100 rows per connection request, so these hooks wrap
 * the generated ones with a query function that follows every page. Query keys
 * are unchanged, so `use*Query.getKey` still invalidates them
 */

/** Query options the hooks accept; they supply the key and query function */
type ListOptions<TQuery> = Omit<
  UseQueryOptions<TQuery, unknown, TQuery>,
  "queryKey" | "queryFn"
>;

/** Every person in a workspace */
export const useAllPeople = (
  variables: AllPeopleQueryVariables,
  options?: ListOptions<AllPeopleQuery>,
) =>
  useAllPeopleQuery<AllPeopleQuery>(variables, {
    ...options,
    queryFn: async (): Promise<AllPeopleQuery> => ({
      people: await fetchAllPages(async (page) => {
        const data = await graphqlFetch<
          AllPeopleQuery,
          AllPeopleQueryVariables
        >(AllPeopleDocument.toString(), { ...variables, ...page })();
        return data.people;
      }),
    }),
  });

/** Every company in a workspace */
export const useAllCompanies = (
  variables: AllCompaniesQueryVariables,
  options?: ListOptions<AllCompaniesQuery>,
) =>
  useAllCompaniesQuery<AllCompaniesQuery>(variables, {
    ...options,
    queryFn: async (): Promise<AllCompaniesQuery> => ({
      companies: await fetchAllPages(async (page) => {
        const data = await graphqlFetch<
          AllCompaniesQuery,
          AllCompaniesQueryVariables
        >(AllCompaniesDocument.toString(), { ...variables, ...page })();
        return data.companies;
      }),
    }),
  });

/** Every company membership in a workspace */
export const useWorkspaceCompanyMembers = (
  variables: WorkspaceCompanyMembersQueryVariables,
  options?: ListOptions<WorkspaceCompanyMembersQuery>,
) =>
  useWorkspaceCompanyMembersQuery<WorkspaceCompanyMembersQuery>(variables, {
    ...options,
    queryFn: async (): Promise<WorkspaceCompanyMembersQuery> => ({
      companyMembers: await fetchAllPages(async (page) => {
        const data = await graphqlFetch<
          WorkspaceCompanyMembersQuery,
          WorkspaceCompanyMembersQueryVariables
        >(WorkspaceCompanyMembersDocument.toString(), {
          ...variables,
          ...page,
        })();
        return data.companyMembers;
      }),
    }),
  });

/** Every member of one company */
export const useCompanyMembersByCompany = (
  variables: CompanyMembersByCompanyQueryVariables,
  options?: ListOptions<CompanyMembersByCompanyQuery>,
) =>
  useCompanyMembersByCompanyQuery<CompanyMembersByCompanyQuery>(variables, {
    ...options,
    queryFn: async (): Promise<CompanyMembersByCompanyQuery> => ({
      companyMembers: await fetchAllPages(async (page) => {
        const data = await graphqlFetch<
          CompanyMembersByCompanyQuery,
          CompanyMembersByCompanyQueryVariables
        >(CompanyMembersByCompanyDocument.toString(), {
          ...variables,
          ...page,
        })();
        return data.companyMembers;
      }),
    }),
  });

/** Every company one person belongs to */
export const useCompanyMembersByPerson = (
  variables: CompanyMembersByPersonQueryVariables,
  options?: ListOptions<CompanyMembersByPersonQuery>,
) =>
  useCompanyMembersByPersonQuery<CompanyMembersByPersonQuery>(variables, {
    ...options,
    queryFn: async (): Promise<CompanyMembersByPersonQuery> => ({
      companyMembers: await fetchAllPages(async (page) => {
        const data = await graphqlFetch<
          CompanyMembersByPersonQuery,
          CompanyMembersByPersonQueryVariables
        >(CompanyMembersByPersonDocument.toString(), {
          ...variables,
          ...page,
        })();
        return data.companyMembers;
      }),
    }),
  });

/** Every paid invoice's total in a workspace, for sizing the network by revenue */
export const usePaidInvoiceTotals = (
  variables: PaidInvoiceTotalsQueryVariables,
  options?: ListOptions<PaidInvoiceTotalsQuery>,
) =>
  usePaidInvoiceTotalsQuery<PaidInvoiceTotalsQuery>(variables, {
    ...options,
    queryFn: async (): Promise<PaidInvoiceTotalsQuery> => ({
      invoices: await fetchAllPages(async (page) => {
        const data = await graphqlFetch<
          PaidInvoiceTotalsQuery,
          PaidInvoiceTotalsQueryVariables
        >(PaidInvoiceTotalsDocument.toString(), { ...variables, ...page })();
        return data.invoices;
      }),
    }),
  });

/** Every campaign email sent to a contact in a workspace */
export const useWorkspaceEmailEngagement = (
  variables: WorkspaceEmailEngagementQueryVariables,
  options?: ListOptions<WorkspaceEmailEngagementQuery>,
) =>
  useWorkspaceEmailEngagementQuery<WorkspaceEmailEngagementQuery>(variables, {
    ...options,
    queryFn: async (): Promise<WorkspaceEmailEngagementQuery> => ({
      emailRecipients: await fetchAllPages(async (page) => {
        const data = await graphqlFetch<
          WorkspaceEmailEngagementQuery,
          WorkspaceEmailEngagementQueryVariables
        >(WorkspaceEmailEngagementDocument.toString(), {
          ...variables,
          ...page,
        })();
        return data.emailRecipients;
      }),
    }),
  });

/** Herald's page size for email activity */
const HERALD_ACTIVITY_PAGE = 500;
/** Most pages read for the workspace map (10,000 emails) */
const HERALD_ACTIVITY_MAX_PAGES = 20;

/**
 * Every email Herald sent the workspace's contacts since a time, read live
 * from Herald page by page (Herald owns the email; Mantle keeps no copy).
 * Keep `since` stable across renders (a day boundary), since it is part of
 * the query key
 */
export const useWorkspaceHeraldActivity = (
  variables: { organizationId: string; since: Date },
  options?: ListOptions<HeraldEmailActivityQuery>,
) =>
  useHeraldEmailActivityQuery<HeraldEmailActivityQuery>(variables, {
    ...options,
    queryFn: async (): Promise<HeraldEmailActivityQuery> => {
      const copies: HeraldEmailActivityQuery["heraldEmailActivity"]["copies"] =
        [];
      let connected = false;
      let hasMore = true;
      for (
        let pageIndex = 0;
        hasMore && pageIndex < HERALD_ACTIVITY_MAX_PAGES;
        pageIndex++
      ) {
        const data = await graphqlFetch<
          HeraldEmailActivityQuery,
          HeraldEmailActivityQueryVariables
        >(HeraldEmailActivityDocument.toString(), {
          ...variables,
          first: HERALD_ACTIVITY_PAGE,
          offset: pageIndex * HERALD_ACTIVITY_PAGE,
        })();
        connected = data.heraldEmailActivity.connected;
        hasMore = data.heraldEmailActivity.hasMore;
        copies.push(...data.heraldEmailActivity.copies);
      }
      return { heraldEmailActivity: { connected, hasMore, copies } };
    },
  });
