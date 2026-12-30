import { Input } from "@omnidotdev/thornberry/input";
import { Label } from "@omnidotdev/thornberry/label";
import { Textarea } from "@omnidotdev/thornberry/textarea";
import { useState } from "react";

import SectionCard from "@/components/core/SectionCard";
import { Button } from "@/components/ui/button";
import { readGuideLogo } from "@/features/partners/guide";

import type { ReactNode } from "react";
import type { GuideDraft } from "@/features/partners/guide";

const Field = ({
  id,
  label,
  hint,
  wide,
  children,
}: {
  id: string;
  label: string;
  hint: string;
  wide?: boolean;
  children: ReactNode;
}) => (
  <div className={wide ? "space-y-1.5 sm:col-span-2" : "space-y-1.5"}>
    <Label htmlFor={id}>{label}</Label>
    {children}
    <p className="text-xs text-muted-foreground">{hint}</p>
  </div>
);

/**
 * How a program's partner guide and dashboard look, and what they say beyond
 * its terms. Codes, rates, hold and minimum always come from the program
 */
const GuideSettings = ({
  draft,
  onChange,
  needsSite,
  readOnly,
}: {
  draft: GuideDraft;
  onChange: (patch: Partial<GuideDraft>) => void;
  /** Only an Etsy program's own site is asked here; others have theirs above */
  needsSite: boolean;
  readOnly: boolean;
}) => {
  const [logoError, setLogoError] = useState<string | null>(null);

  const chooseLogo = async (file: File | undefined) => {
    if (!file) return;
    const read = await readGuideLogo(file);
    setLogoError("error" in read ? read.error : null);
    if ("logo" in read) onChange({ guideLogo: read.logo });
  };

  return (
    <SectionCard title="Partner Guide">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <p className="text-sm text-muted-foreground sm:col-span-2">
          Each partner gets a guide with their own code and links. It is made
          when they open it, so a change here or to the program shows right
          away.
        </p>

        {needsSite && (
          <Field
            id="guide-site"
            label="Your site"
            hint="For links to your own pages, which must pass ?partner=CODE on to Etsy. Leave it empty to use Etsy links only"
          >
            <Input
              id="guide-site"
              type="url"
              value={draft.guideSite}
              onChange={(e) => onChange({ guideSite: e.target.value })}
              placeholder="https://example.com"
              autoComplete="off"
            />
          </Field>
        )}

        <Field
          id="guide-accent"
          label="Color"
          hint="Headings, links and buttons. Pick one dark enough to read on white"
        >
          <div className="flex items-center gap-2">
            <span
              aria-hidden
              className="size-9 shrink-0 rounded-md border border-border"
              style={
                /^#[0-9a-f]{6}$/i.test(draft.guideAccent.trim())
                  ? { backgroundColor: draft.guideAccent.trim() }
                  : undefined
              }
            />
            <Input
              id="guide-accent"
              value={draft.guideAccent}
              onChange={(e) => onChange({ guideAccent: e.target.value })}
              placeholder="#1f2937"
              maxLength={7}
              autoComplete="off"
            />
          </div>
        </Field>

        <Field id="guide-logo" label="Logo" hint="A PNG under 100 KB">
          <div className="flex items-center gap-3">
            {draft.guideLogo && (
              <img
                src={draft.guideLogo}
                alt="Guide logo"
                className="h-9 max-w-28 object-contain"
              />
            )}
            {!readOnly && (
              <input
                id="guide-logo"
                type="file"
                accept="image/png"
                aria-describedby={logoError ? "guide-logo-error" : undefined}
                className="min-w-0 flex-1 text-sm"
                onChange={(e) => {
                  void chooseLogo(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            )}
            {!readOnly && draft.guideLogo && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => onChange({ guideLogo: "" })}
              >
                Clear
              </Button>
            )}
          </div>
          {logoError && (
            <p
              id="guide-logo-error"
              role="alert"
              className="text-xs text-destructive"
            >
              {logoError}
            </p>
          )}
        </Field>

        <Field
          id="guide-pages"
          label="Example pages"
          hint="One per line, as Label | /path. Each becomes a link with the partner's code"
          wide
        >
          <Textarea
            id="guide-pages"
            value={draft.guidePages}
            onChange={(e) => onChange({ guidePages: e.target.value })}
            placeholder={"All products | /products"}
            maxLength={2000}
            rows={4}
          />
        </Field>

        <Field
          id="guide-notes"
          label="Notes"
          hint="Anything partners should know about links or your code, one per line"
          wide
        >
          <Textarea
            id="guide-notes"
            value={draft.guideNotes}
            onChange={(e) => onChange({ guideNotes: e.target.value })}
            maxLength={2000}
            rows={3}
          />
        </Field>

        <Field
          id="guide-posting"
          label="Posting rules"
          hint="Only what's special to your brand, one per line. Every guide already covers disclosure, honesty, self-use, coupon sites, reviews and giveaways"
          wide
        >
          <Textarea
            id="guide-posting"
            value={draft.guidePosting}
            onChange={(e) => onChange({ guidePosting: e.target.value })}
            maxLength={4000}
            rows={5}
          />
        </Field>
      </div>
    </SectionCard>
  );
};

export default GuideSettings;
