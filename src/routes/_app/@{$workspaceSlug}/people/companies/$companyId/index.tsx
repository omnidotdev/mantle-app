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
  Building2,
  CalendarPlus,
  ExternalLink,
  Factory,
  Globe,
  HandHeart,
  Mail,
  MapPin,
  MoreHorizontal,
  Pencil,
  Phone,
  ReceiptText,
  Trash2,
  Users,
  WalletCards,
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
import useCustomFields from "@/features/customFields/useCustomFields";
import { formatShortDate } from "@/features/invoices/types/invoice";
import Avatar from "@/features/people/components/Avatar";
import fieldProperties from "@/features/people/components/fieldProperties";
import PersonList from "@/features/people/components/PersonList";
import PropertyList from "@/features/people/components/PropertyList";
import RecordHeader from "@/features/people/components/RecordHeader";
import RecordInvoices from "@/features/people/components/RecordInvoices";
import {
  companyLocation,
  websiteHost,
  websiteUrl,
} from "@/features/people/records";
import { personName } from "@/features/people/types";
import useHiddenFields from "@/features/people/useHiddenFields";
import usePeopleDirectory, {
  formatMoney,
} from "@/features/people/usePeopleDirectory";
import {
  useAllCompaniesQuery,
  useCompanyInvoicesQuery,
  useDeleteCompanyMutation,
} from "@/generated/graphql";
import app from "@/lib/config/app.config";
import { useCompanyMembersByCompany } from "@/lib/graphql/listQueries";

import type { Property } from "@/features/people/components/PropertyList";
import type { Person } from "@/features/people/types";

/** Invoices still waiting on payment */
const OPEN_STATUSES = new Set(["sent", "viewed", "overdue", "partially_paid"]);

const CompanyPage = () => {
  const { organizationId } = Route.useRouteContext();
  const { workspaceSlug, companyId } = Route.useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [deleteOpen, setDeleteOpen] = useState(false);

  const directory = usePeopleDirectory(organizationId);
  const { fields } = useCustomFields(organizationId, "company");
  const { hidden } = useHiddenFields(organizationId);
  const { data: membersData } = useCompanyMembersByCompany(
    { companyId },
    { enabled: !!companyId },
  );
  const { data: invoicesData, isLoading: invoicesLoading } =
    useCompanyInvoicesQuery(
      { companyId },
      { enabled: !!companyId && app.modules.invoices.enabled },
    );
  const deleteCompany = useDeleteCompanyMutation();

  const backLink = (
    <BackLink
      to="/@{$workspaceSlug}/people"
      params={{ workspaceSlug }}
      search={{ tab: "companies" }}
    >
      Companies
    </BackLink>
  );

  if (directory.isLoading) {
    return (
      <PageContainer>
        <LoadingState label="Loading company" />
      </PageContainer>
    );
  }

  const company = directory.companyById.get(companyId);
  if (!company) {
    return (
      <PageContainer>
        <div className="mb-6">{backLink}</div>
        <EmptyState
          icon={Building2}
          title="Company not found"
          description="It may have been deleted, or the link is out of date."
        />
      </PageContainer>
    );
  }

  const members = (membersData?.companyMembers?.nodes ?? [])
    .flatMap((node) => {
      const person = node && directory.personById.get(node.personId);
      return node && person ? [{ ...node, person }] : [];
    })
    .sort(
      (a, b) =>
        Number(b.isPrimary) - Number(a.isPrimary) ||
        personName(a.person).localeCompare(personName(b.person)),
    );

  // Who sent this company's people your way, by referrer
  const referrers = new Map<string, { referrer: Person; count: number }>();
  for (const { person } of members) {
    const referrer = person.referredById
      ? directory.personById.get(person.referredById)
      : undefined;
    if (!referrer) continue;
    const entry = referrers.get(referrer.id) ?? { referrer, count: 0 };
    entry.count++;
    referrers.set(referrer.id, entry);
  }

  const invoices = (invoicesData?.invoices?.nodes ?? []).flatMap((n) =>
    n ? [n] : [],
  );
  const { byCompany, currency } = directory.revenue;
  const paid = byCompany.get(company.id) ?? 0;
  const outstanding = invoices
    .filter(
      (i) =>
        OPEN_STATUSES.has(i.status) &&
        (i.currency ?? "USD") === (currency ?? "USD"),
    )
    .reduce((sum, i) => sum + Number(i.total ?? 0), 0);
  const money = (amount: number) => formatMoney(amount, currency);

  const site = websiteUrl(company.website);
  const location = companyLocation(company);
  const subtitle = [
    hidden.company.has("industry") ? null : company.industry,
    hidden.company.has("address") ? null : location,
  ]
    .filter(Boolean)
    .join(" · ");

  const handleDelete = async () => {
    try {
      await deleteCompany.mutateAsync({ input: { rowId: company.id } });
      queryClient.invalidateQueries({
        queryKey: useAllCompaniesQuery.getKey({
          organizationId: organizationId ?? "",
        }),
      });
      toast.success("Company deleted");
      setDeleteOpen(false);
      navigate({
        to: "/@{$workspaceSlug}/people",
        params: { workspaceSlug },
        search: { tab: "companies" },
      });
    } catch {
      toast.error("Failed to delete company");
    }
  };

  const address = [
    company.addressLine1,
    company.addressLine2,
    [company.city, company.state, company.postalCode]
      .filter(Boolean)
      .join(", "),
    company.country,
  ].filter(Boolean);

  const details: Property[] = [
    ...(hidden.company.has("website")
      ? []
      : [
          {
            label: "Website",
            icon: Globe,
            value: site ? (
              <a
                href={site}
                target="_blank"
                rel="noreferrer noopener"
                className="text-primary-600 hover:underline dark:text-primary-300"
              >
                {websiteHost(company.website)}
              </a>
            ) : null,
          },
        ]),
    ...(hidden.company.has("industry")
      ? []
      : [{ label: "Industry", icon: Factory, value: company.industry }]),
    ...(hidden.company.has("email")
      ? []
      : [
          {
            label: "Email",
            icon: Mail,
            value: company.email ? (
              <a
                href={`mailto:${company.email}`}
                className="text-primary-600 hover:underline dark:text-primary-300"
              >
                {company.email}
              </a>
            ) : null,
          },
        ]),
    ...(hidden.company.has("phone")
      ? []
      : [
          {
            label: "Phone",
            icon: Phone,
            value: company.phone ? (
              <PhoneDisplay value={company.phone} />
            ) : null,
          },
        ]),
    ...(hidden.company.has("address")
      ? []
      : [
          {
            label: "Address",
            icon: MapPin,
            value: address.length ? (
              <span className="whitespace-pre-line">{address.join("\n")}</span>
            ) : null,
          },
        ]),
    ...fieldProperties(fields, company.customFields).filter(
      (property) => property.value !== null,
    ),
    ...(company.createdAt
      ? [
          {
            label: "Added",
            icon: CalendarPlus,
            value: formatShortDate(company.createdAt.slice(0, 10)),
          },
        ]
      : []),
  ];

  const editLink = (
    <Link
      to="/@{$workspaceSlug}/people/companies/$companyId/edit"
      params={{ workspaceSlug, companyId: company.id }}
      className={buttonVariants({ variant: "solid" })}
    >
      <Pencil />
      Edit
    </Link>
  );

  const siteLink =
    site && !hidden.company.has("website") ? (
      <a
        href={site}
        target="_blank"
        rel="noreferrer noopener"
        className={buttonVariants({ variant: "outline" })}
      >
        <ExternalLink />
        Website
      </a>
    ) : null;

  return (
    <PageContainer>
      <RecordHeader
        back={backLink}
        name={company.name}
        shape="company"
        subtitle={subtitle || undefined}
        actions={
          <div className="hidden items-center gap-2 md:flex">
            {siteLink}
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
                      Delete company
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

          {!hidden.company.has("notes") && company.notes && (
            <SectionCard title="Notes">
              <p className="text-sm whitespace-pre-wrap">{company.notes}</p>
            </SectionCard>
          )}
        </aside>

        <div className="min-w-0 space-y-5 lg:order-1">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <StatCard icon={Users} label="People" value={members.length} />
            {app.modules.invoices.enabled && (
              <>
                <StatCard icon={ReceiptText} label="Paid" value={money(paid)} />
                <StatCard
                  icon={WalletCards}
                  label="Outstanding"
                  value={money(outstanding)}
                  className="max-sm:col-span-2"
                />
              </>
            )}
          </div>

          <SectionCard
            title="People"
            flush
            action={
              <Link
                to="/@{$workspaceSlug}/people"
                params={{ workspaceSlug }}
                search={{ tab: "contacts", company: company.id }}
                className="text-xs font-medium text-primary-600 hover:underline dark:text-primary-300"
              >
                View in list
              </Link>
            }
          >
            {members.length === 0 ? (
              <p className="px-4 py-6 text-sm text-muted-foreground sm:px-5">
                No one linked to this company yet. Add people from Edit.
              </p>
            ) : (
              <PersonList
                workspaceSlug={workspaceSlug}
                items={members.map((member) => ({
                  person: member.person,
                  detail: member.title || member.person.emails[0],
                  trailing:
                    member.isPrimary && members.length > 1 ? (
                      <StatusBadge
                        status="primary"
                        label="Main contact"
                        tone="brand"
                      />
                    ) : undefined,
                }))}
              />
            )}
          </SectionCard>

          {referrers.size > 0 && (
            <SectionCard title="How they found you">
              <ul className="space-y-2">
                {[...referrers.values()].map(({ referrer, count }) => (
                  <li
                    key={referrer.id}
                    className="flex items-center gap-2 text-sm"
                  >
                    <HandHeart
                      className="size-4 text-muted-foreground"
                      aria-hidden
                    />
                    <span>
                      Referred by{" "}
                      <Link
                        to="/@{$workspaceSlug}/people/contacts/$contactId"
                        params={{ workspaceSlug, contactId: referrer.id }}
                        className="inline-flex items-center gap-1.5 font-medium hover:underline"
                      >
                        <Avatar
                          name={personName(referrer)}
                          src={referrer.avatarUrl}
                          size="xs"
                        />
                        {personName(referrer)}
                      </Link>
                      {count > 1 && (
                        <span className="text-muted-foreground">
                          {" "}
                          ({count} people)
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </SectionCard>
          )}

          {app.modules.invoices.enabled && (
            <RecordInvoices
              invoices={invoices}
              loading={invoicesLoading}
              workspaceSlug={workspaceSlug}
              emptyLabel="No invoices for this company yet."
            />
          )}
        </div>
      </div>

      <MobileActionBar>
        <Button
          variant="outline"
          size="icon"
          aria-label="Delete company"
          onClick={() => setDeleteOpen(true)}
        >
          <Trash2 />
        </Button>
        {siteLink}
        <Link
          to="/@{$workspaceSlug}/people/companies/$companyId/edit"
          params={{ workspaceSlug, companyId: company.id }}
          className={buttonVariants({ variant: "solid", className: "flex-1" })}
        >
          <Pencil />
          Edit
        </Link>
      </MobileActionBar>

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title={`Delete company "${company.name}"?`}
        description="This permanently deletes the company. Its people stay in your contacts. This action cannot be undone."
        confirmLabel="Delete company"
        closeOnConfirm={false}
        loading={deleteCompany.isPending}
        loadingLabel="Deleting..."
        onConfirm={handleDelete}
      />
    </PageContainer>
  );
};

export const Route = createFileRoute(
  "/_app/@{$workspaceSlug}/people/companies/$companyId/",
)({
  staticData: { title: "Company" },
  component: CompanyPage,
});
