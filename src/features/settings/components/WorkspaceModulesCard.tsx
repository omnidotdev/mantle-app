import { Badge } from "@omnidotdev/thornberry/badge";
import {
  SwitchControl,
  SwitchHiddenInput,
  SwitchLabel,
  SwitchRoot,
  SwitchThumb,
} from "@omnidotdev/thornberry/switch";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

import LoadingState from "@/components/core/LoadingState";
import SectionCard from "@/components/core/SectionCard";
import {
  useSetWorkspaceModuleMutation,
  useWorkspaceModulesQuery,
} from "@/generated/graphql";
import app from "@/lib/config/app.config";
import { moduleErrorMessage } from "@/lib/graphql/errors";

import type { WorkspaceModuleFieldsFragment } from "@/generated/graphql";

/** What each optional module does, and which plan allows how much of it */
// catalog-snapshot: mantle max_partner_programs max_partners (omni-api planConfigs.ts)
const MODULE_COPY: Record<string, { description: string; plans: string }> = {
  partners: {
    description: "Run a partner program: codes, commissions, and payouts",
    plans:
      "Free: 1 program, up to 5 partners. Pro: unlimited partners. Team: more than one program.",
  },
};

/**
 * The optional modules this build ships (`app.modules[id].enabled`), from the
 * workspace's module list. Core modules are always on, so they get no switch
 */
const modulesToShow = (
  modules: WorkspaceModuleFieldsFragment[],
  buildModules: Partial<Record<string, { enabled: boolean }>> = app.modules,
): WorkspaceModuleFieldsFragment[] =>
  modules.filter(
    (m) => m.mode === "optional" && buildModules[m.id]?.enabled === true,
  );

// Optional modules this build could show, before asking the API
const buildHasOptionalModules = Object.keys(MODULE_COPY).some(
  (id) =>
    (app.modules as Partial<Record<string, { enabled: boolean }>>)[id]?.enabled,
);

/** Why a module cannot be turned on yet, with a way forward */
const Unavailable = ({ module }: { module: WorkspaceModuleFieldsFragment }) =>
  module.unavailableReason === "plan" ? (
    <a
      href="/pricing"
      className="text-xs font-medium text-primary-600 underline-offset-2 hover:underline dark:text-primary-300"
    >
      Available on a paid plan
    </a>
  ) : (
    <p className="text-xs text-muted-foreground">
      Turn on the modules {module.label} needs first.
    </p>
  );

interface WorkspaceModulesListProps {
  modules: WorkspaceModuleFieldsFragment[];
  /** Owners and admins switch modules; members see the state read-only */
  canManage: boolean;
  /** The module whose change is saving, if any */
  pendingId: string | null;
  onToggle: (module: WorkspaceModuleFieldsFragment, enabled: boolean) => void;
}

/** One row per optional module: what it does, its plans, and its switch */
const WorkspaceModulesList = ({
  modules,
  canManage,
  pendingId,
  onToggle,
}: WorkspaceModulesListProps) => (
  <ul className="divide-y divide-border">
    {modules.map((module) => {
      const copy = MODULE_COPY[module.id];
      // A module the plan no longer offers can still be turned off
      const locked = !module.available && !module.enabled;

      return (
        <li key={module.id} className="space-y-3 py-4 first:pt-0 last:pb-0">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold">{module.label}</h3>
              <Badge className="border-primary/20 bg-primary/10 text-xs text-primary-600 dark:text-primary-300">
                Beta
              </Badge>
            </div>
            {copy && (
              <>
                <p className="text-sm text-muted-foreground">
                  {copy.description}
                </p>
                <p className="text-xs text-muted-foreground">{copy.plans}</p>
              </>
            )}
          </div>

          {canManage ? (
            <div className="space-y-2 rounded-lg bg-muted px-3 py-2.5">
              <SwitchRoot
                ids={{ hiddenInput: `module-${module.id}` }}
                checked={module.enabled}
                disabled={locked || pendingId === module.id}
                onCheckedChange={(details) => onToggle(module, details.checked)}
                className="flex items-center justify-between gap-3"
              >
                <SwitchLabel className="flex items-center gap-2 text-sm">
                  Turn on {module.label}
                  <span className="rounded-md border border-border px-1.5 py-0.5 text-[0.6875rem] font-medium text-muted-foreground">
                    Admin only
                  </span>
                </SwitchLabel>
                <SwitchControl>
                  <SwitchThumb />
                </SwitchControl>
                <SwitchHiddenInput />
              </SwitchRoot>
              {locked ? (
                <Unavailable module={module} />
              ) : (
                module.enabled && (
                  <p className="text-xs text-muted-foreground">
                    Turning {module.label} off hides it and keeps its data.
                  </p>
                )
              )}
            </div>
          ) : (
            <p className="text-sm">
              <span className="font-medium">
                {module.enabled ? "On" : "Off"}
              </span>
              <span className="text-muted-foreground">
                {" "}
                · A workspace owner or admin can turn {module.label}{" "}
                {module.enabled ? "off" : "on"}.
              </span>
            </p>
          )}
        </li>
      );
    })}
  </ul>
);

interface WorkspaceModulesCardProps {
  organizationId: string;
  canManage: boolean;
}

/**
 * Optional modules the workspace can switch on (Partners first). Core modules
 * are always on and not listed. The API enforces who may switch and what the
 * plan allows; this card reports it. Hidden when the build ships no optional
 * module
 */
const WorkspaceModulesCard = ({
  organizationId,
  canManage,
}: WorkspaceModulesCardProps) => {
  const queryClient = useQueryClient();
  const [pendingId, setPendingId] = useState<string | null>(null);
  const variables = { organizationId };

  const { data, isLoading, isError } = useWorkspaceModulesQuery(variables, {
    enabled: buildHasOptionalModules,
    staleTime: 60_000,
  });
  const { mutateAsync } = useSetWorkspaceModuleMutation();

  if (!buildHasOptionalModules) return null;

  const modules = modulesToShow(data?.workspaceModules ?? []);
  if (!isLoading && !isError && !modules.length) return null;

  const toggle = async (
    module: WorkspaceModuleFieldsFragment,
    enabled: boolean,
  ) => {
    setPendingId(module.id);
    try {
      await mutateAsync({
        input: { organizationId, moduleId: module.id, enabled },
      });
      await queryClient.invalidateQueries({
        queryKey: useWorkspaceModulesQuery.getKey(variables),
      });
      toast.success(
        enabled
          ? `${module.label} turned on`
          : `${module.label} turned off. Its data is kept.`,
      );
    } catch (err) {
      toast.error(moduleErrorMessage(err, { label: module.label, enabled }));
    } finally {
      setPendingId(null);
    }
  };

  return (
    <SectionCard title="Modules">
      {isLoading ? (
        <LoadingState label="Loading modules" />
      ) : isError ? (
        <p className="text-sm text-muted-foreground">
          Modules could not be loaded right now. Try again in a moment.
        </p>
      ) : (
        <WorkspaceModulesList
          modules={modules}
          canManage={canManage}
          pendingId={pendingId}
          onToggle={toggle}
        />
      )}
    </SectionCard>
  );
};

export { WorkspaceModulesList, modulesToShow };
export default WorkspaceModulesCard;
