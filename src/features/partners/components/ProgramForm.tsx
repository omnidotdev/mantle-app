import { Input } from "@omnidotdev/thornberry/input";
import { Label } from "@omnidotdev/thornberry/label";
import { Textarea } from "@omnidotdev/thornberry/textarea";
import { PlusIcon, RotateCcwIcon, Trash2Icon } from "lucide-react";

import SectionCard from "@/components/core/SectionCard";
import { Button } from "@/components/ui/button";
import { etsyCouponLink } from "@/features/partners/links";
import { DEFAULT_LEVEL_ROWS } from "@/features/partners/program";

import type { FormEvent, ReactNode } from "react";
import type { LevelRow, ProgramDraft } from "@/features/partners/program";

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
  /** Put the standard agreement back, for the current settings */
  onResetTerms: () => void;
  onSubmit: () => void;
  /** Members see the program without changing it */
  readOnly?: boolean;
}

/**
 * Partner program settings: the program, how partners earn, and the agreement
 * partners sign. The page owns the Save action
 */
const ProgramForm = ({
  draft,
  onDraftChange,
  onResetTerms,
  onSubmit,
  readOnly = false,
}: ProgramFormProps) => {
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
          {draft.ruleMode === "flat" ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                id="program-rate"
                label="Commission rate (%)"
                hint="Of each order's item total after the buyer's discount, not counting shipping or tax. A partner's custom deal replaces it."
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
        </SectionCard>

        <SectionCard
          title="Agreement"
          action={
            !readOnly && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onResetTerms}
              >
                <RotateCcwIcon />
                Use the standard agreement
              </Button>
            )
          }
        >
          <div className="space-y-2">
            <Textarea
              id="program-terms"
              aria-label="Partner agreement"
              value={draft.terms}
              onChange={(e) => set("terms", e.target.value)}
              rows={18}
              className="font-mono text-xs leading-relaxed"
            />
            <p className="text-xs text-muted-foreground">
              Each partner's page fills in [PARTNER NAME], [CODE], [START DATE],
              [PAYMENT METHOD], and [10] (the buyer discount). The commission
              line follows the rate above unless you rewrite it.
            </p>
          </div>
        </SectionCard>
      </fieldset>
    </form>
  );
};

export default ProgramForm;
