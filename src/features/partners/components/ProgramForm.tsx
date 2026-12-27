import { Input } from "@omnidotdev/thornberry/input";
import { Label } from "@omnidotdev/thornberry/label";
import { Textarea } from "@omnidotdev/thornberry/textarea";
import { PlusIcon, RotateCcwIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";

import ProductLink from "@/components/core/ProductLink";
import SectionCard from "@/components/core/SectionCard";
import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import { SegmentedControl } from "@/components/ui/segmented-control";
import HeraldLink from "@/features/herald/components/HeraldLink";
import {
  AGREEMENT_BLANKS,
  standardAgreement,
} from "@/features/partners/agreement";
import AgreementText from "@/features/partners/components/AgreementText";
import GuideSettings from "@/features/partners/components/GuideSettings";
import { etsyCouponLink, haloStoreLink } from "@/features/partners/links";
import {
  DEFAULT_LEVEL_ROWS,
  needsRecurringMonths,
  unknownWelcomeBlanks,
} from "@/features/partners/program";
import { RULE_CHANGE_HINT } from "@/features/partners/rules";

import type { FormEvent, ReactNode } from "react";
import type { LevelRow, ProgramDraft } from "@/features/partners/program";

/** Whether the agreement shows as markdown to edit or as the partner reads it */
type TermsView = "edit" | "preview";

/** Form id, so Save buttons outside the form (page header, phone bar) submit it */
export const PROGRAM_FORM_ID = "partner-program-form";

/** Label, control, and an optional hint under it */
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
  <div className={wide ? "space-y-1.5 sm:col-span-2" : "space-y-1.5"}>
    <Label htmlFor={id}>{label}</Label>
    {children}
    {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
  </div>
);

interface ProgramFormProps {
  draft: ProgramDraft;
  onDraftChange: (draft: ProgramDraft) => void;
  /**
   * Put the standard agreement for the program's type back, once the user
   * confirms replacing the draft's text
   */
  onResetTerms: () => void;
  /** Mantle's welcome email and the blanks it may hold, once loaded */
  welcomeDefault?: {
    subject: string;
    message: string;
    blanks: string[];
  } | null;
  onSubmit: () => void;
  /** Members see the program without changing it */
  readOnly?: boolean;
  /** A change scheduled for the commission, shown above it */
  commissionNotice?: ReactNode;
  /**
   * The day a change to the commission takes effect, asked while the draft
   * changes the rule in force
   */
  effectiveOn?: {
    value: string;
    /** Earliest day allowed (today) */
    min: string;
    onChange: (value: string) => void;
  } | null;
}

/**
 * Partner program settings: the program, how partners earn, the agreement
 * partners sign, and the emails they get. The page owns the Save action
 */
const ProgramForm = ({
  draft,
  onDraftChange,
  onResetTerms,
  welcomeDefault,
  onSubmit,
  readOnly = false,
  commissionNotice,
  effectiveOn,
}: ProgramFormProps) => {
  const [termsView, setTermsView] = useState<TermsView>("edit");
  const [resetOpen, setResetOpen] = useState(false);

  const set = <K extends keyof ProgramDraft>(key: K, value: ProgramDraft[K]) =>
    onDraftChange({ ...draft, [key]: value });

  const setLevel = (index: number, patch: Partial<LevelRow>) =>
    set(
      "levels",
      draft.levels.map((row, i) => (i === index ? { ...row, ...patch } : row)),
    );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!readOnly) onSubmit();
  };

  const sampleLink = etsyCouponLink(draft.etsyShop, "JANE");
  const haloSampleLink = haloStoreLink(draft.haloStoreUrl, "JANE");

  const blanks = welcomeDefault?.blanks ?? [];
  const unknownBlanks = blanks.length
    ? unknownWelcomeBlanks(
        `${draft.welcomeSubject}\n${draft.welcomeMessage}`,
        blanks,
      )
    : [];
  const customWelcome = !!(
    draft.welcomeSubject.trim() || draft.welcomeMessage.trim()
  );

  const standardKind =
    standardAgreement(draft).kind === "link" ? "link-program" : "shop";
  const monthsRequired = needsRecurringMonths(draft);

  return (
    <form
      id={PROGRAM_FORM_ID}
      method="post"
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <fieldset disabled={readOnly} className="min-w-0 space-y-6">
        <SectionCard title="Program">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field id="program-name" label="Name">
              <Input
                id="program-name"
                value={draft.name}
                onChange={(e) => set("name", e.target.value)}
                required
              />
            </Field>

            <Field
              id="program-etsy-shop"
              label="Etsy shop"
              hint={
                sampleLink
                  ? `Partner links look like ${sampleLink}`
                  : "The shop name in your Etsy address (shopname.etsy.com)"
              }
            >
              <Input
                id="program-etsy-shop"
                value={draft.etsyShop}
                onChange={(e) => set("etsyShop", e.target.value)}
                placeholder="shopname"
                autoComplete="off"
              />
            </Field>

            <Field
              id="program-halo-store"
              label="Halo store"
              hint={
                <>
                  The id of the <ProductLink product="halo" /> store whose
                  orders credit partners' codes. Leave it empty if you don't
                  sell there
                </>
              }
            >
              <Input
                id="program-halo-store"
                value={draft.haloStoreId}
                onChange={(e) => set("haloStoreId", e.target.value)}
                placeholder="1b2c3d4e-5f6a-4b8c-9d0e-1f2a3b4c5d6e"
                autoComplete="off"
              />
            </Field>

            <Field
              id="program-halo-store-url"
              label="Halo storefront"
              hint={
                haloSampleLink
                  ? `Partner links look like ${haloSampleLink}`
                  : "The store's web address. Partner links open it with their code applied"
              }
            >
              <Input
                id="program-halo-store-url"
                type="url"
                value={draft.haloStoreUrl}
                onChange={(e) => set("haloStoreUrl", e.target.value)}
                placeholder="https://example.com"
                autoComplete="off"
              />
            </Field>

            <Field
              id="program-discount"
              label="Buyer discount (%)"
              hint="What a partner's code takes off for their audience"
            >
              <Input
                id="program-discount"
                type="number"
                inputMode="numeric"
                min="0"
                max="100"
                step="1"
                value={draft.buyerDiscountPercent}
                onChange={(e) => set("buyerDiscountPercent", e.target.value)}
              />
            </Field>

            <Field
              id="program-hold"
              label="Hold (days)"
              hint="Each sale waits this long, for returns, before its commission is approved"
            >
              <Input
                id="program-hold"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                value={draft.holdDays}
                onChange={(e) => set("holdDays", e.target.value)}
              />
            </Field>

            <Field
              id="program-minimum"
              label="Minimum payment ($)"
              hint="Smaller balances carry over to the next month"
            >
              <Input
                id="program-minimum"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                value={draft.minimumPayout}
                onChange={(e) => set("minimumPayout", e.target.value)}
              />
            </Field>

            <Field
              id="program-link-site"
              label="Link site"
              hint="Where customers sign up and subscribe. Set, each partner page builds their links to it"
            >
              <Input
                id="program-link-site"
                type="url"
                value={draft.linkSite}
                onChange={(e) => set("linkSite", e.target.value)}
                placeholder="https://example.com"
                autoComplete="off"
              />
            </Field>

            <Field
              id="program-recurring-months"
              label="Recurring months"
              hint={
                monthsRequired
                  ? "Required when partners share a link: how many months a referred customer earns commission"
                  : "How many months a referred customer earns commission, when partners share a link"
              }
            >
              <Input
                id="program-recurring-months"
                type="number"
                inputMode="numeric"
                min="1"
                max="120"
                step="1"
                required={monthsRequired}
                value={draft.recurringMonths}
                onChange={(e) => set("recurringMonths", e.target.value)}
              />
            </Field>
          </div>
        </SectionCard>

        <SectionCard
          title="Commission"
          action={
            !readOnly &&
            (draft.ruleMode === "flat" ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  onDraftChange({
                    ...draft,
                    ruleMode: "levels",
                    levels: draft.levels.length
                      ? draft.levels
                      : DEFAULT_LEVEL_ROWS,
                  })
                }
              >
                <PlusIcon />
                Add levels
              </Button>
            ) : (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => set("ruleMode", "flat")}
              >
                Use one rate
              </Button>
            ))
          }
        >
          {commissionNotice && <div className="mb-4">{commissionNotice}</div>}
          {draft.ruleMode === "flat" ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                id="program-rate"
                label="Commission rate (%)"
                hint={
                  <>
                    Of each order's item total after the buyer's discount, not
                    counting shipping or tax. On <ProductLink product="halo" />,
                    only the products the code covers count. A partner's custom
                    deal replaces it.
                  </>
                }
              >
                <Input
                  id="program-rate"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  max="100"
                  step="0.01"
                  value={draft.ratePercent}
                  onChange={(e) => set("ratePercent", e.target.value)}
                  required
                />
              </Field>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                A partner's rate rises with their approved sales. A new level
                applies from their next order, and a level once reached is kept.
                A partner's custom deal replaces the levels.
              </p>
              <ul className="space-y-2">
                {draft.levels.map((row, index) => (
                  <li
                    // biome-ignore lint/suspicious/noArrayIndexKey: rows have no id and are edited in place
                    key={index}
                    className="grid grid-cols-[1fr_1fr_auto] items-end gap-3"
                  >
                    <Field
                      id={`level-from-${index}`}
                      label={index === 0 ? "From sales of ($)" : "From ($)"}
                    >
                      <Input
                        id={`level-from-${index}`}
                        type="number"
                        inputMode="decimal"
                        min="0"
                        step="0.01"
                        value={row.from}
                        readOnly={index === 0}
                        onChange={(e) =>
                          setLevel(index, { from: e.target.value })
                        }
                      />
                    </Field>
                    <Field id={`level-rate-${index}`} label="Rate (%)">
                      <Input
                        id={`level-rate-${index}`}
                        type="number"
                        inputMode="decimal"
                        min="0"
                        max="100"
                        step="0.01"
                        value={row.percent}
                        onChange={(e) =>
                          setLevel(index, { percent: e.target.value })
                        }
                      />
                    </Field>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label={`Remove level ${index + 1}`}
                      disabled={index === 0}
                      onClick={() =>
                        set(
                          "levels",
                          draft.levels.filter((_, i) => i !== index),
                        )
                      }
                    >
                      <Trash2Icon />
                    </Button>
                  </li>
                ))}
              </ul>
              {!readOnly && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    set("levels", [...draft.levels, { from: "", percent: "" }])
                  }
                >
                  <PlusIcon />
                  Add level
                </Button>
              )}
            </div>
          )}
          {effectiveOn && !readOnly && (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                id="program-rule-effective-on"
                label="Takes effect on"
                hint={RULE_CHANGE_HINT}
              >
                <Input
                  id="program-rule-effective-on"
                  type="date"
                  min={effectiveOn.min}
                  value={effectiveOn.value}
                  onChange={(e) => effectiveOn.onChange(e.target.value)}
                  required
                />
              </Field>
            </div>
          )}
        </SectionCard>

        <SectionCard
          title="Agreement"
          action={
            !readOnly && (
              <>
                <SegmentedControl<TermsView>
                  label="Agreement view"
                  size="sm"
                  value={termsView}
                  onValueChange={setTermsView}
                  options={[
                    { value: "edit", label: "Edit" },
                    { value: "preview", label: "Preview" },
                  ]}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setResetOpen(true)}
                >
                  <RotateCcwIcon />
                  Use the standard agreement
                </Button>
              </>
            )
          }
        >
          <div className="space-y-2">
            {readOnly || termsView === "preview" ? (
              draft.terms.trim() ? (
                <AgreementText text={draft.terms} />
              ) : (
                <p className="text-sm text-muted-foreground">
                  The program has no agreement yet.
                </p>
              )
            ) : (
              <Textarea
                id="program-terms"
                aria-label="Partner agreement"
                value={draft.terms}
                onChange={(e) => set("terms", e.target.value)}
                rows={18}
                className="font-mono text-xs leading-relaxed"
              />
            )}
            <p className="text-xs text-muted-foreground">
              Each partner's agreement fills its blanks from your workspace
              settings ({AGREEMENT_BLANKS.workspace.join(", ")}), this program (
              {AGREEMENT_BLANKS.program.join(", ")}), the partner (
              {AGREEMENT_BLANKS.partner.join(", ")}) and whoever sends it, who
              countersigns for the company ([SIGNER NAME], [SIGNER TITLE] from
              your settings, and [SIGNER] for both, e.g. "Jane Doe, Owner"). It
              is never sent with a blank left.
            </p>
            <p className="text-xs text-muted-foreground">
              The standard agreement is a starting point, not legal advice.
              Review it for your business before partners sign it.
            </p>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              id="program-terms-version"
              label="Version"
              hint="Raise it whenever what the agreement says changes after a partner was sent it"
            >
              <Input
                id="program-terms-version"
                type="number"
                min={1}
                step={1}
                inputMode="numeric"
                value={draft.termsVersion}
                onChange={(e) => set("termsVersion", e.target.value)}
                required
              />
            </Field>
            <Field id="program-terms-version-date" label="Version date">
              <Input
                id="program-terms-version-date"
                type="date"
                value={draft.termsVersionDate}
                onChange={(e) => set("termsVersionDate", e.target.value)}
                required
              />
            </Field>
          </div>
        </SectionCard>

        <SectionCard
          title="Partner emails"
          action={
            !readOnly &&
            customWelcome && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  onDraftChange({
                    ...draft,
                    welcomeSubject: "",
                    welcomeMessage: "",
                  })
                }
              >
                <RotateCcwIcon />
                Use Mantle's default
              </Button>
            )
          }
        >
          <div className="space-y-4">
            <Field
              id="program-partner-sender"
              label="Partner sender"
              hint={
                <>
                  Welcome emails and payment statements come from this address.
                  It must be on a domain verified in{" "}
                  <HeraldLink page="domains" />. Leave it empty to use the
                  workspace email.
                </>
              }
            >
              <Input
                id="program-partner-sender"
                type="email"
                value={draft.partnerSenderEmail}
                onChange={(e) => set("partnerSenderEmail", e.target.value)}
                placeholder="partners@yourshop.com"
                autoComplete="off"
              />
            </Field>

            <Field id="program-welcome-subject" label="Welcome subject">
              <Input
                id="program-welcome-subject"
                value={draft.welcomeSubject}
                onChange={(e) => set("welcomeSubject", e.target.value)}
                placeholder={welcomeDefault?.subject}
                maxLength={200}
                autoComplete="off"
              />
            </Field>

            <Field
              id="program-welcome-message"
              label="Welcome message"
              hint="Dispatching a partner sends this with their agreement. Leave both empty to use Mantle's welcome, shown in grey."
            >
              <Textarea
                id="program-welcome-message"
                value={draft.welcomeMessage}
                onChange={(e) => set("welcomeMessage", e.target.value)}
                placeholder={welcomeDefault?.message}
                rows={14}
                className="text-sm leading-relaxed"
              />
            </Field>

            {blanks.length > 0 && (
              <p className="text-xs text-muted-foreground">
                Each partner's welcome fills in{" "}
                {blanks.map((blank, index) => (
                  <span key={blank}>
                    {index > 0 &&
                      (index === blanks.length - 1 ? ", and " : ", ")}
                    <code className="font-mono">{blank}</code>
                  </span>
                ))}
                .
              </p>
            )}

            {unknownBlanks.length > 0 && (
              <p className="text-xs text-destructive">
                Mantle cannot fill {unknownBlanks.join(", ")}. Use only the
                blanks listed above.
              </p>
            )}
          </div>
        </SectionCard>

        <GuideSettings
          draft={draft}
          onChange={(patch) => onDraftChange({ ...draft, ...patch })}
          needsSite={!!draft.etsyShop.trim()}
          readOnly={readOnly}
        />
      </fieldset>

      {/* Rendered in a portal, so its buttons never submit the form */}
      <ConfirmDialog
        open={resetOpen}
        onOpenChange={setResetOpen}
        title={`Replace the agreement with the standard ${standardKind} agreement?`}
        description="The agreement text in this draft is replaced with the standard one, and any changes you made to it are lost. This cannot be undone."
        confirmLabel="Replace agreement"
        onConfirm={onResetTerms}
      />
    </form>
  );
};

export default ProgramForm;
