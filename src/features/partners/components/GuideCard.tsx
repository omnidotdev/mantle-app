import { DownloadIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import SectionCard from "@/components/core/SectionCard";
import { Button } from "@/components/ui/button";
import { guideFile, guideFileName } from "@/features/partners/guide";
import { PartnerGuideDocument } from "@/generated/graphql";
import { partnerErrorMessage } from "@/lib/graphql/errors";
import { graphqlFetch } from "@/lib/graphql/graphqlFetch";

import type {
  PartnerGuideQuery,
  PartnerGuideQueryVariables,
} from "@/generated/graphql";

/** Downloads a partner's guide, made from their code and terms as they are now */
const GuideCard = ({
  partnerId,
  code,
}: {
  partnerId: string;
  code: string | null;
}) => {
  const [busy, setBusy] = useState(false);

  const download = async () => {
    setBusy(true);
    try {
      const { partnerGuide } = await graphqlFetch<
        PartnerGuideQuery,
        PartnerGuideQueryVariables
      >(PartnerGuideDocument.toString(), { partnerId })();
      if (!partnerGuide) throw new Error("No guide");

      const url = URL.createObjectURL(guideFile(partnerGuide.pdfBase64));
      const link = document.createElement("a");
      link.href = url;
      link.download = guideFileName(code);
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not make the guide. Try again."),
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <SectionCard title="Partner Guide">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="min-w-0 flex-1 basis-60 text-sm text-muted-foreground">
          Their link, how they earn and the posting rules on one page, with
          their code and rate as they are today.
        </p>
        <Button variant="outline" onClick={download} disabled={busy}>
          <DownloadIcon />
          {busy ? "Making the guide" : "Download guide"}
        </Button>
      </div>
    </SectionCard>
  );
};

export default GuideCard;
