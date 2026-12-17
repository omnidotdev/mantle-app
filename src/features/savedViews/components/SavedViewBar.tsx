import {
  DialogBackdrop,
  DialogContent,
  DialogDescription,
  DialogPortal,
  DialogPositioner,
  DialogRoot,
  DialogTitle,
} from "@omnidotdev/thornberry/dialog";
import { Input } from "@omnidotdev/thornberry/input";
import { Label } from "@omnidotdev/thornberry/label";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import {
  hasFilters,
  linkNeedsViewFilters,
  sameFilters,
  toViewFilters,
} from "@/features/savedViews/filters";
import {
  useCreateSavedViewMutation,
  useDeleteSavedViewMutation,
  useSavedViewsQuery,
  useUpdateSavedViewMutation,
} from "@/generated/graphql";
import cn from "@/lib/utils";

import type { ReactNode } from "react";
import type { ViewFilters } from "@/features/savedViews/filters";

export interface SavedView {
  id: string;
  name: string;
  filters: ViewFilters;
}

interface SavedViewBarProps {
  organizationId: string;
  entity: "person" | "company";
  /** What the list holds, for the "All" chip (e.g. "contacts") */
  noun: string;
  /** The list's current filters */
  filters: ViewFilters;
  /** The open view's id, or "" for the unfiltered list */
  activeViewId: string;
  /** Open a view (null for the unfiltered list) */
  onOpen: (view: SavedView | null) => void;
  /** Records the list shows now, and in all */
  count: number;
  total: number;
  /**
   * Extra action for the open view, given the view (null for every record)
   * and why it can't be used as filtered right now (unsaved filters), if so
   */
  viewAction?: (
    view: SavedView | null,
    blockedReason: string | null,
  ) => ReactNode;
}

const MAX_NAME_LENGTH = 80;

/**
 * Named, shared slices of a list (e.g. "Press", "Investors"): one chip per
 * view, plus saving the current filters as a new view or into the open one
 */
const SavedViewBar = ({
  organizationId,
  entity,
  noun,
  filters,
  activeViewId,
  onOpen,
  count,
  total,
  viewAction,
}: SavedViewBarProps) => {
  const queryClient = useQueryClient();
  const variables = { organizationId };
  const { data } = useSavedViewsQuery(variables, {
    enabled: !!organizationId,
  });
  const refresh = () =>
    queryClient.invalidateQueries({
      queryKey: useSavedViewsQuery.getKey(variables),
    });

  const views = useMemo<SavedView[]>(
    () =>
      (data?.savedViews?.nodes ?? [])
        .flatMap((node) =>
          node && node.entity === entity
            ? [
                {
                  id: node.rowId,
                  name: node.name,
                  filters: toViewFilters(node.filters),
                  position: node.position,
                },
              ]
            : [],
        )
        .sort((a, b) => a.position - b.position || a.name.localeCompare(b.name))
        .map(({ position: _position, ...view }) => view),
    [data, entity],
  );

  const active = views.find((view) => view.id === activeViewId) ?? null;
  const changed = active ? !sameFilters(active.filters, filters) : false;

  // A link that names a view but carries no filters (a shared `?view=` URL)
  // opens the view, once the views load. Only on arrival: clearing a view's
  // filters by hand afterwards stays cleared
  const linkChecked = useRef(false);
  useEffect(() => {
    if (linkChecked.current || !data) return;
    linkChecked.current = true;
    if (linkNeedsViewFilters(active, filters)) onOpen(active);
  }, [data, active, filters, onOpen]);

  const [naming, setNaming] = useState(false);
  const [name, setName] = useState("");
  const [deleting, setDeleting] = useState<SavedView | null>(null);

  const createView = useCreateSavedViewMutation();
  const updateView = useUpdateSavedViewMutation();
  const deleteView = useDeleteSavedViewMutation();

  const trimmed = name.trim();
  const nameTaken = views.some(
    (view) => view.name.toLowerCase() === trimmed.toLowerCase(),
  );

  const save = () => {
    if (!trimmed || nameTaken) return;
    createView.mutate(
      {
        input: {
          savedView: {
            organizationId,
            entity,
            name: trimmed,
            filters,
            position: views.length,
          },
        },
      },
      {
        onSuccess: async (result) => {
          await refresh();
          setNaming(false);
          setName("");
          const id = result.createSavedView?.savedView?.rowId;
          if (id) onOpen({ id, name: trimmed, filters });
        },
        onError: () => toast.error("Could not save the view"),
      },
    );
  };

  const saveChanges = () => {
    if (!active) return;
    updateView.mutate(
      { input: { rowId: active.id, patch: { filters } } },
      {
        onSuccess: () => {
          refresh();
          toast.success(`Saved "${active.name}"`);
        },
        onError: () => toast.error("Could not update the view"),
      },
    );
  };

  const remove = () => {
    if (!deleting) return;
    const target = deleting;
    deleteView.mutate(
      { input: { rowId: target.id } },
      {
        onSuccess: async () => {
          await refresh();
          setDeleting(null);
          if (target.id === activeViewId) onOpen(null);
        },
        onError: () => toast.error("Could not delete the view"),
      },
    );
  };

  return (
    <div className="flex flex-wrap items-center gap-1.5 border-b border-border px-4 py-2.5 sm:px-5">
      <ul
        aria-label="Saved views"
        className="flex flex-wrap items-center gap-1.5"
      >
        <li>
          <ViewChip
            label={`All ${noun}`}
            active={!active && !hasFilters(filters)}
            onClick={() => onOpen(null)}
          />
        </li>
        {views.map((view) => (
          <li key={view.id} className="flex items-center">
            <ViewChip
              label={view.name}
              active={view.id === activeViewId}
              edited={view.id === activeViewId && changed}
              onClick={() => onOpen(view)}
            />
            {view.id === activeViewId && (
              <button
                type="button"
                aria-label={`Delete view ${view.name}`}
                onClick={() => setDeleting(view)}
                className="ml-0.5 rounded-full p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            )}
          </li>
        ))}
      </ul>

      <div className="ml-auto flex items-center gap-1.5">
        {active && changed && (
          <Button
            variant="ghost"
            size="sm"
            onClick={saveChanges}
            disabled={updateView.isPending}
          >
            Save changes
          </Button>
        )}
        <p
          className="tabular px-1 text-xs text-muted-foreground"
          aria-live="polite"
        >
          {count === total
            ? `${total} ${noun}`
            : `${count} of ${total} ${noun}`}
        </p>
        {viewAction?.(
          active,
          active && changed
            ? "Save changes to the view first: Herald uses the view as saved"
            : !active && hasFilters(filters)
              ? "Save these filters as a view first"
              : null,
        )}
        <Button variant="outline" size="sm" onClick={() => setNaming(true)}>
          <Plus />
          New view
        </Button>
      </div>

      <DialogRoot
        open={naming}
        onOpenChange={(details) => {
          if (createView.isPending) return;
          setNaming(details.open);
        }}
        closeOnEscape={!createView.isPending}
        closeOnInteractOutside={!createView.isPending}
        lazyMount
        unmountOnExit
      >
        <DialogPortal>
          <DialogBackdrop />
          <DialogPositioner>
            <DialogContent className="max-w-sm">
              <form
                method="post"
                className="flex flex-col gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  save();
                }}
              >
                <div className="flex flex-col gap-1.5">
                  <DialogTitle>New view</DialogTitle>
                  <DialogDescription>
                    {hasFilters(filters)
                      ? "The view keeps the list's current search, filters, and sort. Everyone in the workspace sees it."
                      : "Name the view, then filter the list and choose Save changes. Everyone in the workspace sees it."}
                  </DialogDescription>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="saved-view-name">Name</Label>
                  <Input
                    id="saved-view-name"
                    value={name}
                    maxLength={MAX_NAME_LENGTH}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Press"
                    autoFocus
                  />
                  {nameTaken && (
                    <p className="text-xs text-destructive">
                      A view with this name already exists.
                    </p>
                  )}
                </div>
                <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setNaming(false)}
                    disabled={createView.isPending}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="solid"
                    disabled={!trimmed || nameTaken || createView.isPending}
                  >
                    {createView.isPending ? "Creating" : "Create view"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </DialogPositioner>
        </DialogPortal>
      </DialogRoot>

      <ConfirmDialog
        open={!!deleting}
        onOpenChange={(open) => {
          if (!open) setDeleting(null);
        }}
        title={`Delete view "${deleting?.name ?? ""}"?`}
        description="The view is removed for everyone in the workspace. The records in it are not deleted. This cannot be undone."
        onConfirm={remove}
        closeOnConfirm={false}
        loading={deleteView.isPending}
        loadingLabel="Deleting"
      />
    </div>
  );
};

const ViewChip = ({
  label,
  active,
  edited = false,
  onClick,
}: {
  label: string;
  active: boolean;
  edited?: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    aria-pressed={active}
    onClick={onClick}
    className={cn(
      "h-7 rounded-full px-3 text-xs font-medium whitespace-nowrap transition-colors",
      active
        ? "bg-primary/10 text-primary-600 dark:text-primary-300"
        : "text-muted-foreground hover:bg-accent hover:text-foreground",
    )}
  >
    {label}
    {edited && <span className="sr-only"> (edited)</span>}
    {edited && <span aria-hidden> *</span>}
  </button>
);

export default SavedViewBar;
