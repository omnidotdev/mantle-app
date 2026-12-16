import { useQueryClient } from "@tanstack/react-query";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { zodValidator } from "@tanstack/zod-adapter";
import { Building2, MailCheck, Plus, Share2, Users } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";

import EmptyState from "@/components/core/EmptyState";
import ListToolbar from "@/components/core/ListToolbar";
import LoadingState from "@/components/core/LoadingState";
import PageContainer from "@/components/core/PageContainer";
import PageHeader from "@/components/core/PageHeader";
import SectionCard from "@/components/core/SectionCard";
import StatusBadge from "@/components/core/StatusBadge";
import { Button, buttonVariants } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import { DataTable } from "@/components/ui/data-table";
import { PhoneDisplay } from "@/components/ui/phone-display";
import { DebouncedSearchInput } from "@/components/ui/search-input";
import { SegmentedControl } from "@/components/ui/segmented-control";
import {
  CustomFieldFilters,
  customFieldColumns,
  filterFields,
} from "@/features/customFields/components/CustomFieldTable";
import useCustomFields from "@/features/customFields/useCustomFields";
import {
  parseFieldFilters,
  serializeFieldFilters,
} from "@/features/customFields/values";
import EmailInHeraldButton from "@/features/herald/components/EmailInHeraldButton";
import {
  parseColumnMatch,
  serializeColumnMatch,
} from "@/features/people/columnMatch";
import Avatar from "@/features/people/components/Avatar";
import ImportExportDialog from "@/features/people/components/ImportExportDialog";
import NetworkSection from "@/features/people/components/NetworkSection";
import {
  EmailAction,
  RowMenu,
  StopRowClick,
} from "@/features/people/components/RowActions";
import TagChip from "@/features/people/components/TagChip";
import { contactDeleteFailure } from "@/features/people/contactDeleteError";
import { filterCompanies } from "@/features/people/filterCompanies";
import {
  companiesByPersonFrom,
  filterContacts,
} from "@/features/people/filterContacts";
import {
  companiesFrom,
  companyLocation,
  peopleFrom,
  websiteHost,
} from "@/features/people/records";
import { peopleListSearchSchema } from "@/features/people/searchParams";
import { personName } from "@/features/people/types";
import useHiddenFields from "@/features/people/useHiddenFields";
import SavedViewBar from "@/features/savedViews/components/SavedViewBar";
import { pickFilters, viewSearch } from "@/features/savedViews/filters";
import {
  useAllCompaniesQuery,
  useAllPeopleQuery,
  useDeleteCompanyMutation,
  useDeletePersonMutation,
} from "@/generated/graphql";
import {
  useAllCompanies,
  useAllPeople,
  useWorkspaceCompanyMembers,
} from "@/lib/graphql/listQueries";
import { useUrlSort } from "@/lib/hooks/util/useUrlSort";
import { useWorkspaceSlug } from "@/lib/hooks/util/useWorkspaceSlug";

import type { RowData, SortingState } from "@tanstack/react-table";
import type { DataTableColumnDef } from "@/components/ui/data-table";
import type { CustomField } from "@/features/customFields/types";
import type { ColumnMatch } from "@/features/people/columnMatch";
import type { ContactTypeFilter } from "@/features/people/filterContacts";
import type { ActiveTab } from "@/features/people/store/peopleStore";
import type { Company, Person } from "@/features/people/types";

const COMPANIES_DEFAULT_SORTING: SortingState = [{ id: "name", desc: false }];
const CONTACTS_DEFAULT_SORTING: SortingState = [
  { id: "lastName", desc: false },
];

/**
 * Column widths (rem) for the companies and contacts lists. Fixed widths keep
 * the columns still while filters, sorting, and paging change the rows; any
 * column not listed (custom fields) gets the default
 */
const COLUMN_WIDTHS_REM: Record<string, number> = {
  name: 17,
  people: 6,
  lastName: 15,
  company: 14,
  industry: 11,
  address: 10,
  email: 16,
  phone: 10,
  emailConsent: 9,
  tags: 14,
  actions: 6,
};
const DEFAULT_COLUMN_WIDTH_REM = 10;

/** Columns with their fixed widths, and the table's total minimum width */
const withWidths = <T extends RowData>(columns: DataTableColumnDef<T>[]) => {
  let total = 0;
  const sized = columns.map((column) => {
    const rem = COLUMN_WIDTHS_REM[column.id ?? ""] ?? DEFAULT_COLUMN_WIDTH_REM;
    total += rem;
    return { ...column, meta: { ...column.meta, width: `${rem}rem` } };
  });
  return { columns: sized, minWidth: `${total}rem` };
};

/** Tag chips shown in a contact row before the rest collapse into "+N" */
const MAX_ROW_TAGS = 3;

/** Rows per page in the companies and contacts lists */
const PAGE_SIZE = 50;

const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`;

const fullName = (person: Person) => personName(person);

const PeoplePage = () => {
  const { organizationId } = Route.useRouteContext();
  const { workspaceSlug } = Route.useParams();
  const search = Route.useSearch();
  const { tab: activeTab, search: searchTerm, type: typeFilter } = search;
  const navigate = Route.useNavigate();
  const queryClient = useQueryClient();

  const [importExportOpen, setImportExportOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<{
    open: boolean;
    id: string;
    name: string;
    type: "company" | "contact";
  }>({ open: false, id: "", name: "", type: "company" });

  const { data: companiesData, isLoading: companiesLoading } = useAllCompanies(
    { organizationId: organizationId ?? "" },
    { enabled: !!organizationId },
  );

  const { fields: personFields } = useCustomFields(organizationId, "person");
  const { fields: companyFields } = useCustomFields(organizationId, "company");
  const { hidden } = useHiddenFields(organizationId);
  const fieldFilters = useMemo(
    () => parseFieldFilters(search.fields),
    [search.fields],
  );
  const setFieldFilters = (filters: Record<string, string>) =>
    navigate({
      search: (prev) => ({ ...prev, fields: serializeFieldFilters(filters) }),
      replace: true,
    });
  const columnMatch = useMemo(
    () => parseColumnMatch(search.match),
    [search.match],
  );
  const setColumnMatch = (match: ColumnMatch) =>
    navigate({
      search: (prev) => ({ ...prev, match: serializeColumnMatch(match) }),
      replace: true,
    });

  const { data: peopleData, isLoading: peopleLoading } = useAllPeople(
    { organizationId: organizationId ?? "" },
    { enabled: !!organizationId },
  );

  const companies = useMemo(
    () => companiesFrom(companiesData),
    [companiesData],
  );

  // Which companies each contact belongs to, for the contacts list's company column
  const { data: membersData } = useWorkspaceCompanyMembers(
    { organizationId: organizationId ?? "" },
    { enabled: !!organizationId && activeTab !== "network" },
  );
  const companiesByPerson = useMemo(
    () => companiesByPersonFrom(membersData?.companyMembers?.nodes ?? []),
    [membersData],
  );
  const memberCount = useMemo(() => {
    const counts = new Map<string, number>();
    for (const ids of companiesByPerson.values()) {
      for (const id of ids) counts.set(id, (counts.get(id) ?? 0) + 1);
    }
    return counts;
  }, [companiesByPerson]);

  const people = useMemo(() => peopleFrom(peopleData), [peopleData]);

  // Export takes exactly what the open list shows, filters included
  const exportPeople = useMemo(
    () =>
      filterContacts(
        people,
        {
          search: searchTerm,
          type: typeFilter,
          fields: fieldFilters,
          company: search.company,
          tag: search.tag,
          consent: search.consent,
          match: columnMatch,
        },
        companiesByPerson,
      ),
    [
      people,
      searchTerm,
      typeFilter,
      fieldFilters,
      search.company,
      search.tag,
      search.consent,
      columnMatch,
      companiesByPerson,
    ],
  );
  const exportCompanies = useMemo(
    () => filterCompanies(companies, searchTerm, fieldFilters, columnMatch),
    [companies, searchTerm, fieldFilters, columnMatch],
  );

  const invalidateCompanies = () => {
    queryClient.invalidateQueries({
      queryKey: useAllCompaniesQuery.getKey({
        organizationId: organizationId ?? "",
      }),
    });
  };

  const invalidatePeople = () => {
    queryClient.invalidateQueries({
      queryKey: useAllPeopleQuery.getKey({
        organizationId: organizationId ?? "",
      }),
    });
  };

  const deleteCompanyMutation = useDeleteCompanyMutation({
    onSuccess: invalidateCompanies,
  });

  const deletePersonMutation = useDeletePersonMutation({
    onSuccess: invalidatePeople,
  });

  if (!organizationId) {
    return (
      <PageContainer>
        <EmptyState
          icon={Users}
          title="No workspace selected"
          description="Select a workspace to view people."
        />
      </PageContainer>
    );
  }

  if (companiesLoading || peopleLoading) {
    return (
      <PageContainer>
        <LoadingState label="Loading people" />
      </PageContainer>
    );
  }

  const isNetwork = activeTab === "network";

  // Filtering rewrites the URL in place, so it does not fill the history
  const setSearchTerm = (value: string) =>
    navigate({ search: (prev) => ({ ...prev, search: value }), replace: true });

  return (
    <PageContainer>
      <PageHeader
        title="People"
        description={
          <>
            <span className="tabular">
              {plural(companies.length, "company", "companies")}
            </span>
            {" · "}
            <span className="tabular">
              {plural(people.length, "contact", "contacts")}
            </span>
          </>
        }
        actions={
          isNetwork ? undefined : (
            <>
              <Button
                variant="outline"
                onClick={() => setImportExportOpen(true)}
              >
                <Share2 />
                Import or export
              </Button>
              <Link
                to={
                  activeTab === "companies"
                    ? "/@{$workspaceSlug}/people/companies/new"
                    : "/@{$workspaceSlug}/people/contacts/new"
                }
                params={{ workspaceSlug }}
                className={buttonVariants({
                  variant: "solid",
                  className: "max-md:hidden",
                })}
              >
                <Plus />
                {activeTab === "companies" ? "Add company" : "Add contact"}
              </Link>
            </>
          )
        }
      />

      <SegmentedControl<ActiveTab>
        label="People view"
        value={activeTab}
        onValueChange={(tab) =>
          navigate({
            search: (prev) => ({
              ...prev,
              tab,
              view: "",
              search: "",
              fields: "",
              sortBy: undefined,
              sortDir: undefined,
            }),
          })
        }
        options={[
          { value: "companies", label: "Companies", count: companies.length },
          { value: "contacts", label: "Contacts", count: people.length },
          { value: "network", label: "Network" },
        ]}
        className="mb-4 w-full sm:w-fit [&>button]:flex-1 [&>button]:justify-center sm:[&>button]:flex-none"
      />

      {activeTab === "companies" && (
        <CompaniesTable
          organizationId={organizationId}
          columnMatch={columnMatch}
          onColumnMatchChange={setColumnMatch}
          hidden={hidden.company}
          companies={companies}
          memberCount={memberCount}
          fields={companyFields}
          fieldFilters={fieldFilters}
          onFieldFiltersChange={setFieldFilters}
          search={search}
          navigate={navigate}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onDelete={(company) =>
            setDeleteConfirm({
              open: true,
              id: company.id,
              name: company.name,
              type: "company",
            })
          }
        />
      )}

      {activeTab === "contacts" && (
        <ContactsTable
          organizationId={organizationId}
          columnMatch={columnMatch}
          onColumnMatchChange={setColumnMatch}
          hidden={hidden.person}
          people={people}
          companies={companies}
          companiesByPerson={companiesByPerson}
          onColumnFilterChange={(key, value) =>
            navigate({
              search: (prev) => ({ ...prev, [key]: value }),
              replace: true,
            })
          }
          fields={personFields}
          fieldFilters={fieldFilters}
          onFieldFiltersChange={setFieldFilters}
          search={search}
          navigate={navigate}
          searchTerm={searchTerm}
          typeFilter={typeFilter}
          onSearchChange={setSearchTerm}
          onTypeFilterChange={(value) =>
            navigate({
              search: (prev) => ({ ...prev, type: value }),
              replace: true,
            })
          }
          onDelete={(person) =>
            setDeleteConfirm({
              open: true,
              id: person.id,
              name: fullName(person),
              type: "contact",
            })
          }
        />
      )}

      {isNetwork && (
        <NetworkSection
          organizationId={organizationId}
          people={people}
          companies={companies}
          fields={personFields}
          groupBy={search.group}
          onGroupByChange={(group) =>
            navigate({ search: (prev) => ({ ...prev, group }), replace: true })
          }
          colorBy={search.color}
          onColorByChange={(color) =>
            navigate({ search: (prev) => ({ ...prev, color }), replace: true })
          }
          sizeBy={search.size}
          onSizeByChange={(size) =>
            navigate({ search: (prev) => ({ ...prev, size }), replace: true })
          }
          showReferrals={search.referrals === "on"}
          onShowReferralsChange={(on) =>
            navigate({
              search: (prev) => ({ ...prev, referrals: on ? "on" : "off" }),
              replace: true,
            })
          }
        />
      )}

      <ImportExportDialog
        open={importExportOpen}
        onOpenChange={setImportExportOpen}
        context={activeTab === "companies" ? "companies" : "contacts"}
        organizationId={organizationId}
        companies={exportCompanies}
        people={exportPeople}
        filtered={
          activeTab === "companies"
            ? exportCompanies.length < companies.length
            : exportPeople.length < people.length
        }
        fields={activeTab === "companies" ? companyFields : personFields}
      />

      <ConfirmDialog
        open={deleteConfirm.open}
        onOpenChange={(open) => setDeleteConfirm((prev) => ({ ...prev, open }))}
        title={`Delete ${deleteConfirm.type} "${deleteConfirm.name}"?`}
        description="This permanently deletes the record. This action cannot be undone."
        onConfirm={() => {
          if (deleteConfirm.type === "company") {
            deleteCompanyMutation.mutate(
              { input: { rowId: deleteConfirm.id } },
              { onError: () => toast.error("Failed to delete company") },
            );
          } else {
            const personId = deleteConfirm.id;
            deletePersonMutation.mutate(
              { input: { rowId: personId } },
              {
                onError: async (err) =>
                  toast.error(await contactDeleteFailure(err, personId)),
              },
            );
          }
        }}
      />
    </PageContainer>
  );
};

type PeopleSearch = ReturnType<typeof Route.useSearch>;
type PeopleNavigate = ReturnType<typeof Route.useNavigate>;

const CompaniesTable = ({
  organizationId,
  columnMatch,
  onColumnMatchChange,
  hidden,
  companies,
  memberCount,
  fields,
  fieldFilters,
  onFieldFiltersChange,
  search,
  navigate: routeNavigate,
  searchTerm,
  onSearchChange,
  onDelete,
}: {
  organizationId: string;
  columnMatch: ColumnMatch;
  onColumnMatchChange: (match: ColumnMatch) => void;
  hidden: ReadonlySet<string>;
  companies: Company[];
  memberCount: ReadonlyMap<string, number>;
  fields: CustomField[];
  fieldFilters: Record<string, string>;
  onFieldFiltersChange: (filters: Record<string, string>) => void;
  search: PeopleSearch;
  navigate: PeopleNavigate;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onDelete: (company: Company) => void;
}) => {
  const navigate = useNavigate();
  const workspaceSlug = useWorkspaceSlug();

  const [sorting, setSorting] = useUrlSort({
    search,
    defaultSorting: COMPANIES_DEFAULT_SORTING,
    navigate: routeNavigate,
  });

  const filteredCompanies = useMemo(
    () => filterCompanies(companies, searchTerm, fieldFilters, columnMatch),
    [companies, searchTerm, fieldFilters, columnMatch],
  );

  /** A header "contains" filter on one column */
  const textFilter = useCallback(
    (column: string, label: string) => ({
      kind: "text" as const,
      label,
      value: columnMatch[column] ?? "",
      onChange: (text: string) =>
        onColumnMatchChange({ ...columnMatch, [column]: text }),
    }),
    [columnMatch, onColumnMatchChange],
  );

  const openCompany = useCallback(
    (company: Company) =>
      navigate({
        to: "/@{$workspaceSlug}/people/companies/$companyId",
        params: { workspaceSlug, companyId: company.id },
      }),
    [navigate, workspaceSlug],
  );
  const editCompany = useCallback(
    (company: Company) =>
      navigate({
        to: "/@{$workspaceSlug}/people/companies/$companyId/edit",
        params: { workspaceSlug, companyId: company.id },
      }),
    [navigate, workspaceSlug],
  );

  const columns = useMemo<DataTableColumnDef<Company>[]>(
    () => [
      {
        id: "name",
        accessorKey: "name",
        header: "Name",
        meta: { filter: textFilter("name", "Name") },
        cell: ({ row }) => {
          const host = hidden.has("website")
            ? ""
            : websiteHost(row.original.website);
          return (
            <div className="flex min-w-0 items-center gap-3">
              <Avatar name={row.original.name} shape="company" />
              <div className="min-w-0">
                <p className="truncate font-medium">{row.original.name}</p>
                {host && (
                  <p className="truncate text-xs text-muted-foreground">
                    {host}
                  </p>
                )}
              </div>
            </div>
          );
        },
      },
      {
        id: "people",
        accessorFn: (row) => memberCount.get(row.id) ?? 0,
        header: "People",
        cell: ({ getValue }) => {
          const count = getValue<number>();
          return count > 0 ? (
            <span className="tabular">{count}</span>
          ) : (
            <span className="text-muted-foreground">None</span>
          );
        },
      },
      {
        id: "industry",
        accessorKey: "industry",
        header: "Industry",
        meta: { filter: textFilter("industry", "Industry") },
        cell: ({ getValue }) => (
          <span className="text-muted-foreground">
            {getValue<string | null>()}
          </span>
        ),
      },
      {
        id: "address",
        accessorFn: (row) => companyLocation(row),
        header: "Location",
        meta: { filter: textFilter("location", "Location") },
        cell: ({ getValue }) => (
          <span className="text-muted-foreground">{getValue<string>()}</span>
        ),
      },
      {
        id: "email",
        accessorKey: "email",
        header: "Email",
        meta: { filter: textFilter("email", "Email") },
        cell: ({ getValue }) => getValue<string | null>(),
      },
      {
        id: "phone",
        accessorKey: "phone",
        header: "Phone",
        meta: { filter: textFilter("phone", "Phone") },
        cell: ({ getValue }) => {
          const phone = getValue<string | null>();
          return phone ? <PhoneDisplay value={phone} /> : null;
        },
      },
      ...customFieldColumns<Company>(fields, (row) => row.customFields, {
        value: fieldFilters,
        onChange: onFieldFiltersChange,
      }),
      {
        id: "actions",
        header: () => <span className="sr-only">Actions</span>,
        enableSorting: false,
        meta: { align: "right" },
        cell: ({ row }) => (
          <StopRowClick>
            <RowMenu
              label={`Actions for ${row.original.name}`}
              onEdit={() => editCompany(row.original)}
              onDelete={() => onDelete(row.original)}
            />
          </StopRowClick>
        ),
      },
    ],
    [
      onDelete,
      editCompany,
      fields,
      fieldFilters,
      onFieldFiltersChange,
      textFilter,
      hidden,
      memberCount,
    ],
  );

  // Columns for built-in fields the workspace turned off are left out
  const { columns: visibleColumns, minWidth: tableMinWidth } = useMemo(
    () => withWidths(columns.filter((column) => !hidden.has(column.id ?? ""))),
    [columns, hidden],
  );

  if (companies.length === 0) {
    return (
      <SectionCard>
        <EmptyState
          icon={Building2}
          title="No companies yet"
          description="Add the businesses you work with to link contacts, quotes, and invoices to them."
          action={
            <Link
              to="/@{$workspaceSlug}/people/companies/new"
              params={{ workspaceSlug }}
              className={buttonVariants({ variant: "solid" })}
            >
              <Plus />
              Add company
            </Link>
          }
        />
      </SectionCard>
    );
  }

  return (
    <SectionCard flush>
      <SavedViewBar
        organizationId={organizationId}
        entity="company"
        noun="companies"
        count={filteredCompanies.length}
        total={companies.length}
        filters={pickFilters(search)}
        activeViewId={search.view}
        onOpen={(view) =>
          routeNavigate({
            search: (prev) => ({
              ...prev,
              ...viewSearch(view?.filters ?? {}),
              view: view?.id ?? "",
            }),
          })
        }
      />
      <ListToolbar>
        {filterFields(fields).length > 0 && (
          <div className="flex flex-col gap-2 sm:flex-row">
            <CustomFieldFilters
              fields={fields}
              filters={fieldFilters}
              onChange={onFieldFiltersChange}
            />
          </div>
        )}
        <DebouncedSearchInput
          label="Search companies"
          value={searchTerm}
          onValueChange={onSearchChange}
        />
      </ListToolbar>

      <DataTable
        data={filteredCompanies}
        columns={visibleColumns}
        sorting={sorting}
        onSortingChange={setSorting}
        minWidth={tableMinWidth}
        fixedLayout
        pageSize={PAGE_SIZE}
        onRowClick={openCompany}
        rowLabel={(company) => `Open company ${company.name}`}
        renderMobileRow={(company) => {
          const count = memberCount.get(company.id) ?? 0;
          return (
            <div className="flex min-w-0 items-center gap-3">
              <Avatar name={company.name} shape="company" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{company.name}</p>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                  {[
                    company.industry,
                    count > 0 &&
                      `${count} ${count === 1 ? "person" : "people"}`,
                  ]
                    .filter(Boolean)
                    .join(" · ") || "No details yet"}
                </p>
              </div>
            </div>
          );
        }}
        emptyState={
          <EmptyState
            title="No companies match your filters"
            action={
              <Button
                variant="outline"
                onClick={() => {
                  onSearchChange("");
                  onFieldFiltersChange({});
                  onColumnMatchChange({});
                }}
              >
                Clear filters
              </Button>
            }
          />
        }
      />
    </SectionCard>
  );
};

const ContactsTable = ({
  organizationId,
  columnMatch,
  onColumnMatchChange,
  hidden,
  people,
  companies,
  companiesByPerson,
  onColumnFilterChange,
  fields,
  fieldFilters,
  onFieldFiltersChange,
  search,
  navigate: routeNavigate,
  searchTerm,
  typeFilter,
  onSearchChange,
  onTypeFilterChange,
  onDelete,
}: {
  organizationId: string;
  columnMatch: ColumnMatch;
  onColumnMatchChange: (match: ColumnMatch) => void;
  hidden: ReadonlySet<string>;
  people: Person[];
  companies: Company[];
  companiesByPerson: Map<string, string[]>;
  onColumnFilterChange: (
    key: "company" | "tag" | "consent",
    value: string,
  ) => void;
  fields: CustomField[];
  fieldFilters: Record<string, string>;
  onFieldFiltersChange: (filters: Record<string, string>) => void;
  search: PeopleSearch;
  navigate: PeopleNavigate;
  searchTerm: string;
  typeFilter: ContactTypeFilter;
  onSearchChange: (value: string) => void;
  onTypeFilterChange: (value: ContactTypeFilter) => void;
  onDelete: (person: Person) => void;
}) => {
  const navigate = useNavigate();
  const workspaceSlug = useWorkspaceSlug();

  const [sorting, setSorting] = useUrlSort({
    search,
    defaultSorting: CONTACTS_DEFAULT_SORTING,
    navigate: routeNavigate,
  });

  const filteredPeople = useMemo(
    () =>
      filterContacts(
        people,
        {
          search: searchTerm,
          type: typeFilter,
          fields: fieldFilters,
          company: search.company,
          tag: search.tag,
          consent: search.consent,
          match: columnMatch,
        },
        companiesByPerson,
      ),
    [
      people,
      searchTerm,
      typeFilter,
      fieldFilters,
      search.company,
      search.tag,
      search.consent,
      columnMatch,
      companiesByPerson,
    ],
  );

  /** A header "contains" filter on one column */
  const textFilter = useCallback(
    (column: string, label: string) => ({
      kind: "text" as const,
      label,
      value: columnMatch[column] ?? "",
      onChange: (text: string) =>
        onColumnMatchChange({ ...columnMatch, [column]: text }),
    }),
    [columnMatch, onColumnMatchChange],
  );

  const companyName = useMemo(
    () => new Map(companies.map((c) => [c.id, c.name])),
    [companies],
  );

  /** The column filters' choices, each with how many contacts it matches */
  const companyOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const ids of companiesByPerson.values()) {
      for (const id of ids) counts.set(id, (counts.get(id) ?? 0) + 1);
    }
    return [...counts]
      .flatMap(([id, count]) => {
        const label = companyName.get(id);
        return label ? [{ value: id, label, count }] : [];
      })
      .sort((a, b) => a.label.localeCompare(b.label));
  }, [companiesByPerson, companyName]);

  const tagOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of people) {
      for (const tag of p.tags ?? [])
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
    return [...counts]
      .map(([tag, count]) => ({ value: tag, label: tag, count }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, [people]);

  const internalCount = useMemo(
    () => people.filter((p) => p.internal).length,
    [people],
  );

  const consentOptions = useMemo(() => {
    const consented = people.filter((p) => p.emailConsent).length;
    return [
      { value: "yes", label: "Consented", count: consented },
      { value: "no", label: "No consent", count: people.length - consented },
    ];
  }, [people]);

  const openContact = useCallback(
    (person: Person) =>
      navigate({
        to: "/@{$workspaceSlug}/people/contacts/$contactId",
        params: { workspaceSlug, contactId: person.id },
      }),
    [navigate, workspaceSlug],
  );
  const editContact = useCallback(
    (person: Person) =>
      navigate({
        to: "/@{$workspaceSlug}/people/contacts/$contactId/edit",
        params: { workspaceSlug, contactId: person.id },
      }),
    [navigate, workspaceSlug],
  );

  const columns = useMemo<DataTableColumnDef<Person>[]>(
    () => [
      {
        id: "lastName",
        // Sort by last name, falling back to the first name when there is none
        accessorFn: (row) =>
          `${row.lastName || row.firstName} ${row.firstName}`,
        header: "Name",
        meta: { filter: textFilter("name", "Name") },
        cell: ({ row }) => (
          <div className="flex min-w-0 items-center gap-3">
            <Avatar
              name={fullName(row.original)}
              src={row.original.avatarUrl}
            />
            <span className="truncate font-medium">
              {fullName(row.original)}
            </span>
            {row.original.internal && (
              <StatusBadge
                status="internal"
                label="Internal"
                tone="brand"
                className="shrink-0"
              />
            )}
          </div>
        ),
      },
      {
        id: "company",
        accessorFn: (row) =>
          companyName.get(companiesByPerson.get(row.id)?.[0] ?? "") ?? "",
        header: "Company",
        meta: {
          filter: {
            label: "Company",
            options: companyOptions,
            value: search.company,
            onChange: (value) => onColumnFilterChange("company", value),
          },
        },
        cell: ({ row }) => {
          const names = (companiesByPerson.get(row.original.id) ?? []).flatMap(
            (id) => {
              const name = companyName.get(id);
              return name ? [name] : [];
            },
          );
          const [first, ...rest] = names;
          if (!first) return null;
          return (
            <span
              className="flex min-w-0 items-center gap-2"
              title={names.join(", ")}
            >
              <Avatar name={first} shape="company" size="xs" />
              <span className="truncate">{first}</span>
              {rest.length > 0 && (
                <span className="tabular shrink-0 text-muted-foreground">
                  +{rest.length}
                </span>
              )}
            </span>
          );
        },
      },
      {
        id: "email",
        accessorFn: (row) => row.emails[0] ?? "",
        header: "Email",
        meta: { filter: textFilter("email", "Email") },
        cell: ({ row }) => {
          const [first, ...rest] = row.original.emails;
          if (!first) return null;
          if (rest.length === 0)
            return <span className="text-muted-foreground">{first}</span>;
          return (
            <span
              className="text-muted-foreground"
              title={row.original.emails.join(", ")}
            >
              {first}{" "}
              <span className="tabular text-muted-foreground">
                +{rest.length}
              </span>
            </span>
          );
        },
      },
      {
        id: "phone",
        accessorKey: "phone",
        header: "Phone",
        meta: { filter: textFilter("phone", "Phone") },
        cell: ({ getValue }) => {
          const phone = getValue<string | null>();
          return phone ? <PhoneDisplay value={phone} /> : null;
        },
      },
      {
        id: "emailConsent",
        accessorKey: "emailConsent",
        header: "Email consent",
        meta: {
          filter: {
            label: "Email consent",
            options: consentOptions,
            value: search.consent,
            onChange: (value) => onColumnFilterChange("consent", value),
          },
        },
        cell: ({ getValue }) =>
          getValue<boolean>() ? (
            <span className="inline-flex items-center gap-1.5 text-success">
              <MailCheck className="size-3.5" aria-hidden />
              Consented
            </span>
          ) : null,
      },
      {
        id: "tags",
        accessorFn: (row) => row.tags?.join(", ") ?? "",
        header: "Tags",
        enableSorting: false,
        meta: {
          filter: {
            label: "Tag",
            options: tagOptions,
            value: search.tag,
            onChange: (value) => onColumnFilterChange("tag", value),
          },
        },
        cell: ({ row }) => {
          const tags = row.original.tags ?? [];
          if (tags.length === 0) return null;
          // A few chips keep rows one line tall; the rest show on hover
          return (
            <div className="flex items-center gap-1" title={tags.join(", ")}>
              {tags.slice(0, MAX_ROW_TAGS).map((tag) => (
                <TagChip key={tag} tag={tag} />
              ))}
              {tags.length > MAX_ROW_TAGS && (
                <span className="tabular text-xs text-muted-foreground">
                  +{tags.length - MAX_ROW_TAGS}
                </span>
              )}
            </div>
          );
        },
      },
      ...customFieldColumns<Person>(fields, (row) => row.customFields, {
        value: fieldFilters,
        onChange: onFieldFiltersChange,
      }),
      {
        id: "actions",
        header: () => <span className="sr-only">Actions</span>,
        enableSorting: false,
        meta: { align: "right" },
        cell: ({ row }) => {
          const person = row.original;
          return (
            <StopRowClick>
              <EmailAction emails={person.emails} name={fullName(person)} />
              <RowMenu
                label={`Actions for ${fullName(person)}`}
                onEdit={() => editContact(person)}
                onDelete={() => onDelete(person)}
              />
            </StopRowClick>
          );
        },
      },
    ],
    [
      onDelete,
      editContact,
      fields,
      fieldFilters,
      onFieldFiltersChange,
      companyName,
      companiesByPerson,
      companyOptions,
      tagOptions,
      search.company,
      search.tag,
      consentOptions,
      search.consent,
      onColumnFilterChange,
      textFilter,
    ],
  );

  // Columns for built-in fields the workspace turned off are left out
  const { columns: visibleColumns, minWidth: tableMinWidth } = useMemo(
    () => withWidths(columns.filter((column) => !hidden.has(column.id ?? ""))),
    [columns, hidden],
  );

  if (people.length === 0) {
    return (
      <SectionCard>
        <EmptyState
          icon={Users}
          title="No contacts yet"
          description="Add the people you work with, then tag them and link them to companies."
          action={
            <Link
              to="/@{$workspaceSlug}/people/contacts/new"
              params={{ workspaceSlug }}
              className={buttonVariants({ variant: "solid" })}
            >
              <Plus />
              Add contact
            </Link>
          }
        />
      </SectionCard>
    );
  }

  return (
    <SectionCard flush>
      <SavedViewBar
        organizationId={organizationId}
        entity="person"
        noun="contacts"
        count={filteredPeople.length}
        total={people.length}
        filters={pickFilters(search)}
        activeViewId={search.view}
        onOpen={(view) =>
          routeNavigate({
            search: (prev) => ({
              ...prev,
              ...viewSearch(view?.filters ?? {}),
              view: view?.id ?? "",
            }),
          })
        }
        viewAction={(view, blockedReason) => (
          <EmailInHeraldButton
            organizationId={organizationId}
            workspaceSlug={workspaceSlug}
            viewId={view?.id ?? null}
            blockedReason={blockedReason}
            label={view ? "Email this view" : "Email all contacts"}
          />
        )}
      />
      <ListToolbar>
        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
          {/* Internal and external only mean something once a teammate is a contact */}
          {(internalCount > 0 || typeFilter !== "all") && (
            <SegmentedControl<ContactTypeFilter>
              label="Filter by type"
              size="sm"
              value={typeFilter}
              onValueChange={onTypeFilterChange}
              options={[
                { value: "all", label: "All", count: people.length },
                { value: "internal", label: "Internal", count: internalCount },
                {
                  value: "external",
                  label: "External",
                  count: people.length - internalCount,
                },
              ]}
            />
          )}
          <CustomFieldFilters
            fields={fields}
            filters={fieldFilters}
            onChange={onFieldFiltersChange}
          />
        </div>
        <DebouncedSearchInput
          label="Search contacts"
          value={searchTerm}
          onValueChange={onSearchChange}
        />
      </ListToolbar>

      <DataTable
        data={filteredPeople}
        columns={visibleColumns}
        sorting={sorting}
        onSortingChange={setSorting}
        minWidth={tableMinWidth}
        fixedLayout
        pageSize={PAGE_SIZE}
        onRowClick={openContact}
        rowLabel={(person) => `Open contact ${fullName(person)}`}
        renderMobileRow={(person) => (
          <div className="flex items-center justify-between gap-3">
            <Avatar name={fullName(person)} src={person.avatarUrl} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{fullName(person)}</p>
              <p className="mt-0.5 truncate text-xs text-muted-foreground">
                {person.emails[0] ?? "No email yet"}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap justify-end gap-1 max-[380px]:hidden">
              {person.tags?.length ? (
                <>
                  {person.tags.slice(0, 2).map((tag) => (
                    <TagChip key={tag} tag={tag} />
                  ))}
                  {person.tags.length > 2 && (
                    <span className="tabular self-center text-xs text-muted-foreground">
                      +{person.tags.length - 2}
                    </span>
                  )}
                </>
              ) : person.internal ? (
                <StatusBadge status="internal" label="Internal" tone="brand" />
              ) : null}
            </div>
          </div>
        )}
        emptyState={
          <EmptyState
            title="No contacts match your filters"
            action={
              <Button
                variant="outline"
                onClick={() => {
                  onSearchChange("");
                  onTypeFilterChange("all");
                  onFieldFiltersChange({});
                  onColumnFilterChange("company", "");
                  onColumnFilterChange("tag", "");
                  onColumnFilterChange("consent", "");
                  onColumnMatchChange({});
                }}
              >
                Clear filters
              </Button>
            }
          />
        }
      />
    </SectionCard>
  );
};

export const Route = createFileRoute("/_app/@{$workspaceSlug}/people/")({
  staticData: { title: "People" },
  component: PeoplePage,
  validateSearch: zodValidator(peopleListSearchSchema),
});
