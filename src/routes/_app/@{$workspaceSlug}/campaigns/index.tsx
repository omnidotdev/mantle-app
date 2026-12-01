import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { MailIcon, PlusIcon } from "lucide-react";
import { useCallback, useMemo, useState } from "react";

import EmptyState from "@/components/core/EmptyState";
import EmptyValue from "@/components/core/EmptyValue";
import LoadingState from "@/components/core/LoadingState";
import PageContainer from "@/components/core/PageContainer";
import PageHeader from "@/components/core/PageHeader";
import SectionCard from "@/components/core/SectionCard";
import StatusBadge from "@/components/core/StatusBadge";
import { buttonVariants } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { summarizeRecipients } from "@/features/campaigns/recipients";
import { formatSendTime, formatSentDate } from "@/features/campaigns/types";
import { useEmailCampaignsQuery } from "@/generated/graphql";

import type { SortingState } from "@tanstack/react-table";
import type { DataTableColumnDef } from "@/components/ui/data-table";
import type { RecipientSummary } from "@/features/campaigns/recipients";

const DEFAULT_SORTING: SortingState = [{ id: "date", desc: true }];

interface CampaignRow {
  id: string;
  name: string;
  subject: string;
  status: string;
  sentAt: string | null;
  scheduledAt: string | null;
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

const CampaignsPage = () => {
  const { organizationId } = Route.useRouteContext();
  const { workspaceSlug } = Route.useParams();
  const navigate = useNavigate();
  const [sorting, setSorting] = useState<SortingState>(DEFAULT_SORTING);

  const { data, isLoading } = useEmailCampaignsQuery(
    { organizationId: organizationId ?? "" },
    { enabled: !!organizationId },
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
                scheduledAt: node.scheduledAt ?? null,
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
        // Drafts sort by when they were started
        accessorFn: (row) => row.sentAt ?? row.createdAt,
        header: "Sent",
        cell: ({ row }) =>
          row.original.sentAt ? (
            <span className="tabular whitespace-nowrap">
              {formatSentDate(row.original.sentAt)}
            </span>
          ) : row.original.scheduledAt ? (
            <span className="tabular whitespace-nowrap">
              Scheduled {formatSendTime(row.original.scheduledAt)}
            </span>
          ) : (
            <EmptyValue>Not sent</EmptyValue>
          ),
      },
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

  if (isLoading) {
    return (
      <PageContainer>
        <LoadingState label="Loading campaigns" />
      </PageContainer>
    );
  }

  const newCampaignLink = (
    <Link
      to="/@{$workspaceSlug}/campaigns/new"
      params={{ workspaceSlug }}
      className={buttonVariants({ variant: "solid" })}
    >
      <PlusIcon />
      New campaign
    </Link>
  );

  return (
    <PageContainer>
      <PageHeader
        title="Campaigns"
        description={
          <span className="tabular">
            {plural(campaigns.length, "campaign", "campaigns")}
          </span>
        }
        actions={
          campaigns.length > 0 ? (
            <Link
              to="/@{$workspaceSlug}/campaigns/new"
              params={{ workspaceSlug }}
              className={buttonVariants({
                variant: "solid",
                className: "max-md:hidden",
              })}
            >
              <PlusIcon />
              New campaign
            </Link>
          ) : undefined
        }
      />

      {campaigns.length === 0 ? (
        <SectionCard>
          <EmptyState
            icon={MailIcon}
            title="No campaigns yet"
            description="Email a group of contacts, such as a press list, with a message personalized for each of them. Opens, deliveries, and replies are tracked per recipient."
            action={newCampaignLink}
          />
        </SectionCard>
      ) : (
        <SectionCard flush>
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
                    {plural(campaign.summary.total, "recipient", "recipients")}
                    {campaign.summary.sent > 0 &&
                      ` · ${campaign.summary.opened} opened · ${campaign.summary.replied} replied`}
                  </p>
                </div>
                <StatusBadge status={campaign.status} />
              </div>
            )}
          />
        </SectionCard>
      )}
    </PageContainer>
  );
};

export const Route = createFileRoute("/_app/@{$workspaceSlug}/campaigns/")({
  staticData: { title: "Campaigns" },
  component: CampaignsPage,
});
