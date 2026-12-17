import { useParams, useRouteContext } from "@tanstack/react-router";
import {
  BoxesIcon,
  FileTextIcon,
  HandshakeIcon,
  LayoutDashboardIcon,
  MailIcon,
  ReceiptIcon,
  UsersIcon,
} from "lucide-react";

import { useWorkspaceModulesQuery } from "@/generated/graphql";
import app from "@/lib/config/app.config";

import type { LucideIcon } from "lucide-react";

type ModuleKey = keyof typeof app.modules;

interface ModuleNavItem {
  key: ModuleKey | "dashboard";
  label: string;
  /** Short label for the phone tab bar */
  shortLabel: string;
  icon: LucideIcon;
  /** Optional modules show only once the workspace turns them on */
  optional: boolean;
  to:
    | "/@{$workspaceSlug}"
    | "/@{$workspaceSlug}/people"
    | "/@{$workspaceSlug}/invoices"
    | "/@{$workspaceSlug}/quotes"
    | "/@{$workspaceSlug}/inventory"
    | "/@{$workspaceSlug}/campaigns"
    | "/@{$workspaceSlug}/partners";
}

const moduleMeta: Record<
  ModuleKey,
  Pick<ModuleNavItem, "icon" | "to" | "shortLabel"> &
    Partial<Pick<ModuleNavItem, "optional">>
> = {
  people: {
    icon: UsersIcon,
    to: "/@{$workspaceSlug}/people",
    shortLabel: "People",
  },
  invoices: {
    icon: ReceiptIcon,
    to: "/@{$workspaceSlug}/invoices",
    shortLabel: "Invoices",
  },
  quotes: {
    icon: FileTextIcon,
    to: "/@{$workspaceSlug}/quotes",
    shortLabel: "Quotes",
  },
  inventory: {
    icon: BoxesIcon,
    to: "/@{$workspaceSlug}/inventory",
    shortLabel: "Inventory",
  },
  campaigns: {
    icon: MailIcon,
    to: "/@{$workspaceSlug}/campaigns",
    shortLabel: "Campaigns",
  },
  partners: {
    icon: HandshakeIcon,
    to: "/@{$workspaceSlug}/partners",
    shortLabel: "Partners",
    optional: true,
  },
};

const dashboardNav: ModuleNavItem = {
  key: "dashboard",
  label: "Dashboard",
  shortLabel: "Home",
  icon: LayoutDashboardIcon,
  optional: false,
  to: "/@{$workspaceSlug}",
};

type ModulesConfig = Record<ModuleKey, { enabled: boolean; label: string }>;

/**
 * Modules the build switches on, in display order, with their icon and route.
 * Optional ones still need the workspace to turn them on (`filterModuleNav`)
 */
const buildModuleNav = (
  modules: ModulesConfig = app.modules,
): ModuleNavItem[] =>
  (Object.entries(modules) as [ModuleKey, ModulesConfig[ModuleKey]][])
    .filter(([, config]) => config.enabled)
    .map(([key, config]) => ({
      key,
      label: config.label,
      ...moduleMeta[key],
      optional: moduleMeta[key].optional ?? false,
    }));

/** Modules the build switches on, before the workspace's own choices */
const moduleNav = buildModuleNav();

/**
 * Narrow the nav to what this workspace uses: core modules always show
 * (including while `workspaceModules` loads or fails), optional ones only when
 * the workspace turned them on
 */
const filterModuleNav = (
  items: ModuleNavItem[],
  workspaceModules: { id: string; enabled: boolean }[] | undefined,
): ModuleNavItem[] =>
  items.filter(
    (item) =>
      !item.optional ||
      !!workspaceModules?.some((m) => m.id === item.key && m.enabled),
  );

// Only ask the API when this build can show an optional module at all
const hasOptionalModules = moduleNav.some((item) => item.optional);

/**
 * The module nav for the current workspace (from the URL). Renders the core
 * modules straight away and adds optional ones once the workspace's modules
 * load
 */
const useModuleNav = (): ModuleNavItem[] => {
  const { session } = useRouteContext({ from: "__root__" });
  const { workspaceSlug } = useParams({ strict: false });
  const organizationId = session?.organizations?.find(
    (org) => org.slug.toLowerCase() === workspaceSlug?.toLowerCase(),
  )?.id;

  const { data } = useWorkspaceModulesQuery(
    { organizationId: organizationId ?? "" },
    {
      enabled: hasOptionalModules && !!organizationId,
      staleTime: 60_000,
    },
  );

  return filterModuleNav(moduleNav, data?.workspaceModules);
};

/**
 * Whether a nav item is active for the concrete pathname (`/@acme/...`). The
 * dashboard only matches the workspace root exactly
 */
const isNavActive = (
  item: ModuleNavItem,
  pathname: string,
  workspaceSlug: string,
) => {
  const home = `/@${workspaceSlug}`;

  return item.key === "dashboard"
    ? pathname === home || pathname === `${home}/`
    : pathname.startsWith(`${home}/${item.key}`);
};

export type { ModuleNavItem };
export {
  buildModuleNav,
  dashboardNav,
  filterModuleNav,
  isNavActive,
  moduleNav,
  useModuleNav,
};
