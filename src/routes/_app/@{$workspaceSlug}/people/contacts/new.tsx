import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Users } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import BackLink from "@/components/core/BackLink";
import EmptyState from "@/components/core/EmptyState";
import LoadingState from "@/components/core/LoadingState";
import MobileActionBar from "@/components/core/MobileActionBar";
import PageContainer from "@/components/core/PageContainer";
import PageHeader from "@/components/core/PageHeader";
import { Button } from "@/components/ui/button";
import useCustomFields from "@/features/customFields/useCustomFields";
import { savableValues } from "@/features/customFields/values";
import ContactForm from "@/features/people/components/ContactForm";
import useHiddenFields from "@/features/people/useHiddenFields";
import {
  useAllPeopleQuery,
  useCreatePersonMutation,
} from "@/generated/graphql";
import { planLimitMessage } from "@/lib/graphql/errors";

import type { Person } from "@/features/people/types";

const defaultPerson: Partial<Person> = {
  firstName: "",
  middleName: null,
  lastName: "",
  emails: [],
  phone: null,
  avatarUrl: null,
  tags: null,
  internal: false,
  emailConsent: false,
  notes: null,
  referredById: null,
};

const NewContactPage = () => {
  const { organizationId } = Route.useRouteContext();
  const { fields: customFields } = useCustomFields(organizationId, "person");
  const { hidden, isLoading: hiddenLoading } = useHiddenFields(organizationId);
  const { workspaceSlug } = Route.useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [currentPerson, setCurrentPerson] =
    useState<Partial<Person>>(defaultPerson);
  const [saving, setSaving] = useState(false);

  const createPersonMutation = useCreatePersonMutation();

  const invalidatePeople = () => {
    queryClient.invalidateQueries({
      queryKey: useAllPeopleQuery.getKey({
        organizationId: organizationId ?? "",
      }),
    });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const result = await createPersonMutation.mutateAsync({
        input: {
          person: {
            organizationId: organizationId ?? "",
            firstName: currentPerson.firstName ?? "",
            middleName: currentPerson.middleName?.trim() || null,
            lastName: currentPerson.lastName ?? "",
            emails: currentPerson.emails ?? [],
            phone: currentPerson.phone ?? null,
            avatarUrl: currentPerson.avatarUrl ?? null,
            tags: currentPerson.tags ?? null,
            internal: currentPerson.internal ?? false,
            emailConsent: currentPerson.emailConsent ?? false,
            notes: currentPerson.notes ?? null,
            referredById: currentPerson.referredById ?? null,
            customFields: savableValues(
              currentPerson.customFields ?? {},
              customFields,
            ),
          },
        },
      });

      const newId = result.createPerson?.person?.rowId;
      invalidatePeople();
      toast.success("Contact saved");

      if (newId) {
        navigate({
          to: "/@{$workspaceSlug}/people/contacts/$contactId/edit",
          params: { workspaceSlug, contactId: newId },
        });
      }
    } catch (err) {
      toast.error(planLimitMessage(err) ?? "Failed to save contact");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    navigate({
      to: "/@{$workspaceSlug}/people",
      params: { workspaceSlug },
      search: { tab: "contacts" },
    });
  };

  const canSave = !!currentPerson.firstName?.trim() && !saving;

  const headerActions = (
    <div className="hidden md:flex md:flex-wrap md:gap-2">
      <Button variant="outline" onClick={handleCancel} disabled={saving}>
        Cancel
      </Button>
      <Button onClick={handleSave} disabled={!canSave}>
        {saving ? "Saving..." : "Save"}
      </Button>
    </div>
  );

  if (!organizationId) {
    return (
      <PageContainer width="narrow">
        <EmptyState
          icon={Users}
          title="No workspace selected"
          description="Select a workspace to create contacts."
        />
      </PageContainer>
    );
  }

  // The workspace's hidden fields decide which fields the form shows, so wait
  // for them rather than show fields that then disappear
  if (hiddenLoading) {
    return (
      <PageContainer width="narrow">
        <LoadingState label="Loading form" />
      </PageContainer>
    );
  }

  return (
    <PageContainer width="narrow">
      <PageHeader
        back={
          <BackLink
            to="/@{$workspaceSlug}/people"
            params={{ workspaceSlug }}
            search={{ tab: "contacts" }}
          >
            People
          </BackLink>
        }
        title="New contact"
        actions={headerActions}
      />

      <ContactForm
        organizationId={organizationId}
        person={currentPerson}
        hidden={hidden.person}
        onPersonChange={setCurrentPerson}
        fields={customFields}
      />

      <MobileActionBar>
        <Button variant="outline" onClick={handleCancel} disabled={saving}>
          Cancel
        </Button>
        <Button className="flex-1" onClick={handleSave} disabled={!canSave}>
          {saving ? "Saving..." : "Save"}
        </Button>
      </MobileActionBar>
    </PageContainer>
  );
};

export const Route = createFileRoute(
  "/_app/@{$workspaceSlug}/people/contacts/new",
)({
  staticData: { title: "New contact" },
  component: NewContactPage,
});
