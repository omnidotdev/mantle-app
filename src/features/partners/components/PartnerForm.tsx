import { Input } from "@omnidotdev/thornberry/input";
import { Label } from "@omnidotdev/thornberry/label";
import { OptionsSelect } from "@omnidotdev/thornberry/select";
import { Textarea } from "@omnidotdev/thornberry/textarea";

import SectionCard from "@/components/core/SectionCard";
import { Button } from "@/components/ui/button";
import { AdminOnly } from "@/features/partners/components/Labels";
import { etsyCouponLink, normalizeCode } from "@/features/partners/links";
import {
  PARTNER_STATUS_LABELS,
  TAX_FORM_LABELS,
  TAX_FORM_STATUSES,
  customRateChanged,
} from "@/features/partners/partner";
import { RULE_CHANGE_HINT } from "@/features/partners/rules";
import ContactPicker from "@/features/people/components/ContactPicker";
import { todayKey } from "@/lib/util/dateKey";

import type { FormEvent, ReactNode } from "react";
import type { PartnerDraft } from "@/features/partners/partner";

/** Label, control, and an optional hint under it */
const Field = ({
  id,
  label,
  hint,
  badge,
  wide,
  children,
}: {
  id: string;
  label: string;
  hint?: ReactNode;
  badge?: ReactNode;
  wide?: boolean;
  children: ReactNode;
}) => (
  <div className={wide ? "space-y-1.5 sm:col-span-2" : "space-y-1.5"}>
    <div className="flex items-center gap-2">
      <Label htmlFor={id}>{label}</Label>
      {badge}
    </div>
    {children}
    {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
  </div>
);

/** Statuses chosen in the form; removing a partner has its own action */
const EDITABLE_STATUSES = ["applied", "approved", "paused"] as const;

interface PartnerFormProps {
  formId: string;
  mode: "create" | "edit";
  draft: PartnerDraft;
  onDraftChange: (draft: PartnerDraft) => void;
  onSubmit: () => void;
  organizationId: string;
  /** The program's Etsy shop, to show the partner's link */
  etsyShop?: string | null;
  /**
   * What pausing them does to their code on its channel (see codeOffClause),
   * null for a referral link's code
   */
  codeOff?: string | null;
  /** Owners and admins set custom deals (commission rules) and record the signed agreement */
  canManage: boolean;
  /** The partner's status, when editing a removed partner (not editable here) */
  removed?: boolean;
  /**
   * Their custom deal's rate in force, when editing: changing it asks the
   * day the change takes effect
   */
  currentCustomRate?: string | null;
}

/**
 * A partner's details: their contact, first code, dates, how they are paid,
 * their tax form, and an optional custom deal. The page owns the Save action
 */
const PartnerForm = ({
  formId,
  mode,
  draft,
  onDraftChange,
  onSubmit,
  organizationId,
  etsyShop,
  codeOff = "their Etsy coupon is listed to turn off",
  canManage,
  removed = false,
  currentCustomRate = null,
}: PartnerFormProps) => {
  const set = <K extends keyof PartnerDraft>(key: K, value: PartnerDraft[K]) =>
    onDraftChange({ ...draft, [key]: value });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit();
  };

  const code = draft.code ? normalizeCode(draft.code) : null;
  const askEffectiveOn =
    mode === "edit" &&
    canManage &&
    customRateChanged(draft.customRatePercent, currentCustomRate);
  const link = code && !code.error ? etsyCouponLink(etsyShop, code.code) : null;

  return (
    <form
      id={formId}
      method="post"
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {mode === "create" && (
        <SectionCard
          title="Contact"
          action={
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() =>
                set(
                  "contactMode",
                  draft.contactMode === "existing" ? "new" : "existing",
                )
              }
            >
              {draft.contactMode === "existing"
                ? "Create a new contact"
                : "Choose an existing contact"}
            </Button>
          }
        >
          {draft.contactMode === "existing" ? (
            <Field id="partner-contact" label="Contact">
              <ContactPicker
                id="partner-contact"
                organizationId={organizationId}
                value={draft.personId}
                onValueChange={(value) => set("personId", value)}
              />
            </Field>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field id="partner-first-name" label="First name">
                <Input
                  id="partner-first-name"
                  value={draft.firstName}
                  onChange={(e) => set("firstName", e.target.value)}
                  autoComplete="off"
                />
              </Field>
              <Field id="partner-middle-name" label="Middle name (optional)">
                <Input
                  id="partner-middle-name"
                  value={draft.middleName}
                  onChange={(e) => set("middleName", e.target.value)}
                  autoComplete="off"
                />
              </Field>
              <Field id="partner-last-name" label="Last name">
                <Input
                  id="partner-last-name"
                  value={draft.lastName}
                  onChange={(e) => set("lastName", e.target.value)}
                  autoComplete="off"
                />
              </Field>
              <Field id="partner-email" label="Email" wide>
                <Input
                  id="partner-email"
                  type="email"
                  value={draft.email}
                  onChange={(e) => set("email", e.target.value)}
                  autoComplete="off"
                />
              </Field>
            </div>
          )}
        </SectionCard>
      )}

      {mode === "create" && (
        <SectionCard title="Code">
          <Field
            id="partner-code"
            label="Code"
            hint={
              code?.error
                ? code.error
                : link
                  ? `Their link: ${link}`
                  : "Letters and digits, named after the partner (for example JANE), so it keeps working if the discount changes"
            }
          >
            <Input
              id="partner-code"
              value={draft.code}
              onChange={(e) => set("code", e.target.value.toUpperCase())}
              placeholder="JANE"
              autoComplete="off"
              aria-invalid={!!code?.error || undefined}
              className="font-mono uppercase"
            />
          </Field>
        </SectionCard>
      )}

      <SectionCard title="Details">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            id="partner-started-on"
            label="Start date"
            hint="Sales from this day on count"
          >
            <Input
              id="partner-started-on"
              type="date"
              value={draft.startedOn}
              onChange={(e) => set("startedOn", e.target.value)}
              required
            />
          </Field>

          {mode === "edit" && (
            <Field
              id="partner-ended-on"
              label="Last day sales count"
              hint="Orders on this day still earn; later ones do not. Leave empty while they are a partner"
            >
              <Input
                id="partner-ended-on"
                type="date"
                min={draft.startedOn}
                value={draft.endedOn}
                onChange={(e) => set("endedOn", e.target.value)}
              />
            </Field>
          )}

          {mode === "edit" && !removed && (
            <Field
              id="partner-status"
              label="Status"
              hint={
                draft.status === "paused"
                  ? `Paused: from the day you pause, their orders go to review instead of earning, ${codeOff ? `their pending commissions are held, and ${codeOff}` : "and their pending commissions are held"}`
                  : undefined
              }
            >
              <OptionsSelect
                id="partner-status"
                value={draft.status}
                onValueChange={(value) => set("status", value)}
                options={EDITABLE_STATUSES.map((status) => ({
                  value: status,
                  label: PARTNER_STATUS_LABELS[status] ?? status,
                }))}
              />
            </Field>
          )}

          {mode === "edit" && !removed && draft.status === "paused" && (
            <Field
              id="partner-pause-reason"
              label="Why they are paused"
              hint="Required. Tell the partner this reason yourself: Mantle does not email them about a pause"
              wide
            >
              <Textarea
                id="partner-pause-reason"
                value={draft.pauseReason}
                onChange={(e) => set("pauseReason", e.target.value)}
                rows={2}
                required
              />
            </Field>
          )}

          <Field
            id="partner-payout-method"
            label="Payout method"
            hint="How you pay them. Keep account details outside Mantle"
          >
            <Input
              id="partner-payout-method"
              value={draft.payoutMethod}
              onChange={(e) => set("payoutMethod", e.target.value)}
              placeholder="PayPal"
            />
          </Field>

          <Field
            id="partner-tax-form"
            label="Tax form"
            hint={
              draft.taxFormStatus === "received"
                ? undefined
                : "Tax form needed before the first payment (W-9, or W-8BEN outside the US)"
            }
          >
            <OptionsSelect
              id="partner-tax-form"
              value={draft.taxFormStatus}
              onValueChange={(value) => set("taxFormStatus", value)}
              options={TAX_FORM_STATUSES.map((status) => ({
                value: status,
                label: TAX_FORM_LABELS[status] ?? status,
              }))}
            />
          </Field>

          <Field
            id="partner-agreement-signed-on"
            label="Agreement signed"
            badge={<AdminOnly />}
            hint="Needed before any email or payment to them. Leave empty until they sign"
          >
            <Input
              id="partner-agreement-signed-on"
              type="date"
              value={draft.agreementSignedOn}
              onChange={(e) => set("agreementSignedOn", e.target.value)}
              disabled={!canManage}
            />
          </Field>

          <Field
            id="partner-custom-rate"
            label="Custom rate (%)"
            badge={<AdminOnly />}
            hint="Custom deal: replaces the program rate. Leave empty to use the program rate"
          >
            <Input
              id="partner-custom-rate"
              type="number"
              inputMode="decimal"
              min="0"
              max="100"
              step="0.01"
              value={draft.customRatePercent}
              onChange={(e) => set("customRatePercent", e.target.value)}
              disabled={!canManage}
              placeholder="Program rate"
            />
          </Field>

          {askEffectiveOn && (
            <Field
              id="partner-rate-effective-on"
              label="Takes effect on"
              badge={<AdminOnly />}
              hint={RULE_CHANGE_HINT}
            >
              <Input
                id="partner-rate-effective-on"
                type="date"
                min={todayKey()}
                value={draft.customRateEffectiveOn}
                onChange={(e) => set("customRateEffectiveOn", e.target.value)}
                required
              />
            </Field>
          )}

          <Field
            id="partner-buyer-ids"
            label="Their own Etsy buyer ids"
            hint="Their Etsy buyer id, so their own orders are held for review. Separate several with commas"
          >
            <Input
              id="partner-buyer-ids"
              value={draft.ownBuyerIds}
              onChange={(e) => set("ownBuyerIds", e.target.value)}
              autoComplete="off"
            />
          </Field>

          <Field id="partner-notes" label="Notes" wide>
            <Textarea
              id="partner-notes"
              value={draft.notes}
              onChange={(e) => set("notes", e.target.value)}
              rows={3}
            />
          </Field>
        </div>
      </SectionCard>
    </form>
  );
};

export default PartnerForm;
