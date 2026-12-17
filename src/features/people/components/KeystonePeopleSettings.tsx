import {
  SwitchControl,
  SwitchHiddenInput,
  SwitchLabel,
  SwitchRoot,
  SwitchThumb,
} from "@omnidotdev/thornberry/switch";
import { useState } from "react";
import { toast } from "sonner";

import LoadingState from "@/components/core/LoadingState";
import SectionCard from "@/components/core/SectionCard";
import { skippedNotice } from "@/features/people/keystonePeople";
import useKeystonePeople from "@/features/people/useKeystonePeople";
import { KEYSTONE_APP_URL } from "@/lib/config/env.config";

import type { KeystonePeopleSource } from "@/features/people/useKeystonePeople";

/** Anchor Keystone links to (`/settings#keystone`) */
export const KEYSTONE_SETTINGS_ANCHOR = "keystone";

const SOURCES: {
  source: KeystonePeopleSource;
  label: string;
  description: string;
}[] = [
  {
    source: "forms",
    label: "Site form messages",
    description:
      "Tagged website. Their message stays in the site's inbox and shows on the contact. A message is not consent to email.",
  },
  {
    source: "newsletter",
    label: "Newsletter subscribers",
    description: "Once they confirm. Tagged newsletter, with consent to email.",
  },
];

/**
 * Add people from Keystone: who sends a form on the workspace's sites, and
 * who confirms a subscription to its newsletter. Each is off until an owner or
 * admin turns it on; a contact with the same email is updated, never doubled
 */
const KeystonePeopleSettings = ({
  organizationId,
  canManage,
}: {
  organizationId: string;
  canManage: boolean;
}) => {
  const { enabled, skipped, isLoading, setEnabled } =
    useKeystonePeople(organizationId);
  const [pending, setPending] = useState<KeystonePeopleSource | null>(null);

  const toggle = async (source: KeystonePeopleSource, on: boolean) => {
    setPending(source);
    try {
      await setEnabled(source, on);
    } catch {
      toast.error("Could not update the setting. Try again in a moment.");
    } finally {
      setPending(null);
    }
  };

  return (
    <div id={KEYSTONE_SETTINGS_ANCHOR} className="scroll-mt-24">
      <SectionCard title="Add people from Keystone">
        <p className="mb-4 text-sm text-muted-foreground">
          Keep people who reach you through your{" "}
          <a
            href={KEYSTONE_APP_URL}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-primary-600 underline-offset-2 hover:underline dark:text-primary-300"
          >
            Keystone sites
          </a>{" "}
          in your contacts. Someone already here is updated, not added twice.
          {!canManage && " Only workspace owners and admins can change this."}
        </p>
        {isLoading ? (
          <LoadingState label="Loading Keystone settings" />
        ) : (
          <div className="space-y-3">
            {SOURCES.map(({ source, label, description }) => (
              <div key={source} className="rounded-lg bg-muted px-3 py-2.5">
                <SwitchRoot
                  ids={{ hiddenInput: `keystone-people-${source}` }}
                  checked={enabled[source]}
                  disabled={!canManage || pending === source}
                  onCheckedChange={(details) => toggle(source, details.checked)}
                  className="flex items-center justify-between gap-3"
                >
                  <SwitchLabel className="text-sm font-medium">
                    {label}
                  </SwitchLabel>
                  <SwitchControl>
                    <SwitchThumb />
                  </SwitchControl>
                  <SwitchHiddenInput />
                </SwitchRoot>
                <p className="mt-1 text-xs text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
            {skipped > 0 && (
              <p className="text-sm text-muted-foreground">
                {skippedNotice(skipped)}{" "}
                <a
                  href="/pricing"
                  className="font-medium text-primary-600 underline-offset-2 hover:underline dark:text-primary-300"
                >
                  Compare plans
                </a>
              </p>
            )}
          </div>
        )}
      </SectionCard>
    </div>
  );
};

export default KeystonePeopleSettings;
