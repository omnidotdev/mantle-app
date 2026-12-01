import { Input } from "@omnidotdev/thornberry/input";
import { Label } from "@omnidotdev/thornberry/label";
import { Textarea } from "@omnidotdev/thornberry/textarea";
import { useState } from "react";

import SectionCard from "@/components/core/SectionCard";
import { SegmentedControl } from "@/components/ui/segmented-control";
import {
  MERGE_TAGS,
  addressDomain,
  applyMergeTags,
} from "@/features/campaigns/mergeTags";
import cn from "@/lib/utils";

import type { ReactNode } from "react";
import type { MergeVariables } from "@/features/campaigns/mergeTags";
import type { CampaignContent } from "@/features/campaigns/types";

export const CAMPAIGN_FORM_ID = "campaign-form";

interface CampaignEditorProps {
  value: CampaignContent;
  onChange: (value: CampaignContent) => void;
  onSubmit: () => void;
  /** Read only (the campaign was sent) */
  disabled?: boolean;
  /** Verified sending domains, for the from placeholder and a domain check */
  domains: string[];
  /** Values the preview fills merge tags with */
  previewVariables: MergeVariables;
  /** Whose values the preview shows (e.g. "Priya Raman"), or sample values */
  previewLabel: string;
}

const Field = ({
  id,
  label,
  hint,
  wide,
  children,
}: {
  id: string;
  label: string;
  hint?: ReactNode;
  wide?: boolean;
  children: ReactNode;
}) => (
  <div className={cn("space-y-1.5", wide && "sm:col-span-2")}>
    <Label htmlFor={id}>{label}</Label>
    {children}
    {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
  </div>
);

/**
 * A campaign's message: name, sender, subject, and HTML and plain-text bodies,
 * beside a live preview with merge tags filled in
 */
const CampaignEditor = ({
  value,
  onChange,
  onSubmit,
  disabled,
  domains,
  previewVariables,
  previewLabel,
}: CampaignEditorProps) => {
  const [previewMode, setPreviewMode] = useState<"html" | "text">("html");

  const set = (field: keyof CampaignContent, next: string) =>
    onChange({ ...value, [field]: next });

  const fromDomain = addressDomain(value.fromAddress);
  const unverifiedFrom =
    !!fromDomain && domains.length > 0 && !domains.includes(fromDomain);

  const subject = applyMergeTags(value.subject, previewVariables);
  const html = applyMergeTags(value.html, previewVariables, { html: true });
  const text = applyMergeTags(value.text, previewVariables);

  return (
    <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
      <SectionCard title="Message">
        <form
          id={CAMPAIGN_FORM_ID}
          method="post"
          onSubmit={(e) => {
            e.preventDefault();
            if (!disabled) onSubmit();
          }}
        >
          <fieldset
            disabled={disabled}
            className="m-0 grid min-w-0 grid-cols-1 gap-4 border-0 p-0 sm:grid-cols-2"
          >
            <Field id="campaign-name" label="Campaign name" wide>
              <Input
                id="campaign-name"
                value={value.name}
                onChange={(e) => set("name", e.target.value)}
                placeholder="e.g. Fall launch press release"
                required
              />
            </Field>

            <Field
              id="campaign-from"
              label="From"
              hint={
                unverifiedFrom
                  ? `${fromDomain} is not a verified sending domain`
                  : undefined
              }
            >
              <Input
                id="campaign-from"
                value={value.fromAddress}
                onChange={(e) => set("fromAddress", e.target.value)}
                placeholder={`Press <press@${domains[0] ?? "yourdomain.com"}>`}
                aria-invalid={unverifiedFrom || undefined}
                required
              />
            </Field>

            <Field id="campaign-reply-to" label="Reply-to">
              <Input
                id="campaign-reply-to"
                type="email"
                value={value.replyTo}
                onChange={(e) => set("replyTo", e.target.value)}
                placeholder="Optional"
              />
            </Field>

            <Field id="campaign-subject" label="Subject" wide>
              <Input
                id="campaign-subject"
                value={value.subject}
                onChange={(e) => set("subject", e.target.value)}
                placeholder="e.g. News from {{company}}"
                required
              />
            </Field>

            <Field id="campaign-html" label="HTML body" wide>
              <Textarea
                id="campaign-html"
                value={value.html}
                onChange={(e) => set("html", e.target.value)}
                rows={12}
                className="font-mono text-xs"
                placeholder="<p>Hi {{firstName}},</p>"
              />
            </Field>

            <Field
              id="campaign-text"
              label="Plain-text body"
              hint="Shown by mail apps that do not display HTML"
              wide
            >
              <Textarea
                id="campaign-text"
                value={value.text}
                onChange={(e) => set("text", e.target.value)}
                rows={6}
                placeholder="Hi {{firstName}},"
              />
            </Field>

            <div className="space-y-1.5 sm:col-span-2">
              <p className="text-xs font-medium text-muted-foreground">
                Merge tags
              </p>
              <ul className="flex flex-wrap gap-1.5">
                {MERGE_TAGS.map((tag) => (
                  <li key={tag}>
                    <code className="rounded-md bg-muted px-1.5 py-0.5 text-xs">
                      {`{{${tag}}}`}
                    </code>
                  </li>
                ))}
              </ul>
            </div>
          </fieldset>
        </form>
      </SectionCard>

      <SectionCard
        title="Preview"
        action={
          <SegmentedControl<"html" | "text">
            label="Preview format"
            size="sm"
            value={previewMode}
            onValueChange={setPreviewMode}
            options={[
              { value: "html", label: "HTML" },
              { value: "text", label: "Plain text" },
            ]}
          />
        }
        flush
        className="lg:sticky lg:top-4 lg:self-start"
      >
        <div className="space-y-1 border-b border-border px-4 py-3 text-sm sm:px-5">
          <p className="truncate">
            <span className="text-muted-foreground">Subject: </span>
            <span className="font-medium">
              {subject || <span className="text-muted-foreground">None</span>}
            </span>
          </p>
          <p className="truncate text-xs text-muted-foreground">
            Showing {previewLabel}
          </p>
        </div>
        {previewMode === "html" ? (
          value.html.trim() ? (
            // An empty sandbox runs no scripts and opens no links
            <iframe
              title="Email preview"
              sandbox=""
              srcDoc={html}
              className="h-[32rem] w-full bg-white"
            />
          ) : (
            <p className="px-4 py-10 text-center text-sm text-muted-foreground sm:px-5">
              Write the HTML body to see it here.
            </p>
          )
        ) : (
          <pre className="h-[32rem] overflow-auto px-4 py-3 font-sans text-sm whitespace-pre-wrap sm:px-5">
            {text || (
              <span className="text-muted-foreground">
                No plain-text body yet.
              </span>
            )}
          </pre>
        )}
      </SectionCard>
    </div>
  );
};

export default CampaignEditor;
