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
  ENGAGEMENT_WINDOW_DAYS,
  buildNetwork,
  engagementFrom,
  engagementSince,
  groupByOptions,
  heraldBroadcasts,
  heraldEngagementRecords,
  revenueFrom,
} from "@/features/people/network";
import { useEmailCampaignsQuery } from "@/generated/graphql";
import {
  usePaidInvoiceTotals,
  useWorkspaceCompanyMembers,
  useWorkspaceEmailEngagement,
  useWorkspaceHeraldActivity,
} from "@/lib/graphql/listQueries";
import PeopleMap from "./PeopleMap";

import type { CustomField } from "@/features/customFields/types";
import type {
  EngagementStatus,
  NetworkColorBy,
  NetworkGroupBy,
  NetworkSizeBy,
} from "@/features/people/network";
import type { Company, Person } from "@/features/people/types";

interface NetworkSectionProps {
  organizationId: string;
  people: Person[];
  companies: Company[];
  fields: CustomField[];
  groupBy: NetworkGroupBy;
  onGroupByChange: (groupBy: NetworkGroupBy) => void;
  colorBy: string;
  onColorByChange: (colorBy: NetworkColorBy) => void;
  sizeBy: NetworkSizeBy;
  onSizeByChange: (sizeBy: NetworkSizeBy) => void;
  showReferrals: boolean;
  onShowReferralsChange: (show: boolean) => void;
}

const SIZE_OPTIONS: { value: NetworkSizeBy; label: string }[] = [
  { value: "contacts", label: "Same size" },
  { value: "revenue", label: "Revenue" },
];

const ENGAGEMENT_LABELS: Record<EngagementStatus, string> = {
  replied: "Replied",
  opened: "Opened, no reply",
  sent: "Hasn't opened",
  bounced: "Bounced",
  none: `Not emailed in ${ENGAGEMENT_WINDOW_DAYS} days`,
};

const CAMPAIGN_LABELS: Record<EngagementStatus, string> = {
  ...ENGAGEMENT_LABELS,
  none: "Not on this campaign",
};

const NetworkSection = ({
  organizationId,
  people,
  companies,
  fields,
  groupBy,
  onGroupByChange,
  colorBy,
  onColorByChange,
  sizeBy,
  onSizeByChange,
  showReferrals,
  onShowReferralsChange,
}: NetworkSectionProps) => {
  const options = groupByOptions(fields);
  // A grouping that no longer exists (a deleted field) falls back to company
  const active = options.find((o) => o.value === groupBy) ?? options[0];
  const activeValue = active?.value ?? "company";
  const groupNoun = (active?.label ?? "Company").toLowerCase();

  const { data: membersData, isLoading: membersLoading } =
    useWorkspaceCompanyMembers({ organizationId });
  const { data: invoicesData, isLoading: revenueLoading } =
    usePaidInvoiceTotals({ organizationId });
  const { data: engagementData, isLoading: engagementLoading } =
    useWorkspaceEmailEngagement({ organizationId });
  const { data: campaignsData } = useEmailCampaignsQuery({ organizationId });
  // Herald broadcasts reach contacts too; read the engagement window from
  // Herald (a day boundary keeps the query key stable)
  const heraldSince = useMemo(() => new Date(engagementSince()), []);
  const { data: heraldData, isLoading: heraldLoading } =
    useWorkspaceHeraldActivity({ organizationId, since: heraldSince });
  const heraldCopies = useMemo(
    () => heraldData?.heraldEmailActivity.copies ?? [],
    [heraldData],
  );

  // Campaigns and Herald broadcasts that went out, newest first, for the
  // color-by control
  const campaigns = useMemo(
    () =>
      [
        ...(campaignsData?.emailCampaigns?.nodes ?? []).flatMap((c) =>
          c?.sentAt ? [{ rowId: c.rowId, name: c.name, sentAt: c.sentAt }] : [],
        ),
        ...heraldBroadcasts(heraldCopies),
      ].sort((a, b) => (b.sentAt ?? "").localeCompare(a.sentAt ?? "")),
    [campaignsData, heraldCopies],
  );
  const campaignNames = useMemo(
    () => new Map(campaigns.map((c) => [c.rowId, c.name])),
    [campaigns],
  );

  // A campaign that no longer exists falls back to overall engagement
  const campaignId = colorBy.startsWith("campaign:")
    ? colorBy.slice("campaign:".length)
    : null;
  const activeCampaign =
    campaignId && campaignNames.has(campaignId) ? campaignId : null;

  const memberships = useMemo(
    () =>
      (membersData?.companyMembers?.nodes ?? []).flatMap((node) =>
        node ? [node] : [],
      ),
    [membersData],
  );

  const companyOf = useMemo(() => {
    const names = new Map(companies.map((c) => [c.id, c.name]));
    const first = new Map<string, string>();
    for (const { personId, companyId } of memberships) {
      const name = names.get(companyId);
      if (name && !first.has(personId)) first.set(personId, name);
    }
    return (personId: string) => first.get(personId);
  }, [companies, memberships]);

  const revenue = useMemo(
    () =>
      revenueFrom(
        (invoicesData?.invoices?.nodes ?? []).flatMap((node) =>
          node ? [node] : [],
        ),
      ),
    [invoicesData],
  );

  const engagement = useMemo(
    () =>
      engagementFrom(
        [
          ...(engagementData?.emailRecipients?.nodes ?? []).flatMap((node) =>
            node ? [node] : [],
          ),
          ...heraldEngagementRecords(heraldCopies),
        ],
        { campaignId: activeCampaign },
      ),
    [engagementData, heraldCopies, activeCampaign],
  );

  const map = useMemo(
    () =>
      buildNetwork({
        people,
        companies,
        memberships,
        fields,
        groupBy: activeValue,
        revenue,
      }),
    [people, companies, memberships, fields, activeValue, revenue],
  );

  const loading =
    membersLoading || revenueLoading || engagementLoading || heraldLoading;
  const byRevenue = sizeBy === "revenue";
  const coloring = activeCampaign
    ? `how they answered ${campaignNames.get(activeCampaign)}`
    : `their email over the last ${ENGAGEMENT_WINDOW_DAYS} days`;

  return (
    <SectionCard flush>
      <div className="flex flex-col gap-3 border-b border-border px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold">Network</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Each circle is a{" "}
            {groupNoun === "referrer"
              ? "contact who referred people"
              : groupNoun}
            . Each dot is a contact, colored by {coloring}
            {byRevenue ? " and sized by what they paid" : ""}.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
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
          <NativeSelect
            aria-label="Color contacts by"
            value={activeCampaign ? `campaign:${activeCampaign}` : "engagement"}
            onChange={(e) => onColorByChange(e.target.value as NetworkColorBy)}
            className="h-9 w-full sm:w-auto"
          >
            <option value="engagement">Color by email engagement</option>
            {campaigns.length > 0 && (
              <optgroup label="Color by a campaign">
                {campaigns.map((c) => (
                  <option key={c.rowId} value={`campaign:${c.rowId}`}>
                    {c.name}
                  </option>
                ))}
              </optgroup>
            )}
          </NativeSelect>
          <SegmentedControl
            label="Dot size"
            options={SIZE_OPTIONS}
            value={sizeBy}
            onValueChange={onSizeByChange}
            size="sm"
            className="shrink-0"
          />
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
        </div>
      </div>

      {loading ? (
        <LoadingState label="Loading network" />
      ) : (
        <>
          <PeopleMap
            map={map}
            people={people}
            companyOf={companyOf}
            engagement={engagement}
            statusLabels={activeCampaign ? CAMPAIGN_LABELS : ENGAGEMENT_LABELS}
            campaignName={(id) => campaignNames.get(id)}
            legendNote="Some mail apps open every email automatically, so opens can run high. Replies are the surer sign."
            sizeBy={sizeBy}
            revenue={revenue}
            currency={revenue.currency}
            showReferrals={showReferrals}
            emptyHint={
              activeValue === "referrer"
                ? "Set who referred a contact on their page to see your referrals here."
                : `Link contacts to a ${groupNoun} to see them here.`
            }
          />
          {map.ungrouped > 0 && (
            <p className="tabular border-t border-border px-4 py-2.5 text-xs text-muted-foreground sm:px-5">
              {map.ungrouped}{" "}
              {map.ungrouped === 1 ? "contact has" : "contacts have"}{" "}
              {activeValue === "referrer" ? "no referrer" : `no ${groupNoun}`}{" "}
              and {map.ungrouped === 1 ? "is" : "are"} not shown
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
