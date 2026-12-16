import { CircleAlertIcon } from "lucide-react";

import { pluralize } from "@/features/dashboard/lib/metrics";
import { formatCurrency } from "@/features/invoices/types/invoice";
import { importTotals, previewNotes } from "@/features/partners/importPreview";
import { REVIEW_REASON_LABELS } from "@/features/partners/partner";

import type { ReactNode } from "react";
import type { ImportEtsyPartnerOrdersMutation } from "@/generated/graphql";

export type ImportResult = NonNullable<
  ImportEtsyPartnerOrdersMutation["importEtsyPartnerOrders"]
>;

interface ImportPreviewProps {
  result: ImportResult;
  currency: string;
  /** Link to the program settings, shown when the program has no rate yet */
  setupLink: ReactNode;
}

/**
 * What an Etsy import would do (or did): new orders and commission per
 * partner, orders held for review, and what it leaves alone. Holds no buyer
 * data, since the API returns none
 */
const ImportPreview = ({ result, currency, setupLink }: ImportPreviewProps) => {
  const money = (value: string) => formatCurrency(value, currency);
  const totals = importTotals(result.perPartner);
  const notes = previewNotes(result);
  const partners = result.perPartner.filter((p) => p.newCount > 0);

  return (
    <div className="space-y-5">
      <p className="text-sm text-muted-foreground">
        Read {pluralize(result.parsedRows, "row")}, with{" "}
        {pluralize(result.codedRows, "order")} using a code.
      </p>

      {result.missingCommissionRule && (
        <div className="flex gap-3 rounded-xl border border-warning/30 bg-warning/10 p-4 text-sm">
          <CircleAlertIcon className="mt-0.5 size-4 shrink-0 text-warning" />
          <div className="space-y-1">
            <p className="font-medium">
              Your program has no commission rate yet
            </p>
            <p className="text-muted-foreground">
              These orders are recorded but earn nothing. Set the rate, then
              import the same files again.
            </p>
            {setupLink}
          </div>
        </div>
      )}

      {partners.length === 0 ? (
        <p className="text-sm">No new orders with a partner's code.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground">
                <th className="py-2 pr-3 font-medium">Partner</th>
                <th className="py-2 pr-3 text-right font-medium">New orders</th>
                <th className="py-2 pr-3 text-right font-medium">Base</th>
                <th className="py-2 text-right font-medium">Commission</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {partners.map((p) => (
                <tr key={p.partnerId}>
                  <td className="py-2 pr-3">{p.partnerName || "Partner"}</td>
                  <td className="tabular py-2 pr-3 text-right">{p.newCount}</td>
                  <td className="tabular py-2 pr-3 text-right">
                    {money(p.newBase)}
                  </td>
                  <td className="tabular py-2 text-right font-medium">
                    {money(p.newCommission)}
                  </td>
                </tr>
              ))}
            </tbody>
            {partners.length > 1 && (
              <tfoot>
                <tr className="border-t border-border font-medium">
                  <td className="py-2 pr-3">Total</td>
                  <td className="tabular py-2 pr-3 text-right">
                    {totals.count}
                  </td>
                  <td className="tabular py-2 pr-3 text-right">
                    {money(totals.base)}
                  </td>
                  <td className="tabular py-2 text-right">
                    {money(totals.commission)}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
          <p className="mt-2 text-xs text-muted-foreground">
            New commissions wait out the hold before they can be approved.
          </p>
        </div>
      )}

      {result.review.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium">
            Held for review ({result.review.length})
          </p>
          <ul className="space-y-1 text-sm">
            {result.review.map((r) => (
              <li key={`${r.externalOrderId}-${r.partnerId}`}>
                Order <span className="font-mono">{r.externalOrderId}</span>
                {" · "}
                {r.partnerName || "Partner"}
                {" · "}
                <span className="text-muted-foreground">
                  {REVIEW_REASON_LABELS[r.reason] ?? r.reason}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {notes.length > 0 && (
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ImportPreview;
