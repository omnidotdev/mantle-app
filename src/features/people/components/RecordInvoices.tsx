import { Link } from "@tanstack/react-router";

import SectionCard from "@/components/core/SectionCard";
import StatusBadge from "@/components/core/StatusBadge";
import {
  formatCurrency,
  formatShortDate,
} from "@/features/invoices/types/invoice";

interface RecordInvoice {
  rowId: string;
  invoiceNumber: string;
  status: string;
  issueDate: string;
  total?: string | null;
  currency?: string | null;
}

interface RecordInvoicesProps {
  invoices: RecordInvoice[];
  loading?: boolean;
  workspaceSlug: string;
  /** Shown when there are none ("No invoices for this company yet") */
  emptyLabel: string;
}

/** Most recent invoices to show before the list gets long */
const SHOWN = 6;

/** A record's invoices, newest first, each opening the invoice */
const RecordInvoices = ({
  invoices,
  loading,
  workspaceSlug,
  emptyLabel,
}: RecordInvoicesProps) => {
  const sorted = [...invoices].sort((a, b) =>
    b.issueDate.localeCompare(a.issueDate),
  );
  const shown = sorted.slice(0, SHOWN);

  return (
    <SectionCard
      title="Invoices"
      flush
      action={
        invoices.length > SHOWN ? (
          <span className="tabular text-xs text-muted-foreground">
            Latest {SHOWN} of {invoices.length}
          </span>
        ) : undefined
      }
    >
      {loading ? null : shown.length === 0 ? (
        <p className="px-4 py-6 text-sm text-muted-foreground sm:px-5">
          {emptyLabel}
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {shown.map((invoice) => (
            <li key={invoice.rowId}>
              <Link
                to="/@{$workspaceSlug}/invoices/$invoiceId"
                params={{ workspaceSlug, invoiceId: invoice.rowId }}
                className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/50 sm:px-5"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {invoice.invoiceNumber}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatShortDate(invoice.issueDate)}
                  </p>
                </div>
                <StatusBadge status={invoice.status} />
                <span className="tabular w-24 text-right text-sm font-medium">
                  {formatCurrency(
                    invoice.total ?? "0",
                    invoice.currency ?? "USD",
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </SectionCard>
  );
};

export default RecordInvoices;
