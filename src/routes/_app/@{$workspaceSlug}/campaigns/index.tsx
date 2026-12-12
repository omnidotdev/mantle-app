import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { ExternalLinkIcon, MailIcon } from "lucide-react";
import { useCallback, useMemo, useState } from "react";

import EmptyState from "@/components/core/EmptyState";
import EmptyValue from "@/components/core/EmptyValue";
import LoadingState from "@/components/core/LoadingState";
import PageContainer from "@/components/core/PageContainer";
import PageHeader from "@/components/core/PageHeader";
import SectionCard from "@/components/core/SectionCard";
import StatusBadge from "@/components/core/StatusBadge";
import { DataTable } from "@/components/ui/data-table";
import { summarizeRecipients } from "@/features/campaigns/recipients";
import { formatSentDate } from "@/features/campaigns/types";
import EmailInHeraldButton from "@/features/herald/components/EmailInHeraldButton";
import HeraldLink from "@/features/herald/components/HeraldLink";
import { heraldBroadcastsUrl } from "@/features/herald/heraldLinks";
import { heraldSends } from "@/features/herald/heraldSends";
import {
  ENGAGEMENT_WINDOW_DAYS,
  engagementSince,
} from "@/features/people/network";
import { useEmailCampaignsQuery } from "@/generated/graphql";
import { useWorkspaceHeraldActivity } from "@/lib/graphql/listQueries";

import type { SortingState } from "@tanstack/react-table";
import type { DataTableColumnDef } from "@/components/ui/data-table";
import type { RecipientSummary } from "@/features/campaigns/recipients";
import type { HeraldSend } from "@/features/herald/heraldSends";

const DEFAULT_SORTING: SortingState = [{ id: "date", desc: true }];

interface CampaignRow {
  id: string;
  name: string;
  subject: string;
  status: string;
  sentAt: string | null;
  createdAt: string;
  summary: RecipientSummary;
}

const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`;

/** A count with how many recipients it is out of, e.g. "12 (40%)" */
const Count = ({ value, of }: { value: number; of: number }) =>
  of > 0 ? (
    <span className="tabular">
      {value}
      <span className="text-muted-foreground">
        {" "}
        ({Math.round((value / of) * 100)}%)
      </span>
    </span>
  ) : (
    <span className="tabular text-muted-foreground">0</span>
  );

/** Recipient and engagement columns, shared by Herald sends and campaigns */
const summaryColumns = <
  T extends { summary: RecipientSummary },
>(): DataTableColumnDef<T>[] => [
  {
    id: "recipients",
    accessorFn: (row) => row.summary.total,
    header: "Recipients",
    meta: { align: "right" },
    cell: ({ getValue }) => (
      <span className="tabular">{getValue<number>()}</span>
    ),
  },
  {
    id: "delivered",
    accessorFn: (row) => row.summary.delivered,
    header: "Delivered",
    meta: { align: "right" },
    cell: ({ row }) => (
      <Count
        value={row.original.summary.delivered}
        of={row.original.summary.sent}
      />
    ),
  },
  {
    id: "opened",
    accessorFn: (row) => row.summary.opened,
    header: "Opened",
    meta: { align: "right" },
    cell: ({ row }) => (
      <Count
        value={row.original.summary.opened}
        of={row.original.summary.delivered}
      />
    ),
  },
  {
    id: "replied",
    accessorFn: (row) => row.summary.replied,
    header: "Replied",
    meta: { align: "right" },
    cell: ({ row }) => (
      <Count
        value={row.original.summary.replied}
        of={row.original.summary.delivered}
      />
    ),
  },
];

/** One line of totals for a send on phones */
const mobileSummary = (summary: RecipientSummary) =>
  `${plural(summary.total, "recipient", "recipients")}${
    summary.sent > 0
      ? ` · ${summary.opened} opened · ${summary.replied} replied`
      : ""
  }`;

/**
 * Email sent to the workspace's contacts. New email is written and sent in
 * Herald, which owns it: its broadcasts to Mantle contacts are read live and
 * link out. Campaigns sent from Mantle before the move stay listed as history
 */
const CampaignsPage = () => {
  const { organizationId } = Route.useRouteContext();
  const { workspaceSlug } = Route.useParams();
  const navigate = useNavigate();
  const [sorting, setSorting] = useState<SortingState>(DEFAULT_SORTING);
  const [heraldSorting, setHeraldSorting] =
    useState<SortingState>(DEFAULT_SORTING);

  const { data, isLoading } = useEmailCampaignsQuery(
    { organizationId: organizationId ?? "" },
    { enabled: !!organizationId },
  );
  // a day boundary keeps the query key stable
  const heraldSince = useMemo(() => new Date(engagementSince()), []);
  const { data: heraldData, isLoading: heraldLoading } =
    useWorkspaceHeraldActivity(
      { organizationId: organizationId ?? "", since: heraldSince },
      { enabled: !!organizationId },
    );
  const sends = useMemo(
    () => heraldSends(heraldData?.heraldEmailActivity.copies ?? []),
    [heraldData],
  );

  const campaigns = useMemo<CampaignRow[]>(
    () =>
      (data?.emailCampaigns?.nodes ?? []).flatMap((node) =>
        node
          ? [
              {
                id: node.rowId,
                name: node.name,
                subject: node.subject,
                status: node.status,
                sentAt: node.sentAt,
                createdAt: node.createdAt ?? "",
                summary: summarizeRecipients(
                  node.emailRecipientsByCampaignId.nodes.flatMap((r) =>
                    r ? [r] : [],
                  ),
                ),
              },
            ]
          : [],
      ),
    [data],
  );

  const openCampaign = useCallback(
    (campaign: CampaignRow) =>
      navigate({
        to: "/@{$workspaceSlug}/campaigns/$campaignId",
        params: { workspaceSlug, campaignId: campaign.id },
      }),
    [navigate, workspaceSlug],
  );

  const openInHerald = useCallback(
    () =>
      window.open(
        heraldBroadcastsUrl(workspaceSlug),
        "_blank",
        "noopener,noreferrer",
      ),
    [workspaceSlug],
  );

  const columns = useMemo<DataTableColumnDef<CampaignRow>[]>(
    () => [
      {
        id: "name",
        accessorKey: "name",
        header: "Campaign",
        cell: ({ row }) => (
          <div className="min-w-0">
            <p className="truncate font-medium">{row.original.name}</p>
            <p className="truncate text-xs text-muted-foreground">
              {row.original.subject}
            </p>
          </div>
        ),
      },
      {
        id: "status",
        accessorKey: "status",
        header: "Status",
        cell: ({ getValue }) => <StatusBadge status={getValue<string>()} />,
      },
      {
        id: "date",
        // Unsent campaigns sort by when they were started
        accessorFn: (row) => row.sentAt ?? row.createdAt,
        header: "Sent",
        cell: ({ row }) =>
          row.original.sentAt ? (
            <span className="tabular whitespace-nowrap">
              {formatSentDate(row.original.sentAt)}
            </span>
          ) : (
            <EmptyValue>Not sent</EmptyValue>
          ),
      },
      ...summaryColumns<CampaignRow>(),
    ],
    [],
  );

  const heraldColumns = useMemo<DataTableColumnDef<HeraldSend>[]>(
    () => [
      {
        id: "name",
        accessorKey: "name",
        header: "Broadcast",
        cell: ({ row }) => (
          <span className="flex min-w-0 items-center gap-1.5 font-medium">
            <span className="truncate">{row.original.name}</span>
            <ExternalLinkIcon className="size-3.5 shrink-0 text-muted-foreground" />
          </span>
        ),
      },
      {
        id: "date",
        accessorKey: "sentAt",
        header: "Sent",
        cell: ({ row }) => (
          <span className="tabular whitespace-nowrap">
            {formatSentDate(row.original.sentAt)}
          </span>
        ),
      },
      ...summaryColumns<HeraldSend>(),
    ],
    [],
  );

  if (!organizationId) {
    return (
      <PageContainer>
        <EmptyState
          icon={MailIcon}
          title="No workspace selected"
          description="Select a workspace to view campaigns."
        />
      </PageContainer>
    );
  }

  if (isLoading || heraldLoading) {
    return (
      <PageContainer>
        <LoadingState label="Loading campaigns" />
      </PageContainer>
    );
  }

  const emailButton = (
    <EmailInHeraldButton
      organizationId={organizationId}
      workspaceSlug={workspaceSlug}
      viewId={null}
      label="Email all contacts"
    />
  );
  const total = sends.length + campaigns.length;

  return (
    <PageContainer>
      <PageHeader
        title="Campaigns"
        description={
          <span className="tabular">
            {plural(total, "campaign", "campaigns")}
          </span>
        }
        actions={total > 0 ? emailButton : undefined}
      />

      {total === 0 ? (
        <SectionCard>
          <EmptyState
            icon={MailIcon}
            title="No campaigns yet"
            description={
              <>
                Email is written and sent in <HeraldLink page="broadcasts" />,
                with opens, deliveries, and replies tracked per recipient. Email
                a saved view of contacts from{" "}
                <Link
                  to="/@{$workspaceSlug}/people"
                  params={{ workspaceSlug }}
                  className="font-medium text-foreground underline underline-offset-2"
                >
                  People
                </Link>
                , or everyone at once.
              </>
            }
            action={emailButton}
          />
        </SectionCard>
      ) : (
        <div className="space-y-4 md:space-y-6">
          <p className="text-sm text-muted-foreground">
            Email is written and sent in <HeraldLink page="broadcasts" />. To
            email a group, open a saved view in{" "}
            <Link
              to="/@{$workspaceSlug}/people"
              params={{ workspaceSlug }}
              className="font-medium text-foreground underline underline-offset-2"
            >
              People
            </Link>{" "}
            and select <strong>Email this view</strong>.
          </p>

          {sends.length > 0 && (
            <SectionCard
              title={`Sent from Herald in the last ${ENGAGEMENT_WINDOW_DAYS} days`}
              flush
            >
              <DataTable
                data={sends}
                columns={heraldColumns}
                sorting={heraldSorting}
                onSortingChange={setHeraldSorting}
                minWidth="680px"
                onRowClick={openInHerald}
                rowLabel={(send) => `Open ${send.name} in Herald`}
                renderMobileRow={(send) => (
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{send.name}</p>
                    <p className="tabular mt-0.5 truncate text-xs text-muted-foreground">
                      {mobileSummary(send.summary)}
                    </p>
                  </div>
                )}
              />
            </SectionCard>
          )}

          {campaigns.length > 0 && (
            <SectionCard
              title={sends.length > 0 ? "Sent from Mantle" : undefined}
              flush
            >
              <DataTable
                data={campaigns}
                columns={columns}
                sorting={sorting}
                onSortingChange={setSorting}
                minWidth="760px"
                onRowClick={openCampaign}
                rowLabel={(campaign) => `Open campaign ${campaign.name}`}
                renderMobileRow={(campaign) => (
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        {campaign.name}
                      </p>
                      <p className="tabular mt-0.5 truncate text-xs text-muted-foreground">
                        {mobileSummary(campaign.summary)}
                      </p>
                    </div>
                    <StatusBadge status={campaign.status} />
                  </div>
                )}
              />
            </SectionCard>
          )}
        </div>
      )}
    </PageContainer>
  );
};

export const Route = createFileRoute("/_app/@{$workspaceSlug}/campaigns/")({
  staticData: { title: "Campaigns" },
  component: CampaignsPage,
});
