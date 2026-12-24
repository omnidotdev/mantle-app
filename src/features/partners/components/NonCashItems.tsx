import { Input } from "@omnidotdev/thornberry/input";
import { Label } from "@omnidotdev/thornberry/label";
import { OptionsSelect } from "@omnidotdev/thornberry/select";
import { Textarea } from "@omnidotdev/thornberry/textarea";
import { useQueryClient } from "@tanstack/react-query";
import { PencilIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import EmptyState from "@/components/core/EmptyState";
import SectionCard from "@/components/core/SectionCard";
import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import { formatCurrency, formatDate } from "@/features/invoices/types/invoice";
import {
  NON_CASH_KINDS,
  NON_CASH_KIND_LABELS,
  draftOf,
  emptyNonCashDraft,
  isNonCashKind,
  nonCashByYear,
  nonCashDraftProblem,
  nonCashFields,
  sortNonCashItems,
} from "@/features/partners/nonCash";
import {
  useCreatePartnerNonCashItemMutation,
  useDeletePartnerNonCashItemMutation,
  usePartnerNonCashItemsQuery,
  useUpdatePartnerNonCashItemMutation,
} from "@/generated/graphql";
import { partnerErrorMessage } from "@/lib/graphql/errors";
import { todayKey } from "@/lib/util/dateKey";

import type { ReactNode } from "react";
import type { NonCashDraft, NonCashItem } from "@/features/partners/nonCash";

interface NonCashItemsProps {
  organizationId: string;
  partnerId: string;
  partnerName: string;
  /** The program's currency, the one retail values are in */
  currency: string;
  /** Owner or admin: adds, edits and removes items */
  canManage: boolean;
}

const Field = ({
  id,
  label,
  hint,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  children: ReactNode;
}) => (
  <div className="space-y-1">
    <Label htmlFor={id}>{label}</Label>
    {children}
    {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
  </div>
);

/** The add and edit form */
const NonCashForm = ({
  draft,
  currency,
  onChange,
}: {
  draft: NonCashDraft;
  currency: string;
  onChange: (draft: NonCashDraft) => void;
}) => {
  const set = <K extends keyof NonCashDraft>(key: K, value: NonCashDraft[K]) =>
    onChange({ ...draft, [key]: value });

  return (
    <div className="space-y-3">
      <Field id="non-cash-kind" label="What it was">
        <OptionsSelect
          aria-label="What it was"
          value={draft.kind}
          onValueChange={(next) => {
            if (isNonCashKind(next)) set("kind", next);
          }}
          options={NON_CASH_KINDS.map((kind) => ({
            value: kind,
            label: NON_CASH_KIND_LABELS[kind],
          }))}
        />
      </Field>
      <Field id="non-cash-description" label="Description">
        <Input
          id="non-cash-description"
          value={draft.description}
          onChange={(e) => set("description", e.target.value)}
          placeholder={
            draft.kind === "plan_access" ? "Pro plan, 12 months" : "Starter kit"
          }
          maxLength={200}
          autoComplete="off"
        />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field
          id="non-cash-value"
          label={`Retail value (${currency})`}
          hint="Its regular price, before any discount"
        >
          <Input
            id="non-cash-value"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            value={draft.retailValue}
            onChange={(e) => set("retailValue", e.target.value)}
          />
        </Field>
        <Field id="non-cash-date" label="Given on">
          <Input
            id="non-cash-date"
            type="date"
            value={draft.givenOn}
            onChange={(e) => set("givenOn", e.target.value)}
            required
          />
        </Field>
      </div>
      <Field id="non-cash-note" label="Note">
        <Textarea
          id="non-cash-note"
          value={draft.note}
          onChange={(e) => set("note", e.target.value)}
          rows={2}
        />
      </Field>
    </div>
  );
};

/**
 * Free products and free plan access a partner was given, at retail value.
 * Their value counts with cash payments on the partner's 1099-NEC for the
 * year each was given. Owners and admins add, edit and remove items;
 * removing one asks first
 */
const NonCashItems = ({
  organizationId,
  partnerId,
  partnerName,
  currency,
  canManage,
}: NonCashItemsProps) => {
  const queryClient = useQueryClient();
  const { data } = usePartnerNonCashItemsQuery({ partnerId });
  const create = useCreatePartnerNonCashItemMutation();
  const update = useUpdatePartnerNonCashItemMutation();
  const remove = useDeletePartnerNonCashItemMutation();

  const items = useMemo(
    () =>
      sortNonCashItems(
        (data?.partnerNonCashItems?.nodes ?? []).flatMap((node) =>
          node ? [node as NonCashItem] : [],
        ),
      ),
    [data],
  );
  const years = useMemo(() => nonCashByYear(items), [items]);

  // The item being edited, or "new" while adding one
  const [editing, setEditing] = useState<NonCashItem | "new" | null>(null);
  const [draft, setDraft] = useState<NonCashDraft>(() =>
    emptyNonCashDraft(todayKey()),
  );
  const [saving, setSaving] = useState(false);
  const [removing, setRemoving] = useState<NonCashItem | null>(null);
  const [removeBusy, setRemoveBusy] = useState(false);

  const problem = nonCashDraftProblem(draft);

  const refresh = () =>
    queryClient.invalidateQueries({
      queryKey: usePartnerNonCashItemsQuery.getKey({ partnerId }),
    });

  const openAdd = () => {
    setDraft(emptyNonCashDraft(todayKey()));
    setEditing("new");
  };

  const openEdit = (item: NonCashItem) => {
    setDraft(draftOf(item));
    setEditing(item);
  };

  const handleSave = async () => {
    if (!editing || problem) return;
    setSaving(true);
    try {
      if (editing === "new") {
        await create.mutateAsync({
          input: {
            partnerNonCashItem: {
              organizationId,
              partnerId,
              ...nonCashFields(draft),
            },
          },
        });
        toast.success("Added to their tax record");
      } else {
        await update.mutateAsync({
          input: { rowId: editing.rowId, patch: nonCashFields(draft) },
        });
        toast.success("Saved");
      }
      setEditing(null);
    } catch (err) {
      toast.error(partnerErrorMessage(err, "Could not save it. Try again."));
    } finally {
      setSaving(false);
      await refresh();
    }
  };

  const handleRemove = async () => {
    if (!removing) return;
    setRemoveBusy(true);
    try {
      await remove.mutateAsync({ input: { rowId: removing.rowId } });
      toast.success(`Removed "${removing.description}"`);
      setRemoving(null);
    } catch (err) {
      toast.error(partnerErrorMessage(err, "Could not remove it. Try again."));
    } finally {
      setRemoveBusy(false);
      await refresh();
    }
  };

  return (
    <SectionCard
      title="Free products and plan access"
      action={
        canManage ? (
          <Button variant="outline" size="sm" onClick={openAdd}>
            <PlusIcon className="size-4" />
            Add
          </Button>
        ) : undefined
      }
    >
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          What {partnerName} got instead of cash, at its regular retail price.
          It counts with their payments on their 1099-NEC for the year it was
          given.
        </p>

        {items.length === 0 ? (
          <EmptyState
            title="Nothing recorded yet"
            description="Record free products and free plan access here so their tax form counts them."
          />
        ) : (
          <>
            <ul className="divide-y divide-border">
              {items.map((item) => (
                <li
                  key={item.rowId}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{item.description}</p>
                    <p className="text-sm text-muted-foreground">
                      {[
                        isNonCashKind(item.kind)
                          ? NON_CASH_KIND_LABELS[item.kind]
                          : item.kind,
                        formatDate(item.givenOn),
                        item.note,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </div>
                  <span className="tabular font-medium">
                    {formatCurrency(item.retailValue, currency)}
                  </span>
                  {canManage && (
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        aria-label={`Edit ${item.description}`}
                        onClick={() => openEdit(item)}
                      >
                        <PencilIcon className="size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        aria-label={`Remove ${item.description}`}
                        onClick={() => setRemoving(item)}
                      >
                        <Trash2Icon className="size-4" />
                      </Button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground">
              {years
                .map(
                  ({ year, total }) =>
                    `${year}: ${formatCurrency(total.toFixed(2), currency)}`,
                )
                .join(" · ")}
            </p>
          </>
        )}
      </div>

      <ConfirmDialog
        open={!!editing}
        onOpenChange={(open) => {
          if (!open && !saving) setEditing(null);
        }}
        title={
          editing === "new"
            ? `Record something ${partnerName} was given`
            : "Edit this item"
        }
        description="Use its regular retail price. It counts toward what they were paid in the year you gave it."
        confirmLabel={editing === "new" ? "Add" : "Save"}
        variant="default"
        className="max-w-md"
        closeOnConfirm={false}
        loading={saving}
        loadingLabel="Saving"
        confirmDisabled={!!problem}
        onConfirm={handleSave}
      >
        <NonCashForm draft={draft} currency={currency} onChange={setDraft} />
        {problem && draft.description.trim() && (
          <p className="mt-2 text-xs text-muted-foreground">{problem}</p>
        )}
      </ConfirmDialog>

      <ConfirmDialog
        open={!!removing}
        onOpenChange={(open) => {
          if (!open && !removeBusy) setRemoving(null);
        }}
        title={`Remove "${removing?.description ?? ""}"?`}
        description={`It no longer counts toward what ${partnerName} was paid on their 1099-NEC. This cannot be undone.`}
        confirmLabel="Remove"
        closeOnConfirm={false}
        loading={removeBusy}
        loadingLabel="Removing"
        onConfirm={handleRemove}
      />
    </SectionCard>
  );
};

export default NonCashItems;
