import { Link } from "@tanstack/react-router";
import { Trash2Icon, UndoIcon } from "lucide-react";
import { useMemo, useState } from "react";

import EmptyState from "@/components/core/EmptyState";
import EmptyValue from "@/components/core/EmptyValue";
import StatusBadge from "@/components/core/StatusBadge";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import {
  RECIPIENT_STATES,
  RECIPIENT_STATE_LABELS,
  recipientState,
} from "@/features/campaigns/recipients";
import { formatDateTime } from "@/features/campaigns/types";

import type { SortingState } from "@tanstack/react-table";
import type { DataTableColumnDef } from "@/components/ui/data-table";
import type {
  RecipientProgress,
  RecipientState,
} from "@/features/campaigns/recipients";
import type { Recipient } from "@/features/campaigns/types";

/** Rows per page in the recipients table */
const PAGE_SIZE = 50;

const DEFAULT_SORTING: SortingState = [{ id: "name", desc: false }];

const recipientName = (recipient: Recipient) =>
  recipient.variables.fullName || recipient.email;

/** A recipient's state; a failure shows its reason on hover */
export const RecipientStateBadge = ({
  recipient,
}: {
  recipient: RecipientProgress & { error?: string | null };
}) => {
  const state = recipientState(recipient);

  return (
    <span
      title={state === "failed" ? (recipient.error ?? undefined) : undefined}
    >
      <StatusBadge status={state} label={RECIPIENT_STATE_LABELS[state]} />
    </span>
  );
};

interface RecipientsTableProps {
  recipients: Recipient[];
  workspaceSlug: string;
  /** The campaign is still a draft, so pending recipients can be removed */
  editable: boolean;
  /** Recipient whose replied mark is being saved */
  savingReplyId: string | null;
  onToggleReplied: (recipient: Recipient) => void;
  onRemove: (recipient: Recipient) => void;
}

/**
 * Everyone on a campaign with how far their message got: delivered, opened,
 * replied, or a delivery problem. Replies are marked by hand
 */
const RecipientsTable = ({
  recipients,
  workspaceSlug,
  editable,
  savingReplyId,
  onToggleReplied,
  onRemove,
}: RecipientsTableProps) => {
  const [sorting, setSorting] = useState<SortingState>(DEFAULT_SORTING);
  const [stateFilter, setStateFilter] = useState("");

  const stateOptions = useMemo(() => {
    const counts = new Map<RecipientState, number>();
    for (const recipient of recipients) {
      const state = recipientState(recipient);
      counts.set(state, (counts.get(state) ?? 0) + 1);
    }
    return RECIPIENT_STATES.flatMap((state) => {
      const count = counts.get(state);
      return count
        ? [{ value: state, label: RECIPIENT_STATE_LABELS[state], count }]
        : [];
    });
  }, [recipients]);

  const filtered = useMemo(
    () =>
      stateFilter
        ? recipients.filter((r) => recipientState(r) === stateFilter)
        : recipients,
    [recipients, stateFilter],
  );

  const columns = useMemo<DataTableColumnDef<Recipient>[]>(
    () => [
      {
        id: "name",
        accessorFn: (row) => recipientName(row).toLowerCase(),
        header: "Name",
        cell: ({ row }) =>
          row.original.personId ? (
            <Link
              to="/@{$workspaceSlug}/people/contacts/$contactId/edit"
              params={{ workspaceSlug, contactId: row.original.personId }}
              className="font-medium hover:underline"
            >
              {recipientName(row.original)}
            </Link>
          ) : (
            <span className="font-medium">{recipientName(row.original)}</span>
          ),
      },
      {
        id: "email",
        accessorKey: "email",
        header: "Email",
      },
      {
        id: "company",
        accessorFn: (row) =>
          row.variables.agency || row.variables.company || "",
        header: "Company",
        cell: ({ getValue }) => getValue<string>() || <EmptyValue />,
      },
      {
        id: "status",
        accessorFn: (row) => RECIPIENT_STATES.indexOf(recipientState(row)),
        header: "Status",
        meta: {
          filter: {
            label: "Status",
            options: stateOptions,
            value: stateFilter,
            onChange: setStateFilter,
          },
        },
        cell: ({ row }) => <RecipientStateBadge recipient={row.original} />,
      },
      {
        id: "opened",
        accessorFn: (row) => row.openedAt ?? "",
        header: "Opened",
        cell: ({ row }) => {
          const { openedAt, openCount } = row.original;
          if (!openedAt) return <EmptyValue>Not opened</EmptyValue>;
          return (
            <span className="tabular whitespace-nowrap">
              {formatDateTime(openedAt)}
              {openCount > 1 && (
                <span className="text-muted-foreground"> ({openCount}x)</span>
              )}
            </span>
          );
        },
      },
      {
        id: "replied",
        accessorFn: (row) => row.repliedAt ?? "",
        header: "Replied",
        cell: ({ row }) => {
          const recipient = row.original;
          const saving = savingReplyId === recipient.id;
          if (recipient.repliedAt) {
            return (
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span className="tabular">
                  {formatDateTime(recipient.repliedAt)}
                </span>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Undo replied for ${recipientName(recipient)}`}
                  title="Undo"
                  disabled={saving}
                  onClick={() => onToggleReplied(recipient)}
                >
                  <UndoIcon />
                </Button>
              </span>
            );
          }
          if (!recipient.sentAt) return <EmptyValue>Not sent</EmptyValue>;
          return (
            <Button
              variant="outline"
              size="sm"
              disabled={saving}
              onClick={() => onToggleReplied(recipient)}
            >
              Mark replied
            </Button>
          );
        },
      },
      {
        id: "actions",
        header: () => <span className="sr-only">Actions</span>,
        enableSorting: false,
        meta: { align: "right" },
        cell: ({ row }) =>
          editable && row.original.status === "pending" ? (
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Remove ${recipientName(row.original)}`}
              title="Remove"
              onClick={() => onRemove(row.original)}
            >
              <Trash2Icon />
            </Button>
          ) : null,
      },
    ],
    [
      workspaceSlug,
      stateOptions,
      stateFilter,
      savingReplyId,
      onToggleReplied,
      onRemove,
      editable,
    ],
  );

  return (
    <DataTable
      data={filtered}
      columns={columns}
      sorting={sorting}
      onSortingChange={setSorting}
      minWidth="820px"
      pageSize={PAGE_SIZE}
      renderMobileRow={(recipient) => (
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">
              {recipientName(recipient)}
            </p>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {recipient.email}
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <RecipientStateBadge recipient={recipient} />
            {recipient.sentAt && (
              <Button
                variant="link"
                size="sm"
                className="h-auto px-0"
                disabled={savingReplyId === recipient.id}
                onClick={() => onToggleReplied(recipient)}
              >
                {recipient.repliedAt ? "Undo replied" : "Mark replied"}
              </Button>
            )}
          </div>
        </div>
      )}
      emptyState={
        <EmptyState
          title="No recipients match this status"
          action={
            <Button variant="outline" onClick={() => setStateFilter("")}>
              Clear filter
            </Button>
          }
        />
      }
    />
  );
};

export default RecipientsTable;
