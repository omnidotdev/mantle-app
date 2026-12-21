import { useMemo, useState } from "react";

import EmptyState from "@/components/core/EmptyState";
import EmptyValue from "@/components/core/EmptyValue";
import SectionCard from "@/components/core/SectionCard";
import StatusBadge from "@/components/core/StatusBadge";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { formatCurrency, formatDate } from "@/features/invoices/types/invoice";
import { formatRate } from "@/features/partners/levels";
import {
  REVERSAL_REASON_LABELS,
  REVIEW_REASON_LABELS,
} from "@/features/partners/partner";
import { statementUnsent } from "@/features/partners/payouts";

import type { SortingState } from "@tanstack/react-table";
import type { ComponentProps, ReactNode } from "react";
import type { DataTableColumnDef } from "@/components/ui/data-table";

type Tone = ComponentProps<typeof StatusBadge>["tone"];

export interface ConversionRow {
  rowId: string;
  /** Where the sale happened: an Etsy order, or a referred customer's Omni invoice */
  channel?: string;
  externalOrderId: string;
  occurredOn: string;
  baseAmount: string;
  currency: string;
  state: string;
  reviewReason: string | null;
  commission: {
    rowId: string;
    amount: string;
    rate: string;
    status: string;
    holdUntil: string;
    reversalReason: string | null;
  } | null;
}

export interface PayoutRow {
  rowId: string;
  amount: string;
  currency: string;
  paidOn: string;
  method: string | null;
  reference: string | null;
  /** Where it was recorded: in Mantle, or before Mantle */
  origin?: string | null;
  /** When the partner's statement went out; null when it was not sent */
  statementSentAt?: string | null;
  voidedAt: string | null;
}

/** A payment's status: voided, paid, or paid without its statement sent */
const PayoutStatus = ({ row }: { row: PayoutRow }) =>
  row.voidedAt ? (
    <StatusBadge status="void" label="Voided" />
  ) : statementUnsent(row) ? (
    <StatusBadge status="statement" label="Statement not sent" tone="warning" />
  ) : (
    <StatusBadge status="paid" label="Paid" />
  );

/** What a credited sale was, e.g. "Order 1001" or "Subscription in_123" */
export const conversionLabel = (row: ConversionRow): string =>
  `${row.channel === "omni" ? "Subscription" : "Order"} ${row.externalOrderId}`;

/** Where a credited order stands, in plain words */
export const conversionStatus = (
  row: ConversionRow,
): { label: string; tone: Tone } => {
  if (row.state === "review") return { label: "To review", tone: "warning" };
  if (row.state === "excluded") return { label: "Excluded", tone: "void" };

  switch (row.commission?.status) {
    case "pending":
      return {
        label: `On hold until ${formatDate(row.commission.holdUntil)}`,
        tone: "neutral",
      };
    case "approved":
      return { label: "Approved", tone: "info" };
    case "paid":
      return { label: "Paid", tone: "success" };
    case "reversed":
      return {
        label: row.commission.reversalReason
          ? `Reversed (${REVERSAL_REASON_LABELS[row.commission.reversalReason] ?? row.commission.reversalReason})`
          : "Reversed",
        tone: "void",
      };
    default:
      return { label: "No commission", tone: "neutral" };
  }
};

const DEFAULT_SORTING: SortingState = [{ id: "occurredOn", desc: true }];

/** Orders credited to the partner, with their commission */
export const ConversionsTable = ({
  rows,
  renderActions,
  emptyDescription = "Orders that use their code show here once you import your Etsy orders.",
}: {
  rows: ConversionRow[];
  /** What the empty table says, e.g. for a program partners link to */
  emptyDescription?: string;
  /** Row actions, e.g. reversing a commission */
  renderActions?: (row: ConversionRow) => ReactNode;
}) => {
  const [sorting, setSorting] = useState<SortingState>(DEFAULT_SORTING);

  const columns = useMemo<DataTableColumnDef<ConversionRow>[]>(
    () => [
      {
        id: "occurredOn",
        accessorKey: "occurredOn",
        header: "Date",
        cell: ({ row }) => formatDate(row.original.occurredOn),
      },
      {
        id: "order",
        accessorKey: "externalOrderId",
        header: "Order",
        cell: ({ row }) => (
          <span className="tabular font-mono text-xs">
            {row.original.channel === "omni"
              ? conversionLabel(row.original)
              : row.original.externalOrderId}
          </span>
        ),
      },
      {
        id: "base",
        accessorFn: (row) => Number(row.baseAmount),
        header: "Base",
        meta: { align: "right" },
        cell: ({ row }) => (
          <span className="tabular">
            {formatCurrency(row.original.baseAmount, row.original.currency)}
          </span>
        ),
      },
      {
        id: "rate",
        accessorFn: (row) => Number(row.commission?.rate ?? 0),
        header: "Rate",
        meta: { align: "right" },
        cell: ({ row }) =>
          row.original.commission ? (
            <span className="tabular">
              {formatRate(row.original.commission.rate)}
            </span>
          ) : (
            <EmptyValue>None</EmptyValue>
          ),
      },
      {
        id: "commission",
        accessorFn: (row) => Number(row.commission?.amount ?? 0),
        header: "Commission",
        meta: { align: "right" },
        cell: ({ row }) =>
          row.original.commission ? (
            <span className="tabular font-medium">
              {formatCurrency(
                row.original.commission.amount,
                row.original.currency,
              )}
            </span>
          ) : (
            <EmptyValue>None</EmptyValue>
          ),
      },
      {
        id: "status",
        accessorFn: (row) => conversionStatus(row).label,
        header: "Status",
        cell: ({ row }) => {
          const { label, tone } = conversionStatus(row.original);
          return <StatusBadge status={label} label={label} tone={tone} />;
        },
      },
      {
        id: "reason",
        accessorFn: (row) => row.reviewReason ?? "",
        header: "Held because",
        cell: ({ row }) =>
          row.original.reviewReason ? (
            (REVIEW_REASON_LABELS[row.original.reviewReason] ??
            row.original.reviewReason)
          ) : (
            <EmptyValue>None</EmptyValue>
          ),
      },
      ...(renderActions
        ? [
            {
              id: "actions",
              header: "",
              enableSorting: false,
              meta: { align: "right" as const },
              cell: ({ row }: { row: { original: ConversionRow } }) =>
                renderActions(row.original),
            },
          ]
        : []),
    ],
    [renderActions],
  );

  return (
    <SectionCard title="Orders" flush>
      <DataTable
        data={rows}
        columns={columns}
        sorting={sorting}
        onSortingChange={setSorting}
        minWidth="760px"
        pageSize={25}
        emptyState={
          <EmptyState title="No orders yet" description={emptyDescription} />
        }
        renderMobileRow={(row) => {
          const { label, tone } = conversionStatus(row);
          return (
            <div className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1.5">
              <span className="truncate font-medium">
                {conversionLabel(row)}
              </span>
              <span className="tabular font-semibold">
                {row.commission
                  ? formatCurrency(row.commission.amount, row.currency)
                  : "None"}
              </span>
              <span className="truncate text-sm text-muted-foreground">
                {formatDate(row.occurredOn)} ·{" "}
                {formatCurrency(row.baseAmount, row.currency)}
              </span>
              <StatusBadge status={label} label={label} tone={tone} />
              {renderActions && (
                <div className="col-span-2 flex justify-end">
                  {renderActions(row)}
                </div>
              )}
            </div>
          );
        }}
      />
    </SectionCard>
  );
};

const PAYOUT_SORTING: SortingState = [{ id: "paidOn", desc: true }];

/** Payments recorded for the partner */
export const PayoutsTable = ({
  rows,
  onSendStatement,
  sendingId = null,
}: {
  rows: PayoutRow[];
  /** Send a payment's statement that was not sent; owners and admins only */
  onSendStatement?: (payoutId: string) => void;
  /** The payment whose statement is being sent */
  sendingId?: string | null;
}) => {
  const [sorting, setSorting] = useState<SortingState>(PAYOUT_SORTING);

  const columns = useMemo<DataTableColumnDef<PayoutRow>[]>(
    () => [
      {
        id: "paidOn",
        accessorKey: "paidOn",
        header: "Date",
        cell: ({ row }) => formatDate(row.original.paidOn),
      },
      {
        id: "amount",
        accessorFn: (row) => Number(row.amount),
        header: "Amount",
        meta: { align: "right" },
        cell: ({ row }) => (
          <span
            className={
              row.original.voidedAt
                ? "tabular text-muted-foreground line-through"
                : "tabular font-medium"
            }
          >
            {formatCurrency(row.original.amount, row.original.currency)}
          </span>
        ),
      },
      {
        id: "method",
        accessorFn: (row) => row.method ?? "",
        header: "Method",
        cell: ({ row }) =>
          row.original.method ?? <EmptyValue>Not recorded</EmptyValue>,
      },
      {
        id: "reference",
        accessorFn: (row) => row.reference ?? "",
        header: "Reference",
        cell: ({ row }) =>
          row.original.reference ? (
            <span className="font-mono text-xs">{row.original.reference}</span>
          ) : (
            <EmptyValue>None</EmptyValue>
          ),
      },
      {
        id: "status",
        accessorFn: (row) =>
          row.voidedAt
            ? "voided"
            : statementUnsent(row)
              ? "unsent"
              : "recorded",
        header: "Status",
        cell: ({ row }) => <PayoutStatus row={row.original} />,
      },
      ...(onSendStatement
        ? [
            {
              id: "actions",
              header: "",
              enableSorting: false,
              meta: { align: "right" as const },
              cell: ({ row }: { row: { original: PayoutRow } }) =>
                statementUnsent(row.original) ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    disabled={sendingId === row.original.rowId}
                    onClick={() => onSendStatement(row.original.rowId)}
                  >
                    {sendingId === row.original.rowId
                      ? "Sending"
                      : "Send statement"}
                  </Button>
                ) : null,
            },
          ]
        : []),
    ],
    [onSendStatement, sendingId],
  );

  return (
    <SectionCard title="Payments" flush>
      <DataTable
        data={rows}
        columns={columns}
        sorting={sorting}
        onSortingChange={setSorting}
        minWidth="600px"
        emptyState={
          <EmptyState
            title="No payments yet"
            description="Payments you record for this partner show here."
          />
        }
        renderMobileRow={(row) => (
          <div className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1.5">
            <span className="truncate font-medium">
              {formatDate(row.paidOn)}
            </span>
            <span className="tabular font-semibold">
              {formatCurrency(row.amount, row.currency)}
            </span>
            <span className="truncate text-sm text-muted-foreground">
              {[row.method, row.reference].filter(Boolean).join(" · ") ||
                "No reference"}
            </span>
            <PayoutStatus row={row} />
            {onSendStatement && statementUnsent(row) && (
              <Button
                variant="outline"
                size="sm"
                className="col-span-2 justify-self-start"
                disabled={sendingId === row.rowId}
                onClick={() => onSendStatement(row.rowId)}
              >
                {sendingId === row.rowId ? "Sending" : "Send statement"}
              </Button>
            )}
          </div>
        )}
      />
    </SectionCard>
  );
};
