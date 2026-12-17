import { useMemo, useState } from "react";

import EmptyValue from "@/components/core/EmptyValue";
import StatusBadge from "@/components/core/StatusBadge";
import { DataTable } from "@/components/ui/data-table";
import { pluralize } from "@/features/dashboard/lib/metrics";
import { formatCurrency } from "@/features/invoices/types/invoice";
import { PartnerStatusBadge } from "@/features/partners/components/Labels";
import { formatRate } from "@/features/partners/levels";

import type { SortingState } from "@tanstack/react-table";
import type { ReactNode } from "react";
import type { DataTableColumnDef } from "@/components/ui/data-table";
import type { PartnerListRow } from "@/features/partners/list";

const money = (value: number) => formatCurrency(value.toFixed(2));

/**
 * "Final payment" for an ended partner whose last hold cleared, else "Pay
 * now" when the balance reaches the minimum, an agreement older than the
 * program's, and orders to review
 */
const Flags = ({ row }: { row: PartnerListRow }) => {
  const flags: ReactNode[] = [];
  if (row.finalPayment && row.owed > 0) {
    flags.push(
      <StatusBadge
        key="pay"
        status="final-payment"
        label="Final payment"
        tone="success"
      />,
    );
  } else if (row.payNow) {
    flags.push(
      <StatusBadge key="pay" status="pay" label="Pay now" tone="success" />,
    );
  }
  if (row.agreementOutdated) {
    flags.push(
      <StatusBadge
        key="agreement"
        status="agreement-outdated"
        label="Older agreement"
        tone="warning"
      />,
    );
  }
  if (row.reviewCount > 0) {
    flags.push(
      <StatusBadge
        key="review"
        status="review"
        label={`${pluralize(row.reviewCount, "order")} to review`}
        tone="warning"
      />,
    );
  }

  return flags.length ? (
    <span className="flex flex-wrap gap-1.5">{flags}</span>
  ) : null;
};

const DEFAULT_SORTING: SortingState = [];

interface PartnerTableProps {
  rows: PartnerListRow[];
  onOpen: (partnerId: string) => void;
  emptyState?: ReactNode;
}

/** The program's partners with what each has sold, earned, and is owed */
const PartnerTable = ({ rows, onOpen, emptyState }: PartnerTableProps) => {
  const [sorting, setSorting] = useState<SortingState>(DEFAULT_SORTING);

  const columns = useMemo<DataTableColumnDef<PartnerListRow>[]>(
    () => [
      {
        id: "name",
        accessorKey: "name",
        header: "Partner",
        cell: ({ row }) => (
          <span className="font-medium">{row.original.name}</span>
        ),
      },
      {
        id: "codes",
        accessorFn: (row) => row.codes.join(", "),
        header: "Code",
        cell: ({ row }) =>
          row.original.codes.length ? (
            <span className="tabular font-mono text-xs">
              {row.original.codes.join(", ")}
            </span>
          ) : (
            <EmptyValue>No code</EmptyValue>
          ),
      },
      {
        id: "status",
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <PartnerStatusBadge status={row.original.status} />,
      },
      {
        id: "lifetimeSales",
        accessorKey: "lifetimeSales",
        header: "Sales so far",
        meta: { align: "right" },
        cell: ({ row }) => (
          <span className="tabular">{money(row.original.lifetimeSales)}</span>
        ),
      },
      {
        id: "currentRate",
        accessorKey: "currentRate",
        header: "Rate",
        meta: { align: "right" },
        cell: ({ row }) => (
          <span className="tabular">
            {formatRate(row.original.currentRate)}
          </span>
        ),
      },
      {
        id: "agreementVersion",
        accessorKey: "agreementVersion",
        header: "Agreement",
        cell: ({ row }) =>
          row.original.agreementVersion == null ? (
            <EmptyValue />
          ) : (
            <span className="tabular">
              Version {row.original.agreementVersion}
            </span>
          ),
      },
      {
        id: "conversionCount",
        accessorKey: "conversionCount",
        header: "Orders",
        meta: { align: "right" },
        cell: ({ row }) => (
          <span className="tabular">{row.original.conversionCount}</span>
        ),
      },
      {
        id: "pendingAmount",
        accessorKey: "pendingAmount",
        header: "On hold",
        meta: { align: "right" },
        cell: ({ row }) =>
          row.original.pendingCount ? (
            <span className="tabular text-muted-foreground">
              {money(row.original.pendingAmount)} (
              {pluralize(row.original.pendingCount, "order")})
            </span>
          ) : (
            <EmptyValue>None</EmptyValue>
          ),
      },
      {
        id: "owed",
        accessorKey: "owed",
        header: "Owed",
        meta: { align: "right" },
        cell: ({ row }) => (
          <span className="tabular font-medium">
            {money(row.original.owed)}
          </span>
        ),
      },
      {
        id: "flags",
        header: () => <span className="sr-only">Flags</span>,
        enableSorting: false,
        cell: ({ row }) => <Flags row={row.original} />,
      },
    ],
    [],
  );

  return (
    <DataTable
      data={rows}
      columns={columns}
      sorting={sorting}
      onSortingChange={setSorting}
      minWidth="900px"
      onRowClick={(row) => onOpen(row.id)}
      rowLabel={(row) => `Open partner ${row.name}`}
      emptyState={emptyState}
      renderMobileRow={(row) => (
        <div className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1.5">
          <span className="truncate font-medium">{row.name}</span>
          <span className="tabular font-semibold">{money(row.owed)} owed</span>
          <span className="truncate text-sm text-muted-foreground">
            <span className="font-mono text-xs">
              {row.codes.join(", ") || "No code"}
            </span>
            {" · "}
            {money(row.lifetimeSales)} sold at {formatRate(row.currentRate)}
          </span>
          <PartnerStatusBadge status={row.status} />
          <div className="col-span-2">
            <Flags row={row} />
          </div>
        </div>
      )}
    />
  );
};

export default PartnerTable;
