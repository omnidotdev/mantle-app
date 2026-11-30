import { NativeSelect } from "@omnidotdev/thornberry/native-select";
import { useMemo } from "react";

import LoadingState from "@/components/core/LoadingState";
import SectionCard from "@/components/core/SectionCard";
import { buildNetwork, groupByOptions } from "@/features/people/network";
import { useWorkspaceCompanyMembersQuery } from "@/generated/graphql";
import NetworkGraph from "./NetworkGraph";

import type { CustomField } from "@/features/customFields/types";
import type { NetworkGroupBy } from "@/features/people/network";
import type { Company, Person } from "@/features/people/types";

interface NetworkSectionProps {
  organizationId: string;
  people: Person[];
  companies: Company[];
  fields: CustomField[];
  groupBy: NetworkGroupBy;
  onGroupByChange: (groupBy: NetworkGroupBy) => void;
}

const NetworkSection = ({
  organizationId,
  people,
  companies,
  fields,
  groupBy,
  onGroupByChange,
}: NetworkSectionProps) => {
  const options = groupByOptions(fields);
  // A grouping that no longer exists (a deleted field) falls back to company
  const active = options.find((o) => o.value === groupBy) ?? options[0];
  const activeValue = active?.value ?? "company";
  const activeLabel = active?.label ?? "Company";

  const { data: membersData, isLoading } = useWorkspaceCompanyMembersQuery(
    { organizationId },
    { enabled: activeValue === "company" },
  );

  const graph = useMemo(
    () =>
      buildNetwork({
        people,
        companies,
        memberships: (membersData?.companyMembers?.nodes ?? []).flatMap(
          (node) => (node ? [node] : []),
        ),
        fields,
        groupBy: activeValue,
      }),
    [people, companies, membersData, fields, activeValue],
  );

  const groupNoun = activeLabel.toLowerCase();

  return (
    <SectionCard flush>
      <div className="flex flex-col gap-3 border-b border-border px-4 py-3 sm:flex-row sm:items-center sm:px-5">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold">Network graph</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Each line links a contact to its {groupNoun}. Larger circles have
            more contacts. Click a circle to open it.
          </p>
        </div>
        <NativeSelect
          aria-label="Group contacts by"
          value={activeValue}
          onChange={(e) => onGroupByChange(e.target.value)}
          className="h-9 w-full sm:ml-auto sm:w-auto"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              Group by {option.label.toLowerCase()}
            </option>
          ))}
        </NativeSelect>
      </div>

      {activeValue === "company" && isLoading ? (
        <LoadingState label="Loading network graph" />
      ) : (
        <>
          <NetworkGraph graph={graph} groupLabel={activeLabel} />
          {graph.ungrouped > 0 && (
            <p className="tabular border-t border-border px-4 py-2.5 text-xs text-muted-foreground sm:px-5">
              {graph.ungrouped}{" "}
              {graph.ungrouped === 1 ? "contact has" : "contacts have"} no{" "}
              {groupNoun} and {graph.ungrouped === 1 ? "is" : "are"} not shown
            </p>
          )}
        </>
      )}
    </SectionCard>
  );
};

export default NetworkSection;
