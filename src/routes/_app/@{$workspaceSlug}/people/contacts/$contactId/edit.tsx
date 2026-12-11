import { useQueryClient } from "@tanstack/react-query";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { Trash2, Users } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import BackLink from "@/components/core/BackLink";
import EmptyState from "@/components/core/EmptyState";
import LoadingState from "@/components/core/LoadingState";
import MobileActionBar from "@/components/core/MobileActionBar";
import PageContainer from "@/components/core/PageContainer";
import PageHeader from "@/components/core/PageHeader";
import { Button, buttonVariants } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import ContactEmailActivity from "@/features/campaigns/components/ContactEmailActivity";
import useCustomFields from "@/features/customFields/useCustomFields";
import { savableValues, toValues } from "@/features/customFields/values";
import ContactCompanies from "@/features/people/components/ContactCompanies";
import ContactForm from "@/features/people/components/ContactForm";
import ContactReferrals from "@/features/people/components/ContactReferrals";
import { MobileDeleteMenu } from "@/features/people/components/RowActions";
import { personName } from "@/features/people/types";
import useHiddenFields from "@/features/people/useHiddenFields";
import {
  useAllPeopleQuery,
  useDeletePersonMutation,
  useUpdatePersonMutation,
} from "@/generated/graphql";
import app from "@/lib/config/app.config";
import { useAllPeople } from "@/lib/graphql/listQueries";

import type { Person } from "@/features/people/types";

const EditContactPage = () => {
  const { organizationId } = Route.useRouteContext();
  const { fields: customFields } = useCustomFields(organizationId, "person");
  const { hidden, isLoading: hiddenLoading } = useHiddenFields(organizationId);
  const { workspaceSlug, contactId } = Route.useParams();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [saving, setSaving] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [currentPerson, setCurrentPerson] = useState<Partial<Person>>({});
  const [initialized, setInitialized] = useState(false);

  const { data: peopleData, isLoading } = useAllPeople(
    { organizationId: organizationId ?? "" },
    { enabled: !!organizationId },
  );

  const people = useMemo(
    () =>
      (peopleData?.people?.nodes ?? []).flatMap((node) => {
        if (!node) return [];
        return [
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
            referredById: node.referredById ?? null,
            customFields: toValues(node.customFields),
            createdAt: node.createdAt ?? "",
            updatedAt: node.updatedAt ?? "",
          },
        ];
      }),
    [peopleData],
  );

  const person = useMemo(
    () => people.find((p) => p.id === contactId),
    [people, contactId],
  );

  useEffect(() => {
    if (person && !initialized) {
      setCurrentPerson(person);
      setInitialized(true);
    }
  }, [person, initialized]);

  const invalidatePeople = () => {
    queryClient.invalidateQueries({
      queryKey: useAllPeopleQuery.getKey({
        organizationId: organizationId ?? "",
      }),
    });
  };

  const updatePersonMutation = useUpdatePersonMutation();

  const handleSave = async () => {
    setSaving(true);
    try {
      await updatePersonMutation.mutateAsync({
        input: {
          rowId: contactId,
          patch: {
            firstName: currentPerson.firstName,
            lastName: currentPerson.lastName,
            emails: currentPerson.emails,
            phone: currentPerson.phone,
            avatarUrl: currentPerson.avatarUrl,
            tags: currentPerson.tags,
            internal: currentPerson.internal,
            emailConsent: currentPerson.emailConsent,
            notes: currentPerson.notes,
            referredById: currentPerson.referredById ?? null,
            customFields: savableValues(
              currentPerson.customFields ?? {},
              customFields,
            ),
          },
        },
      });
      invalidatePeople();
      toast.success("Contact saved");
    } catch {
      toast.error("Failed to save contact");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    if (person) {
      setCurrentPerson(person);
    }
  };

  const deletePersonMutation = useDeletePersonMutation();

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deletePersonMutation.mutateAsync({ input: { rowId: contactId } });
      invalidatePeople();
      toast.success("Contact deleted");
      setDeleteOpen(false);
      navigate({
        to: "/@{$workspaceSlug}/people",
        params: { workspaceSlug },
        search: { tab: "contacts" },
      });
    } catch {
      toast.error("Failed to delete contact");
    } finally {
      setDeleting(false);
    }
  };

  const canSave = !!currentPerson.firstName?.trim() && !saving;

  const headerActions = (
    <div className="hidden md:flex md:flex-wrap md:gap-2">
      <Button
        variant="ghost"
        onClick={() => setDeleteOpen(true)}
        disabled={saving || deleting}
        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
      >
        <Trash2 />
        Delete
      </Button>
      <Button variant="outline" onClick={handleCancel} disabled={saving}>
        Cancel
      </Button>
      <Button onClick={handleSave} disabled={!canSave}>
        {saving ? "Saving..." : "Save"}
      </Button>
    </div>
  );

  const backLink = (
    <BackLink
      to="/@{$workspaceSlug}/people"
      params={{ workspaceSlug }}
      search={{ tab: "contacts" }}
    >
      People
    </BackLink>
  );

  if (!organizationId) {
    return (
      <PageContainer width="narrow">
        <EmptyState
          icon={Users}
          title="No workspace selected"
          description="Select a workspace to edit contacts."
        />
      </PageContainer>
    );
  }

  // Keep loading until the record (and the workspace's hidden fields) fill
  // the form, so it never shows blank or with fields about to hide
  if (isLoading || hiddenLoading || (person && !initialized)) {
    return (
      <PageContainer width="narrow">
        <LoadingState label="Loading contact" />
      </PageContainer>
    );
  }

  if (!person) {
    return (
      <PageContainer width="narrow">
        <PageHeader back={backLink} title="Contact" />
        <EmptyState
          icon={Users}
          title="Contact not found"
          description="It may have been deleted, or the link is out of date."
          action={
            <Link
              to="/@{$workspaceSlug}/people"
              params={{ workspaceSlug }}
              search={{ tab: "contacts" }}
              className={buttonVariants({ variant: "outline" })}
            >
              Back to people
            </Link>
          }
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer width="narrow">
      <PageHeader
        back={backLink}
        title={`Edit ${personName(person)}`}
        actions={headerActions}
      />

      <div className="space-y-5">
        <ContactForm
          organizationId={organizationId}
          person={currentPerson}
          hidden={hidden.person}
          onPersonChange={setCurrentPerson}
          fields={customFields}
        />

        <ContactCompanies
          personId={contactId}
          organizationId={organizationId}
        />

        <ContactReferrals
          referred={people.filter((p) => p.referredById === contactId)}
          workspaceSlug={workspaceSlug}
        />

        {app.modules.campaigns.enabled && (
          <ContactEmailActivity
            personId={contactId}
            workspaceSlug={workspaceSlug}
          />
        )}
      </div>

      <MobileActionBar>
        <MobileDeleteMenu
          label="Delete contact"
          onDelete={() => setDeleteOpen(true)}
          disabled={saving || deleting}
        />
        <Button variant="outline" onClick={handleCancel} disabled={saving}>
          Cancel
        </Button>
        <Button className="flex-1" onClick={handleSave} disabled={!canSave}>
          {saving ? "Saving..." : "Save"}
        </Button>
      </MobileActionBar>

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title={`Delete contact "${personName(person)}"?`}
        description="This permanently deletes the contact. This action cannot be undone."
        confirmLabel="Delete contact"
        closeOnConfirm={false}
        loading={deleting}
        loadingLabel="Deleting..."
        onConfirm={handleDelete}
      />
    </PageContainer>
  );
};

export const Route = createFileRoute(
  "/_app/@{$workspaceSlug}/people/contacts/$contactId/edit",
)({
  staticData: { title: "Edit contact" },
  component: EditContactPage,
});
