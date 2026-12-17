import { Portal } from "@ark-ui/react";
import {
  MenuContent,
  MenuItem,
  MenuPositioner,
  MenuRoot,
  MenuTrigger,
} from "@omnidotdev/thornberry/menu";
import { useQueryClient } from "@tanstack/react-query";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  CalendarPlus,
  HandHeart,
  Mail,
  MailCheck,
  MoreHorizontal,
  Pencil,
  Phone,
  ReceiptText,
  Trash2,
  UserRound,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import BackLink from "@/components/core/BackLink";
import EmptyState from "@/components/core/EmptyState";
import LoadingState from "@/components/core/LoadingState";
import MobileActionBar from "@/components/core/MobileActionBar";
import PageContainer from "@/components/core/PageContainer";
import SectionCard from "@/components/core/SectionCard";
import StatCard from "@/components/core/StatCard";
import StatusBadge from "@/components/core/StatusBadge";
import { Button, buttonVariants } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import { PhoneDisplay } from "@/components/ui/phone-display";
import ContactEmailActivity from "@/features/campaigns/components/ContactEmailActivity";
import useCustomFields from "@/features/customFields/useCustomFields";
import { formatShortDate } from "@/features/invoices/types/invoice";
import Avatar from "@/features/people/components/Avatar";
import ContactSources from "@/features/people/components/ContactSources";
import fieldProperties from "@/features/people/components/fieldProperties";
import PersonList from "@/features/people/components/PersonList";
import PropertyList from "@/features/people/components/PropertyList";
import RecordHeader from "@/features/people/components/RecordHeader";
import RecordInvoices from "@/features/people/components/RecordInvoices";
import TagChip from "@/features/people/components/TagChip";
import { contactDeleteFailure } from "@/features/people/contactDeleteError";
import { fullPersonName, personName } from "@/features/people/types";
import useHiddenFields from "@/features/people/useHiddenFields";
import usePeopleDirectory, {
  formatMoney,
} from "@/features/people/usePeopleDirectory";
import {
  useAllPeopleQuery,
  useContactInvoicesQuery,
  useDeletePersonMutation,
} from "@/generated/graphql";
import app from "@/lib/config/app.config";
import { useCompanyMembersByPerson } from "@/lib/graphql/listQueries";

import type { Property } from "@/features/people/components/PropertyList";

const ContactPage = () => {
  const { organizationId } = Route.useRouteContext();
  const { workspaceSlug, contactId } = Route.useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [deleteOpen, setDeleteOpen] = useState(false);

  const directory = usePeopleDirectory(organizationId);
  const { fields } = useCustomFields(organizationId, "person");
  const { hidden } = useHiddenFields(organizationId);
  const { data: membersData } = useCompanyMembersByPerson(
    { personId: contactId },
    { enabled: !!contactId },
  );
  const { data: invoicesData, isLoading: invoicesLoading } =
    useContactInvoicesQuery(
      { organizationId: organizationId ?? "", contactId },
      { enabled: !!organizationId && app.modules.invoices.enabled },
    );
  const deletePerson = useDeletePersonMutation();

  const backLink = (
    <BackLink
      to="/@{$workspaceSlug}/people"
      params={{ workspaceSlug }}
      search={{ tab: "contacts" }}
    >
      Contacts
    </BackLink>
  );

  if (directory.isLoading) {
    return (
      <PageContainer>
        <LoadingState label="Loading contact" />
      </PageContainer>
    );
  }

  const person = directory.personById.get(contactId);
  if (!person) {
    return (
      <PageContainer>
        <div className="mb-6">{backLink}</div>
        <EmptyState
          icon={Users}
          title="Contact not found"
          description="It may have been deleted, or the link is out of date."
        />
      </PageContainer>
    );
  }

  const name = fullPersonName(person);
  const memberships = (membersData?.companyMembers?.nodes ?? [])
    .flatMap((node) => (node ? [node] : []))
    .sort((a, b) => Number(b.isPrimary) - Number(a.isPrimary));
  const primary = memberships[0];
  const referrer = person.referredById
    ? directory.personById.get(person.referredById)
    : undefined;
  const referred = [...(directory.referredBy.get(person.id) ?? [])].sort(
    (a, b) => personName(a).localeCompare(personName(b)),
  );

  const { byPerson, currency } = directory.revenue;
  const ownRevenue = byPerson.get(person.id) ?? 0;
  const referredRevenue = referred.reduce(
    (sum, p) => sum + (byPerson.get(p.id) ?? 0),
    0,
  );
  const money = (amount: number) => formatMoney(amount, currency);

  const subtitle = primary
    ? [primary.title, primary.company?.name].filter(Boolean).join(" at ")
    : person.emails[0];

  const [firstEmail] = person.emails;

  const handleDelete = async () => {
    try {
      await deletePerson.mutateAsync({ input: { rowId: person.id } });
      queryClient.invalidateQueries({
        queryKey: useAllPeopleQuery.getKey({
          organizationId: organizationId ?? "",
        }),
      });
      toast.success("Contact deleted");
      setDeleteOpen(false);
      navigate({
        to: "/@{$workspaceSlug}/people",
        params: { workspaceSlug },
        search: { tab: "contacts" },
      });
    } catch (err) {
      toast.error(await contactDeleteFailure(err, person.id));
    }
  };

  const details: Property[] = [
    {
      label: person.emails.length > 1 ? "Emails" : "Email",
      icon: Mail,
      value: person.emails.length ? (
        <ul className="space-y-0.5">
          {person.emails.map((email) => (
            <li key={email} className="truncate">
              <a
                href={`mailto:${email}`}
                className="text-primary-600 hover:underline dark:text-primary-300"
              >
                {email}
              </a>
            </li>
          ))}
        </ul>
      ) : null,
    },
    ...(hidden.person.has("phone")
      ? []
      : [
          {
            label: "Phone",
            icon: Phone,
            value: person.phone ? <PhoneDisplay value={person.phone} /> : null,
          },
        ]),
    ...(hidden.person.has("referredBy")
      ? []
      : [
          {
            label: "Referred by",
            icon: HandHeart,
            value: referrer ? (
              <Link
                to="/@{$workspaceSlug}/people/contacts/$contactId"
                params={{ workspaceSlug, contactId: referrer.id }}
                className="inline-flex items-center gap-2 hover:underline"
              >
                <Avatar
                  name={personName(referrer)}
                  src={referrer.avatarUrl}
                  size="xs"
                />
                {personName(referrer)}
              </Link>
            ) : null,
          },
        ]),
    {
      label: "Email consent",
      icon: MailCheck,
      value: person.emailConsent ? (
        <span className="text-success">Consented</span>
      ) : (
        <span className="text-muted-foreground">No consent</span>
      ),
    },
    {
      label: "Type",
      icon: UserRound,
      value: person.internal ? "Internal team member" : "External contact",
    },
    ...fieldProperties(fields, person.customFields).filter(
      (property) => property.value !== null,
    ),
    ...(person.createdAt
      ? [
          {
            label: "Added",
            icon: CalendarPlus,
            value: formatShortDate(person.createdAt.slice(0, 10)),
          },
        ]
      : []),
  ];

  const editLink = (
    <Link
      to="/@{$workspaceSlug}/people/contacts/$contactId/edit"
      params={{ workspaceSlug, contactId: person.id }}
      className={buttonVariants({ variant: "solid" })}
    >
      <Pencil />
      Edit
    </Link>
  );

  const emailLink = firstEmail ? (
    <a
      href={`mailto:${firstEmail}`}
      className={buttonVariants({ variant: "outline" })}
    >
      <Mail />
      Email
    </a>
  ) : null;

  // Only the numbers this contact has: what they paid, and who they sent your way
  const stats = [
    ownRevenue > 0 && (
      <StatCard
        key="paid"
        icon={ReceiptText}
        label="Paid"
        value={money(ownRevenue)}
      />
    ),
    referred.length > 0 && (
      <StatCard
        key="referred"
        icon={HandHeart}
        label="People referred"
        value={referred.length}
      />
    ),
    referredRevenue > 0 && (
      <StatCard
        key="referral-revenue"
        icon={Users}
        label="Referral revenue"
        value={money(referredRevenue)}
      />
    ),
  ].filter(Boolean);

  return (
    <PageContainer>
      <RecordHeader
        back={backLink}
        name={name}
        avatarUrl={person.avatarUrl}
        shape="person"
        subtitle={subtitle}
        chips={
          person.internal ||
          (person.tags?.length && !hidden.person.has("tags")) ? (
            <>
              {person.internal && (
                <StatusBadge status="internal" label="Internal" tone="brand" />
              )}
              {!hidden.person.has("tags") &&
                person.tags?.map((tag) => <TagChip key={tag} tag={tag} />)}
            </>
          ) : undefined
        }
        actions={
          <div className="hidden items-center gap-2 md:flex">
            {emailLink}
            {editLink}
            <MenuRoot
              positioning={{ placement: "bottom-end" }}
              onSelect={({ value }) => {
                if (value === "delete") setDeleteOpen(true);
              }}
            >
              <MenuTrigger
                aria-label="More actions"
                className={buttonVariants({ variant: "outline", size: "icon" })}
              >
                <MoreHorizontal />
              </MenuTrigger>
              <Portal>
                <MenuPositioner>
                  <MenuContent className="min-w-44">
                    <MenuItem
                      value="delete"
                      className="text-destructive data-highlighted:text-destructive"
                    >
                      <Trash2 />
                      Delete contact
                    </MenuItem>
                  </MenuContent>
                </MenuPositioner>
              </Portal>
            </MenuRoot>
          </div>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <aside className="space-y-5 lg:order-2">
          <SectionCard title="Details">
            <PropertyList properties={details} />
          </SectionCard>

          {!hidden.person.has("notes") && person.notes && (
            <SectionCard title="Notes">
              <p className="text-sm whitespace-pre-wrap">{person.notes}</p>
            </SectionCard>
          )}
        </aside>

        <div className="min-w-0 space-y-5 lg:order-1">
          {stats.length > 0 && (
            <div
              className={
                stats.length === 1
                  ? "grid grid-cols-1 gap-3 sm:grid-cols-3"
                  : "grid grid-cols-2 gap-3 sm:grid-cols-3"
              }
            >
              {stats}
            </div>
          )}

          <SectionCard title="Companies" flush>
            {memberships.length === 0 ? (
              <p className="px-4 py-6 text-sm text-muted-foreground sm:px-5">
                Not linked to a company yet. Add one from Edit.
              </p>
            ) : (
              <ul className="divide-y divide-border">
                {memberships.map((member) => {
                  const companyName = member.company?.name ?? "Company";
                  return (
                    <li key={member.rowId}>
                      <Link
                        to="/@{$workspaceSlug}/people/companies/$companyId"
                        params={{ workspaceSlug, companyId: member.companyId }}
                        className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-muted/50 sm:px-5"
                      >
                        <Avatar name={companyName} shape="company" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">
                            {companyName}
                          </p>
                          {member.title && (
                            <p className="truncate text-xs text-muted-foreground">
                              {member.title}
                            </p>
                          )}
                        </div>
                        {member.isPrimary && memberships.length > 1 && (
                          <StatusBadge
                            status="primary"
                            label="Primary"
                            tone="brand"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </SectionCard>

          <ContactSources
            personId={person.id}
            organizationId={organizationId ?? ""}
          />

          {referred.length > 0 && (
            <SectionCard
              title={`Referred ${referred.length} ${referred.length === 1 ? "person" : "people"}`}
              flush
            >
              <PersonList
                workspaceSlug={workspaceSlug}
                items={referred.map((p) => {
                  const paid = byPerson.get(p.id) ?? 0;
                  return {
                    person: p,
                    detail: directory.companyOf(p.id)?.name ?? p.emails[0],
                    trailing:
                      paid > 0 ? (
                        <span className="tabular text-sm font-medium">
                          {money(paid)}
                        </span>
                      ) : undefined,
                  };
                })}
              />
            </SectionCard>
          )}

          {app.modules.invoices.enabled && (
            <RecordInvoices
              invoices={(invoicesData?.invoices?.nodes ?? []).flatMap((n) =>
                n ? [n] : [],
              )}
              loading={invoicesLoading}
              workspaceSlug={workspaceSlug}
              emptyLabel="No invoices billed to this contact yet."
            />
          )}

          {app.modules.campaigns.enabled && (
            <ContactEmailActivity
              personId={person.id}
              organizationId={organizationId ?? ""}
              workspaceSlug={workspaceSlug}
            />
          )}
        </div>
      </div>

      <MobileActionBar>
        <Button
          variant="outline"
          size="icon"
          aria-label="Delete contact"
          onClick={() => setDeleteOpen(true)}
        >
          <Trash2 />
        </Button>
        {emailLink}
        <Link
          to="/@{$workspaceSlug}/people/contacts/$contactId/edit"
          params={{ workspaceSlug, contactId: person.id }}
          className={buttonVariants({ variant: "solid", className: "flex-1" })}
        >
          <Pencil />
          Edit
        </Link>
      </MobileActionBar>

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title={`Delete contact "${name}"?`}
        description="This permanently deletes the contact. This action cannot be undone."
        confirmLabel="Delete contact"
        closeOnConfirm={false}
        loading={deletePerson.isPending}
        loadingLabel="Deleting..."
        onConfirm={handleDelete}
      />
    </PageContainer>
  );
};

export const Route = createFileRoute(
  "/_app/@{$workspaceSlug}/people/contacts/$contactId/",
)({
  staticData: { title: "Contact" },
  component: ContactPage,
});
