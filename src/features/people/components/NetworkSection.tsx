import { Label } from "@omnidotdev/thornberry/label";
import { NativeSelect } from "@omnidotdev/thornberry/native-select";
import {
  SwitchControl,
  SwitchHiddenInput,
  SwitchRoot,
  SwitchThumb,
} from "@omnidotdev/thornberry/switch";
import { useMemo } from "react";

import LoadingState from "@/components/core/LoadingState";
import SectionCard from "@/components/core/SectionCard";
import { SegmentedControl } from "@/components/ui/segmented-control";
import {
  buildNetwork,
  groupByOptions,
  revenueFrom,
} from "@/features/people/network";
import {
  usePaidInvoiceTotals,
  useWorkspaceCompanyMembers,
} from "@/lib/graphql/listQueries";
import NetworkGraph from "./NetworkGraph";

import type { CustomField } from "@/features/customFields/types";
import type { NetworkGroupBy, NetworkSizeBy } from "@/features/people/network";
import type { Company, Person } from "@/features/people/types";

interface NetworkSectionProps {
  organizationId: string;
  people: Person[];
  companies: Company[];
  fields: CustomField[];
  groupBy: NetworkGroupBy;
  onGroupByChange: (groupBy: NetworkGroupBy) => void;
  sizeBy: NetworkSizeBy;
  onSizeByChange: (sizeBy: NetworkSizeBy) => void;
  showReferrals: boolean;
  onShowReferralsChange: (show: boolean) => void;
}

const SIZE_OPTIONS: { value: NetworkSizeBy; label: string }[] = [
  { value: "contacts", label: "Contacts" },
  { value: "revenue", label: "Revenue" },
];

const NetworkSection = ({
  organizationId,
  people,
  companies,
  fields,
  groupBy,
  onGroupByChange,
  sizeBy,
  onSizeByChange,
  showReferrals,
  onShowReferralsChange,
}: NetworkSectionProps) => {
  const options = groupByOptions(fields);
  // A grouping that no longer exists (a deleted field) falls back to company
  const active = options.find((o) => o.value === groupBy) ?? options[0];
  const activeValue = active?.value ?? "company";
  const activeLabel = active?.label ?? "Company";
  const byReferrer = activeValue === "referrer";
  const byRevenue = sizeBy === "revenue";

  const { data: membersData, isLoading: membersLoading } =
    useWorkspaceCompanyMembers(
      { organizationId },
      { enabled: activeValue === "company" },
    );
  const { data: invoicesData, isLoading: revenueLoading } =
    usePaidInvoiceTotals({ organizationId }, { enabled: byRevenue });

  const revenue = useMemo(
    () =>
      revenueFrom(
        (invoicesData?.invoices?.nodes ?? []).flatMap((node) =>
          node ? [node] : [],
        ),
      ),
    [invoicesData],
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
        showReferrals,
        revenue,
      }),
    [
      people,
      companies,
      membersData,
      fields,
      activeValue,
      showReferrals,
      revenue,
    ],
  );

  const groupNoun = activeLabel.toLowerCase();
  const loading =
    (activeValue === "company" && membersLoading) ||
    (byRevenue && revenueLoading);

  const description = byReferrer
    ? `Each circle is a contact who referred someone, linked to the people they sent your way. ${
        byRevenue
          ? "Larger circles referred more paid revenue."
          : "Larger circles referred more people."
      }`
    : `Each line links a contact to its ${groupNoun}. ${
        byRevenue
          ? "Larger circles brought in more paid revenue."
          : "Larger circles have more contacts."
      }${
        showReferrals
          ? " Arrows run from a contact to the people they referred."
          : ""
      }`;

  return (
    <SectionCard flush>
      <div className="flex flex-col gap-3 border-b border-border px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold">Network graph</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {description} Click a circle to open it.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {!byReferrer && (
            <div className="flex items-center gap-2">
              <SwitchRoot
                ids={{ hiddenInput: "network-referrals" }}
                checked={showReferrals}
                onCheckedChange={(details) =>
                  onShowReferralsChange(details.checked)
                }
              >
                <SwitchControl>
                  <SwitchThumb />
                </SwitchControl>
                <SwitchHiddenInput />
              </SwitchRoot>
              <Label
                htmlFor="network-referrals"
                className="text-sm whitespace-nowrap"
              >
                Referrals
              </Label>
            </div>
          )}
          <SegmentedControl
            label="Size circles by"
            options={SIZE_OPTIONS}
            value={sizeBy}
            onValueChange={onSizeByChange}
            size="sm"
            className="shrink-0"
          />
          <NativeSelect
            aria-label="Group contacts by"
            value={activeValue}
            onChange={(e) => onGroupByChange(e.target.value)}
            className="h-9 w-full sm:w-auto"
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                Group by {option.label.toLowerCase()}
              </option>
            ))}
          </NativeSelect>
        </div>
      </div>

      {loading ? (
        <LoadingState label="Loading network graph" />
      ) : (
        <>
          <NetworkGraph
            graph={graph}
            sizeBy={sizeBy}
            currency={revenue.currency}
            emptyHint={
              byReferrer
                ? "Set who referred a contact on their page to see your referrals here."
                : `Link contacts to a ${groupNoun} to see how they connect.`
            }
          />
          {graph.ungrouped > 0 && (
            <p className="tabular border-t border-border px-4 py-2.5 text-xs text-muted-foreground sm:px-5">
              {graph.ungrouped}{" "}
              {graph.ungrouped === 1 ? "contact has" : "contacts have"}{" "}
              {byReferrer ? "no referrals" : `no ${groupNoun}`} and{" "}
              {graph.ungrouped === 1 ? "is" : "are"} not shown
            </p>
          )}
          {byRevenue && revenue.currency === null && (
            <p className="border-t border-border px-4 py-2.5 text-xs text-muted-foreground sm:px-5">
              No paid invoices yet, so every circle is the same size
            </p>
          )}
          {byRevenue && revenue.excluded > 0 && (
            <p className="tabular border-t border-border px-4 py-2.5 text-xs text-muted-foreground sm:px-5">
              Revenue counts paid invoices in {revenue.currency};{" "}
              {revenue.excluded}{" "}
              {revenue.excluded === 1 ? "invoice" : "invoices"} in other
              currencies {revenue.excluded === 1 ? "is" : "are"} left out
            </p>
          )}
        </>
      )}
    </SectionCard>
  );
};

export default NetworkSection;
