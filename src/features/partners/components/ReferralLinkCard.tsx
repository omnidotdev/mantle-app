import { Input } from "@omnidotdev/thornberry/input";
import { CopyIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import SectionCard from "@/components/core/SectionCard";
import { Button } from "@/components/ui/button";
import { referralLink } from "@/features/partners/links";

/**
 * Builds a partner's links to the program's site: any page there, with their
 * code as `ref`. Customers who sign up through one are credited to them
 */
const ReferralLinkCard = ({
  site,
  code,
}: {
  /** The program's link site, e.g. https://omni.dev */
  site: string;
  /** The partner's active code, null when they have none */
  code: string | null;
}) => {
  const [path, setPath] = useState("/");
  const link = referralLink(site, path, code);

  const copy = async () => {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      toast.success("Link copied");
    } catch {
      toast.error("Could not copy the link");
    }
  };

  return (
    <SectionCard title="Referral links">
      <div className="space-y-3 text-sm">
        <p className="text-muted-foreground">
          Link any page on {site.replace(/^https:\/\//, "")}. Customers who sign
          up after clicking one earn this partner commission when they pay.
        </p>
        {code ? (
          <>
            <div className="space-y-1.5">
              <label htmlFor="referral-link-page" className="font-medium">
                Page
              </label>
              <Input
                id="referral-link-page"
                value={path}
                onChange={(event) => setPath(event.target.value)}
                placeholder="/pricing"
                aria-describedby="referral-link-result"
              />
            </div>
            <div className="flex items-center gap-2">
              <code
                id="referral-link-result"
                className="min-w-0 flex-1 truncate rounded-md bg-muted px-2 py-1.5 font-mono text-xs"
              >
                {link ?? "Enter a page on this site"}
              </code>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={!link}
                onClick={copy}
              >
                <CopyIcon />
                Copy
              </Button>
            </div>
          </>
        ) : (
          <p>Add a code that is earning to build their links.</p>
        )}
      </div>
    </SectionCard>
  );
};

export default ReferralLinkCard;
