import { useQueryClient } from "@tanstack/react-query";
import { FileSearchIcon, UploadIcon } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

import SectionCard from "@/components/core/SectionCard";
import { Button } from "@/components/ui/button";
import { pluralize } from "@/features/dashboard/lib/metrics";
import ImportPreview from "@/features/partners/components/ImportPreview";
import {
  filesProblem,
  importButtonLabel,
  importCount,
} from "@/features/partners/importPreview";
import { refreshPartnerLedger } from "@/features/partners/queries";
import { useImportEtsyPartnerOrdersMutation } from "@/generated/graphql";
import { partnerErrorMessage } from "@/lib/graphql/errors";

import type { ChangeEvent, ReactNode } from "react";
import type { ImportResult } from "@/features/partners/components/ImportPreview";

/** Where Etsy keeps the export, step by step */
export const ETSY_EXPORT_STEPS = [
  "In Etsy, open Shop Manager > Settings > Options > Download Data",
  "Under CSV type, choose Orders, not Order Items",
  "Pick a month or a date range and download the CSV. Overlapping date ranges are fine: an order already imported is never counted twice",
  "Choose the files here and preview what they add",
];

interface EtsyImportProps {
  organizationId: string;
  programId: string;
  currency: string;
  setupLink: ReactNode;
}

/**
 * Etsy Orders import: read the exports in the browser, preview what they
 * add, then import. Importing is idempotent by Etsy order id, so it needs no
 * confirmation
 */
const EtsyImport = ({
  organizationId,
  programId,
  currency,
  setupLink,
}: EtsyImportProps) => {
  const queryClient = useQueryClient();
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [texts, setTexts] = useState<string[] | null>(null);
  const [preview, setPreview] = useState<ImportResult | null>(null);
  const [imported, setImported] = useState<ImportResult | null>(null);
  const [busy, setBusy] = useState<"preview" | "import" | null>(null);

  const runImport = useImportEtsyPartnerOrdersMutation();

  const reset = () => {
    setFiles([]);
    setTexts(null);
    setPreview(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleFiles = (e: ChangeEvent<HTMLInputElement>) => {
    setFiles(Array.from(e.target.files ?? []));
    setTexts(null);
    setPreview(null);
    setImported(null);
  };

  const handlePreview = async () => {
    const problem = filesProblem(files);
    if (problem) {
      toast.error(problem);
      return;
    }

    setBusy("preview");
    try {
      const read = await Promise.all(files.map((file) => file.text()));
      const result = await runImport.mutateAsync({
        input: { organizationId, programId, files: read, dryRun: true },
      });
      setTexts(read);
      setPreview(result.importEtsyPartnerOrders ?? null);
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not read these files. Try again."),
      );
    } finally {
      setBusy(null);
    }
  };

  const handleImport = async () => {
    if (!texts) return;

    setBusy("import");
    try {
      const result = await runImport.mutateAsync({
        input: { organizationId, programId, files: texts, dryRun: false },
      });
      const done = result.importEtsyPartnerOrders ?? null;
      toast.success(
        done
          ? `Imported ${pluralize(importCount(done), "order")}`
          : "Orders imported",
      );
      setImported(done);
      reset();
      await refreshPartnerLedger(queryClient);
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not import the orders. Try again."),
      );
    } finally {
      setBusy(null);
    }
  };

  const count = preview ? importCount(preview) : 0;

  return (
    <div className="space-y-6">
      <SectionCard title="Download your orders from Etsy">
        <ol className="list-decimal space-y-1.5 pl-5 text-sm">
          {ETSY_EXPORT_STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </SectionCard>

      <SectionCard title="Import">
        <div className="space-y-4">
          <input
            ref={inputRef}
            type="file"
            accept=".csv,text/csv"
            multiple
            aria-label="Choose Etsy Orders files"
            onChange={handleFiles}
            disabled={!!busy}
            className="block w-full text-sm text-muted-foreground file:mr-4 file:h-9 file:cursor-pointer file:rounded-full file:border-0 file:bg-primary/10 file:px-4 file:text-sm file:font-medium file:text-primary-600 hover:file:bg-primary/15 dark:file:text-primary-300"
          />
          {files.length > 0 && !preview && (
            <Button variant="outline" onClick={handlePreview} disabled={!!busy}>
              <FileSearchIcon />
              {busy === "preview"
                ? "Reading"
                : `Preview ${pluralize(files.length, "file")}`}
            </Button>
          )}

          {preview && (
            <div className="space-y-4 border-t border-border pt-4">
              <ImportPreview
                result={preview}
                currency={currency}
                setupLink={setupLink}
              />
              <div className="flex flex-wrap gap-2">
                <Button onClick={handleImport} disabled={!!busy || !count}>
                  <UploadIcon />
                  {busy === "import"
                    ? "Importing"
                    : count
                      ? importButtonLabel(count)
                      : "Nothing new to import"}
                </Button>
                <Button variant="outline" onClick={reset} disabled={!!busy}>
                  Choose other files
                </Button>
              </div>
            </div>
          )}

          {imported && !preview && (
            <div className="space-y-3 border-t border-border pt-4">
              <p className="font-medium">
                Imported {pluralize(importCount(imported), "order")}
              </p>
              <ImportPreview
                result={imported}
                currency={currency}
                setupLink={setupLink}
              />
            </div>
          )}
        </div>
      </SectionCard>
    </div>
  );
};

export default EtsyImport;
