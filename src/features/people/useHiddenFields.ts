import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useMemo } from "react";

import { parseHiddenFields, withField } from "@/features/people/builtInFields";
import {
  useCreateWorkspaceHiddenFieldsMutation,
  useUpdateWorkspaceHiddenFieldsMutation,
  useWorkspaceHiddenFieldsQuery,
} from "@/generated/graphql";

import type { BuiltInEntity } from "@/features/people/builtInFields";

/**
 * The built-in contact and company fields this workspace hides, and (for
 * owners and admins) a way to show or hide one
 */
const useHiddenFields = (organizationId: string | null | undefined) => {
  const queryClient = useQueryClient();
  const variables = { organizationId: organizationId ?? "" };
  const { data, isLoading } = useWorkspaceHiddenFieldsQuery(variables, {
    enabled: !!organizationId,
    staleTime: 60_000,
  });
  const { mutateAsync: create } = useCreateWorkspaceHiddenFieldsMutation();
  const { mutateAsync: update } = useUpdateWorkspaceHiddenFieldsMutation();

  const node = data?.organizationSettings?.nodes[0];
  const hidden = useMemo(
    () => parseHiddenFields(node?.hiddenFields),
    [node?.hiddenFields],
  );

  const setHidden = useCallback(
    async (entity: BuiltInEntity, key: string, hide: boolean) => {
      if (!organizationId) return;
      const hiddenFields = withField(hidden, entity, key, hide);
      if (node?.rowId) {
        await update({ input: { rowId: node.rowId, patch: { hiddenFields } } });
      } else {
        await create({
          input: { organizationSetting: { organizationId, hiddenFields } },
        });
      }
      await queryClient.invalidateQueries({
        queryKey: useWorkspaceHiddenFieldsQuery.getKey({ organizationId }),
      });
    },
    [organizationId, hidden, node?.rowId, create, update, queryClient],
  );

  return { hidden, isLoading, setHidden };
};

export default useHiddenFields;
