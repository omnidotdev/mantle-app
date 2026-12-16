import { CopyIcon, DownloadIcon } from "lucide-react";
import { toast } from "sonner";

import SectionCard from "@/components/core/SectionCard";
import { Button } from "@/components/ui/button";
import { agreementFileName } from "@/features/partners/partner";

/**
 * The program's agreement with the partner's details filled in, to copy or
 * download and send for signing
 */
const AgreementCard = ({
  partnerName,
  agreement,
  note,
}: {
  partnerName: string;
  /** Filled-in terms, or null when the program has none */
  agreement: string | null;
  /** Something to check before sending */
  note?: string;
}) => {
  const handleCopy = async () => {
    if (!agreement) return;
    try {
      await navigator.clipboard.writeText(agreement);
      toast.success("Agreement copied");
    } catch {
      toast.error("Could not copy the agreement");
    }
  };

  const handleDownload = () => {
    if (!agreement) return;
    const url = URL.createObjectURL(
      new Blob([agreement], { type: "text/markdown;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = agreementFileName(partnerName);
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <SectionCard
      title="Agreement"
      action={
        agreement && (
          <>
            <Button variant="outline" size="sm" onClick={handleCopy}>
              <CopyIcon />
              Copy
            </Button>
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <DownloadIcon />
              Download
            </Button>
          </>
        )
      }
    >
      {note && agreement && <p className="mb-3 text-sm text-warning">{note}</p>}
      {agreement ? (
        <pre className="max-h-96 overflow-auto rounded-lg bg-muted p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap">
          {agreement}
        </pre>
      ) : (
        <p className="text-sm text-muted-foreground">
          The program has no agreement yet. Add one in the program settings.
        </p>
      )}
    </SectionCard>
  );
};

export default AgreementCard;
