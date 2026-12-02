import {
  DialogBackdrop,
  DialogContent,
  DialogDescription,
  DialogPortal,
  DialogPositioner,
  DialogRoot,
  DialogTitle,
} from "@omnidotdev/thornberry/dialog";
import { Label } from "@omnidotdev/thornberry/label";
import { NativeSelect } from "@omnidotdev/thornberry/native-select";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import LoadingState from "@/components/core/LoadingState";
import { Button } from "@/components/ui/button";
import { toValues } from "@/features/customFields/values";
import {
  companiesByPersonFrom,
  contactFiltersFromView,
  filterContacts,
} from "@/features/people/filterContacts";
import { toViewFilters } from "@/features/savedViews/filters";
import {
  useAddEmailCampaignRecipientsMutation,
  useSavedViewsQuery,
} from "@/generated/graphql";
import {
  useAllPeople,
  useWorkspaceCompanyMembers,
} from "@/lib/graphql/listQueries";

import type { Person } from "@/features/people/types";

interface AddRecipientsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  organizationId: string;
  campaignId: string;
  /** Contacts already on the campaign, so they are not counted again */
  existingPersonIds: ReadonlySet<string>;
  onAdded: () => void;
}

/** "All contacts", or the id of a saved view of contacts */
const ALL = "";

const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`;

/**
 * Add everyone in a saved view of contacts (or every contact) to a draft
 * campaign. The view's filters apply exactly as on the contacts list, and the
 * dialog shows how many of the matches have an email before adding
 */
const AddRecipientsDialog = ({
  open,
  onOpenChange,
  organizationId,
  campaignId,
  existingPersonIds,
  onAdded,
}: AddRecipientsDialogProps) => {
  const [viewId, setViewId] = useState(ALL);
  const variables = { organizationId };
  const enabled = open && !!organizationId;

  const { data: peopleData, isLoading: peopleLoading } = useAllPeople(
    variables,
    { enabled },
  );
  const { data: membersData, isLoading: membersLoading } =
    useWorkspaceCompanyMembers(variables, { enabled });
  const { data: viewsData } = useSavedViewsQuery(variables, { enabled });
  const addMutation = useAddEmailCampaignRecipientsMutation();

  const people = useMemo<Person[]>(
    () =>
      (peopleData?.people?.nodes ?? []).flatMap((node) =>
        node
          ? [
              {
                id: node.rowId,
                organizationId: node.organizationId,
                firstName: node.firstName,
                lastName: node.lastName,
                emails: (node.emails as string[]) ?? [],
                phone: node.phone ?? null,
                avatarUrl: node.avatarUrl ?? null,
                tags: (node.tags as string[]) ?? null,
                internal: node.internal ?? false,
                emailConsent: node.emailConsent ?? false,
                notes: node.notes ?? null,
                customFields: toValues(node.customFields),
                createdAt: node.createdAt ?? "",
                updatedAt: node.updatedAt ?? "",
              },
            ]
          : [],
      ),
    [peopleData],
  );

  const companiesByPerson = useMemo(
    () => companiesByPersonFrom(membersData?.companyMembers?.nodes ?? []),
    [membersData],
  );

  const views = useMemo(
    () =>
      (viewsData?.savedViews?.nodes ?? [])
        .flatMap((node) =>
          node && node.entity === "person"
            ? [
                {
                  id: node.rowId,
                  name: node.name,
                  position: node.position,
                  filters: toViewFilters(node.filters),
                },
              ]
            : [],
        )
        .sort(
          (a, b) => a.position - b.position || a.name.localeCompare(b.name),
        ),
    [viewsData],
  );

  const view = views.find((v) => v.id === viewId);

  const counts = useMemo(() => {
    const matches = view
      ? filterContacts(
          people,
          contactFiltersFromView(view.filters),
          companiesByPerson,
        )
      : people;
    const withEmail = matches.filter((p) => p.emails.length > 0);
    const toAdd = withEmail.filter((p) => !existingPersonIds.has(p.id));

    return {
      matches: matches.length,
      withEmail: withEmail.length,
      already: withEmail.length - toAdd.length,
      toAdd: toAdd.map((p) => p.id),
    };
  }, [view, people, companiesByPerson, existingPersonIds]);

  const loading = peopleLoading || membersLoading;

  const add = async () => {
    if (counts.toAdd.length === 0 || addMutation.isPending) return;

    try {
      const result = await addMutation.mutateAsync({
        input: { campaignId, personIds: counts.toAdd },
      });
      const { added, skipped } = result.addEmailCampaignRecipients;
      toast.success(
        skipped > 0
          ? `Added ${plural(added, "recipient", "recipients")}, skipped ${skipped}`
          : `Added ${plural(added, "recipient", "recipients")}`,
      );
      onAdded();
      onOpenChange(false);
    } catch {
      toast.error("Could not add recipients. Try again.");
    }
  };

  return (
    <DialogRoot
      open={open}
      onOpenChange={(details) => {
        if (addMutation.isPending) return;
        onOpenChange(details.open);
      }}
      lazyMount
      unmountOnExit
    >
      <DialogPortal>
        <DialogBackdrop />
        <DialogPositioner>
          <DialogContent className="max-w-md">
            <div className="flex flex-col gap-1.5">
              <DialogTitle>Add contacts</DialogTitle>
              <DialogDescription>
                Add everyone in a saved view of contacts, or every contact.
                Contacts without an email are left out.
              </DialogDescription>
            </div>

            {loading ? (
              <LoadingState label="Loading contacts" />
            ) : (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="recipients-view">Contacts</Label>
                  <NativeSelect
                    id="recipients-view"
                    value={viewId}
                    onChange={(e) => setViewId(e.target.value)}
                    className="h-9 w-full"
                  >
                    <option value={ALL}>All contacts</option>
                    {views.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.name}
                      </option>
                    ))}
                  </NativeSelect>
                  {views.length === 0 && (
                    <p className="text-xs text-muted-foreground">
                      Save a filtered contacts list as a view to add just those
                      contacts.
                    </p>
                  )}
                </div>

                <dl className="tabular grid grid-cols-3 gap-2 rounded-lg bg-muted px-3 py-2.5 text-center">
                  <div>
                    <dt className="text-xs text-muted-foreground">Matching</dt>
                    <dd className="text-lg font-semibold">{counts.matches}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">
                      With an email
                    </dt>
                    <dd className="text-lg font-semibold">
                      {counts.withEmail}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">
                      Already added
                    </dt>
                    <dd className="text-lg font-semibold">{counts.already}</dd>
                  </div>
                </dl>
              </div>
            )}

            <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
              <Button
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={addMutation.isPending}
              >
                Cancel
              </Button>
              <Button
                onClick={() => void add()}
                disabled={
                  loading || counts.toAdd.length === 0 || addMutation.isPending
                }
              >
                {addMutation.isPending
                  ? "Adding..."
                  : `Add ${plural(counts.toAdd.length, "contact", "contacts")}`}
              </Button>
            </div>
          </DialogContent>
        </DialogPositioner>
      </DialogPortal>
    </DialogRoot>
  );
};

export default AddRecipientsDialog;
