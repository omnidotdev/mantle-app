import {
  createSortedRowModel,
  flexRender,
  metaHelper,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_alphanumericCaseSensitive,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  sortFn_textCaseSensitive,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronsUpDown,
} from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import ColumnFilter from "@/components/ui/column-filter";
import cn from "@/lib/utils";

import type {
  ColumnDef,
  OnChangeFn,
  Row,
  RowData,
  SortingState,
} from "@tanstack/react-table";
import type { KeyboardEvent, ReactNode } from "react";
import type { ColumnFilterConfig } from "@/components/ui/column-filter";

type DataTableColumnMeta = {
  /** Horizontal alignment of the header and cells */
  align?: "left" | "right";
  /** A filter offered from the column header */
  filter?: ColumnFilterConfig;
  /** Column width (CSS length) when the table uses `fixedLayout` */
  width?: string;
};

/**
 * Table features every `DataTable` is built with: client-side sorting and typed
 * column meta. Every built-in sort function is registered so `sortFn: "auto"`
 * keeps picking text, datetime, alphanumeric, or basic sorting per column
 */
const dataTableFeatures = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    alphanumericCaseSensitive: sortFn_alphanumericCaseSensitive,
    basic: sortFn_basic,
    datetime: sortFn_datetime,
    text: sortFn_text,
    textCaseSensitive: sortFn_textCaseSensitive,
  },
  columnMeta: metaHelper<DataTableColumnMeta>(),
});

type DataTableColumnDef<TData extends RowData> = ColumnDef<
  typeof dataTableFeatures,
  TData
>;

type DataTableProps<TData extends RowData> = {
  data: TData[];
  columns: DataTableColumnDef<TData>[];
  sorting: SortingState;
  onSortingChange: OnChangeFn<SortingState>;
  /** Minimum table width before it scrolls sideways (desktop table only) */
  minWidth?: string;
  /** Rendered in place of the entire table (including headers) when data is empty */
  emptyState?: ReactNode;
  /** Called when a row is clicked; interactive children must call e.stopPropagation() to avoid double-fire */
  onRowClick?: (row: TData) => void;
  /** Accessible name for a clickable row (e.g. "Open invoice INV-0042") */
  rowLabel?: (row: TData) => string;
  /**
   * Phone layout: render each row as a stacked card below the `md` breakpoint
   * instead of a sideways-scrolling table. Return the card body; the row click
   * and dividers are handled here
   */
  renderMobileRow?: (row: TData) => ReactNode;
  /**
   * Rows per page. Long lists render one page at a time so filtering and
   * sorting stay fast; omit to render every row
   */
  pageSize?: number;
  /**
   * Size columns from their `meta.width` instead of their content, so
   * filtering, sorting, and paging never shift the columns. Long values are
   * cut off with an ellipsis
   */
  fixedLayout?: boolean;
};

/**
 * Sortable table that becomes a list of stacked cards on phones (when
 * `renderMobileRow` is given). Rows are clickable and keyboard reachable when
 * `onRowClick` is set. Meant to sit flush inside a `SectionCard`
 */
const DataTable = <TData extends RowData>({
  data,
  columns,
  sorting,
  onSortingChange,
  minWidth,
  emptyState,
  onRowClick,
  rowLabel,
  renderMobileRow,
  pageSize,
  fixedLayout = false,
}: DataTableProps<TData>) => {
  const [page, setPage] = useState(0);

  // A new filter or data set starts back on the first page
  // biome-ignore lint/correctness/useExhaustiveDependencies: `data` is the trigger
  useEffect(() => setPage(0), [data]);

  const table = useTable({
    features: dataTableFeatures,
    data,
    columns,
    state: { sorting },
    onSortingChange,
  });

  // With no rows, the empty state shows under the headers (rather than in
  // place of the table) so header filters stay reachable and nothing jumps
  const showEmpty = data.length === 0 && !!emptyState;

  const allRows = table.getRowModel().rows;
  const pageCount = pageSize
    ? Math.max(1, Math.ceil(allRows.length / pageSize))
    : 1;
  const currentPage = Math.min(page, pageCount - 1);
  const rows = pageSize
    ? allRows.slice(currentPage * pageSize, (currentPage + 1) * pageSize)
    : allRows;

  return (
    <>
      <div
        // `relative` contains absolutely positioned children (screen reader
        // labels) so they scroll with the table instead of widening the page
        className={cn(
          "relative overflow-x-auto",
          renderMobileRow && "max-md:hidden",
        )}
      >
        <table
          className={cn("w-full", fixedLayout && "table-fixed")}
          style={minWidth ? { minWidth } : undefined}
        >
          {fixedLayout && (
            <colgroup>
              {table.getAllLeafColumns().map((column) => (
                <col
                  key={column.id}
                  style={
                    column.columnDef.meta?.width
                      ? { width: column.columnDef.meta.width }
                      : undefined
                  }
                />
              ))}
            </colgroup>
          )}
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="border-b border-border">
                {headerGroup.headers.map((header) => {
                  const canSort = header.column.getCanSort();
                  const sortDir = header.column.getIsSorted();
                  const align = header.column.columnDef.meta?.align ?? "left";

                  const label = header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      );

                  return (
                    <th
                      key={header.id}
                      aria-sort={
                        sortDir === "asc"
                          ? "ascending"
                          : sortDir === "desc"
                            ? "descending"
                            : canSort
                              ? "none"
                              : undefined
                      }
                      className={cn(
                        "px-4 py-3 text-xs font-medium whitespace-nowrap text-muted-foreground first:pl-5 last:pr-5",
                        align === "right" ? "text-right" : "text-left",
                      )}
                    >
                      <span
                        className={cn(
                          "inline-flex items-center gap-0.5",
                          align === "right" && "flex-row-reverse",
                        )}
                      >
                        {canSort ? (
                          <button
                            type="button"
                            onClick={header.column.getToggleSortingHandler()}
                            className={cn(
                              "inline-flex items-center gap-1 hover:text-foreground",
                              align === "right" && "flex-row-reverse",
                            )}
                            aria-label={`Sort by ${typeof header.column.columnDef.header === "string" ? header.column.columnDef.header : header.column.id}`}
                          >
                            {label}
                            <SortIcon dir={sortDir} />
                          </button>
                        ) : (
                          label
                        )}
                        {header.column.columnDef.meta?.filter && (
                          <ColumnFilter
                            {...header.column.columnDef.meta.filter}
                          />
                        )}
                      </span>
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          {!showEmpty && (
            <tbody>
              {rows.map((row) => (
                <DataRow
                  key={row.id}
                  row={row}
                  onRowClick={onRowClick}
                  rowLabel={rowLabel}
                  fixedLayout={fixedLayout}
                />
              ))}
            </tbody>
          )}
        </table>
      </div>

      {/* Outside the scrolling table, so it centers in the visible card */}
      {showEmpty && <div className="border-t border-border">{emptyState}</div>}

      {renderMobileRow && !showEmpty && (
        <ul className="divide-y divide-border md:hidden">
          {rows.map((row) => (
            <li key={row.id}>
              {onRowClick ? (
                <button
                  type="button"
                  onClick={() => onRowClick(row.original)}
                  aria-label={rowLabel?.(row.original)}
                  className="block w-full px-4 py-3 text-left transition-colors active:bg-accent"
                >
                  {renderMobileRow(row.original)}
                </button>
              ) : (
                <div className="px-4 py-3">{renderMobileRow(row.original)}</div>
              )}
            </li>
          ))}
        </ul>
      )}

      {pageSize && pageCount > 1 && (
        <Pager
          page={currentPage}
          pageCount={pageCount}
          pageSize={pageSize}
          total={allRows.length}
          onPageChange={setPage}
        />
      )}
    </>
  );
};

const Pager = ({
  page,
  pageCount,
  pageSize,
  total,
  onPageChange,
}: {
  page: number;
  pageCount: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}) => {
  const first = page * pageSize + 1;
  const last = Math.min(total, (page + 1) * pageSize);

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-between gap-3 border-t border-border px-4 py-3 sm:px-5"
    >
      <p className="tabular text-xs text-muted-foreground">
        {first}-{last} of {total}
      </p>
      <div className="flex items-center gap-1.5">
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Previous page"
          disabled={page === 0}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft />
        </Button>
        <span className="tabular px-1 text-xs text-muted-foreground">
          {page + 1} / {pageCount}
        </span>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Next page"
          disabled={page >= pageCount - 1}
          onClick={() => onPageChange(page + 1)}
        >
          <ChevronRight />
        </Button>
      </div>
    </nav>
  );
};

const SortIcon = ({ dir }: { dir: false | "asc" | "desc" }) => {
  if (dir === "asc") return <ChevronUp size={14} />;
  if (dir === "desc") return <ChevronDown size={14} />;
  return <ChevronsUpDown size={14} className="opacity-50" />;
};

const DataRow = <TData extends RowData>({
  row,
  onRowClick,
  rowLabel,
  fixedLayout = false,
}: {
  row: Row<typeof dataTableFeatures, TData>;
  onRowClick?: (row: TData) => void;
  rowLabel?: (row: TData) => string;
  fixedLayout?: boolean;
}) => {
  const handleKeyDown = (e: KeyboardEvent<HTMLTableRowElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onRowClick?.(row.original);
    }
  };

  return (
    <tr
      className={cn(
        "group/row border-b border-border transition-colors last:border-b-0",
        onRowClick &&
          "cursor-pointer hover:bg-accent/60 focus-visible:bg-accent/60 focus-visible:outline-none",
      )}
      onClick={onRowClick ? () => onRowClick(row.original) : undefined}
      onKeyDown={onRowClick ? handleKeyDown : undefined}
      tabIndex={onRowClick ? 0 : undefined}
      aria-label={onRowClick ? rowLabel?.(row.original) : undefined}
    >
      {row.getAllCells().map((cell) => {
        const align = cell.column.columnDef.meta?.align ?? "left";

        return (
          <td
            key={cell.id}
            className={cn(
              "h-14 px-4 text-sm whitespace-nowrap first:pl-5 last:pr-5",
              align === "right" && "text-right",
              fixedLayout && "overflow-hidden text-ellipsis",
            )}
          >
            {flexRender(cell.column.columnDef.cell, cell.getContext())}
          </td>
        );
      })}
    </tr>
  );
};

export type { DataTableColumnDef, DataTableProps };
export { DataTable };
