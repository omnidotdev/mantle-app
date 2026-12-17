import { CopyIcon, DownloadIcon } from "lucide-react";
import { toast } from "sonner";

import SectionCard from "@/components/core/SectionCard";
import { Button } from "@/components/ui/button";
import { agreementView } from "@/features/partners/agreement";
import { downloadText } from "@/features/partners/download";
import { agreementFileName } from "@/features/partners/partner";

import type { SentAgreement } from "@/features/partners/agreement";

/**
 * The partner's agreement, to copy or download: the one they were sent (and
 * may have signed), kept as it was even after the program's terms change, or
 * the program's current terms with their details filled in when none was
 * sent yet
 */
const AgreementCard = ({
  partnerName,
  current,
  sent,
  signedOn,
  note,
}: {
  partnerName: string;
  /** The program's terms filled in, or null when the program has none */
  current: string | null;
  /** The agreement they were sent, when Mantle kept it */
  sent: SentAgreement | null;
  /** The day they signed, when they have */
  signedOn?: string | null;
  /** Something to check before sending */
  note?: string;
}) => {
  const view = agreementView({ current, sent, signedOn });
  const agreement = view.text;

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
    downloadText(
      agreement,
      agreementFileName(partnerName),
      "text/markdown;charset=utf-8",
    );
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
      {view.caption && (
        <p className="mb-3 text-sm text-muted-foreground">{view.caption}</p>
      )}
      {view.changed && (
        <p className="mb-3 text-sm text-warning">
          The program&apos;s terms have changed since this agreement was sent.
        </p>
      )}
      {note && agreement && !view.fromSnapshot && (
        <p className="mb-3 text-sm text-warning">{note}</p>
      )}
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
