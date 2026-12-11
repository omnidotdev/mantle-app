import {
  AllCompaniesDocument,
  AllPeopleDocument,
  CompanyMembersByCompanyDocument,
  CompanyMembersByPersonDocument,
  PaidInvoiceTotalsDocument,
  WorkspaceCompanyMembersDocument,
  WorkspaceEmailEngagementDocument,
  useAllCompaniesQuery,
  useAllPeopleQuery,
  useCompanyMembersByCompanyQuery,
  useCompanyMembersByPersonQuery,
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
