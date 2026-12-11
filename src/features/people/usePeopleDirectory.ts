import { useMemo } from "react";

import {
  useAllCompanies,
  useAllPeople,
  usePaidInvoiceTotals,
  useWorkspaceCompanyMembers,
} from "@/lib/graphql/listQueries";
import { companiesByPersonFrom } from "./filterContacts";
import { revenueFrom } from "./network";
import { companiesFrom, peopleFrom } from "./records";

import type { Company, Person } from "./types";

/**
 * Everyone in a workspace with the links between them: who works where, who
 * referred whom, and paid revenue per contact and company. Record pages read
 * from this (the list queries are cached, so moving between records is instant)
 */
const usePeopleDirectory = (organizationId: string | undefined) => {
  const enabled = !!organizationId;
  const variables = { organizationId: organizationId ?? "" };

  const { data: peopleData, isLoading: peopleLoading } = useAllPeople(
    variables,
    { enabled },
  );
  const { data: companiesData, isLoading: companiesLoading } = useAllCompanies(
    variables,
    { enabled },
  );
  const { data: membersData } = useWorkspaceCompanyMembers(variables, {
    enabled,
  });
  const { data: paidData } = usePaidInvoiceTotals(variables, { enabled });

  return useMemo(() => {
    const people = peopleFrom(peopleData);
    const companies = companiesFrom(companiesData);
    const personById = new Map(people.map((p) => [p.id, p]));
    const companyById = new Map(companies.map((c) => [c.id, c]));
    const companiesByPerson = companiesByPersonFrom(
      membersData?.companyMembers?.nodes ?? [],
    );

    const referredBy = new Map<string, Person[]>();
    for (const person of people) {
      if (!person.referredById) continue;
      referredBy.set(person.referredById, [
        ...(referredBy.get(person.referredById) ?? []),
        person,
      ]);
    }

    const revenue = revenueFrom(
      (paidData?.invoices?.nodes ?? []).flatMap((node) => (node ? [node] : [])),
    );

    /** The first company a person belongs to, for a "at Company" line */
    const companyOf = (personId: string): Company | undefined => {
      const id = companiesByPerson.get(personId)?.[0];
      return id ? companyById.get(id) : undefined;
    };

    /** How many contacts each company has */
    const memberCount = new Map<string, number>();
    for (const ids of companiesByPerson.values()) {
      for (const id of ids) memberCount.set(id, (memberCount.get(id) ?? 0) + 1);
    }

    return {
      people,
      companies,
      personById,
      companyById,
      companiesByPerson,
      memberCount,
      /** The contacts each contact referred */
      referredBy,
      revenue,
      companyOf,
      isLoading: peopleLoading || companiesLoading,
    };
  }, [
    peopleData,
    companiesData,
    membersData,
    paidData,
    peopleLoading,
    companiesLoading,
  ]);
};

/** A money amount in a currency, compact for stats ("$51K") */
export const formatMoney = (
  amount: number,
  currency: string | null,
  compact = false,
): string => {
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: currency ?? "USD",
      ...(compact
        ? { notation: "compact", maximumFractionDigits: 1 }
        : { maximumFractionDigits: 0 }),
    }).format(amount);
  } catch {
    return String(Math.round(amount));
  }
};

export default usePeopleDirectory;
