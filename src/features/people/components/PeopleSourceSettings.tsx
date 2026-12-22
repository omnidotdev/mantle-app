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
import ProductLink from "@/components/core/ProductLink";
import SectionCard from "@/components/core/SectionCard";
import { skippedNotice } from "@/features/people/keystonePeople";
import usePeopleSources from "@/features/people/usePeopleSources";

import type { ReactNode } from "react";
import type {
  PeopleSource,
  PeopleSourceProduct,
} from "@/features/people/usePeopleSources";

/** Anchor Keystone links to (`/settings#keystone`) */
export const KEYSTONE_SETTINGS_ANCHOR = "keystone";

/** Anchor Blink can link to (`/settings#blink`) */
export const BLINK_SETTINGS_ANCHOR = "blink";

interface SourceSwitch {
  source: PeopleSource;
  label: string;
  description: string;
}

const KEYSTONE_SOURCES: SourceSwitch[] = [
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

const BLINK_SOURCES: SourceSwitch[] = [
  {
    source: "blink",
    label: "Email signups",
    description: "Once they confirm. Tagged blink, with consent to email.",
  },
];

interface ProductCardProps {
  anchor: string;
  title: string;
  /** What the card adds, with the product linked */
  intro: ReactNode;
  product: PeopleSourceProduct;
  sources: SourceSwitch[];
  loadingLabel: string;
  canManage: boolean;
  people: ReturnType<typeof usePeopleSources>;
}

/** One product's switches, and how many people its plan limit kept out */
const ProductCard = ({
  anchor,
  title,
  intro,
  product,
  sources,
  loadingLabel,
  canManage,
  people: { enabled, skipped, isLoading, setEnabled },
}: ProductCardProps) => {
  const [pending, setPending] = useState<PeopleSource | null>(null);

  const toggle = async (source: PeopleSource, on: boolean) => {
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
    <div id={anchor} className="scroll-mt-24">
      <SectionCard title={title}>
        <p className="mb-4 text-sm text-muted-foreground">
          {intro} Someone already here is updated, not added twice.
          {!canManage && " Only workspace owners and admins can change this."}
        </p>
        {isLoading ? (
          <LoadingState label={loadingLabel} />
        ) : (
          <div className="space-y-3">
            {sources.map(({ source, label, description }) => (
              <div key={source} className="rounded-lg bg-muted px-3 py-2.5">
                <SwitchRoot
                  ids={{ hiddenInput: `${product}-people-${source}` }}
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
            {skipped[product] > 0 && (
              <p className="text-sm text-muted-foreground">
                {skippedNotice(skipped[product])}{" "}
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

/**
 * Add people from other Omni products: who sends a form on the workspace's
 * Keystone sites, who confirms a subscription to its Keystone newsletter, and
 * who confirms an email signup on its Blink pages. Each is off until an owner
 * or admin turns it on; a contact with the same email is updated, never
 * doubled
 */
const PeopleSourceSettings = ({
  organizationId,
  canManage,
}: {
  organizationId: string;
  canManage: boolean;
}) => {
  const people = usePeopleSources(organizationId);

  return (
    <>
      <ProductCard
        anchor={KEYSTONE_SETTINGS_ANCHOR}
        title="Add people from Keystone"
        intro={
          <>
            Keep people who reach you through your{" "}
            <ProductLink product="keystone">Keystone sites</ProductLink> in your
            contacts.
          </>
        }
        product="keystone"
        sources={KEYSTONE_SOURCES}
        loadingLabel="Loading Keystone settings"
        canManage={canManage}
        people={people}
      />
      <ProductCard
        anchor={BLINK_SETTINGS_ANCHOR}
        title="Add people from Blink"
        intro={
          <>
            Keep people who sign up through an email signup block on your{" "}
            <ProductLink product="blink">Blink pages</ProductLink> in your
            contacts.
          </>
        }
        product="blink"
        sources={BLINK_SOURCES}
        loadingLabel="Loading Blink settings"
        canManage={canManage}
        people={people}
      />
    </>
  );
};

export default PeopleSourceSettings;
