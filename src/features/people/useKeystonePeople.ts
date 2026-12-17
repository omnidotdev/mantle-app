import { useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";

import {
  useCreateKeystonePeopleSettingsMutation,
  useKeystonePeopleSettingsQuery,
  useUpdateKeystonePeopleSettingsMutation,
} from "@/generated/graphql";

/** The two ways Keystone adds people, each its own switch */
export type KeystonePeopleSource = "forms" | "newsletter";

const FIELD = {
  forms: "peopleFromKeystoneForms",
  newsletter: "peopleFromKeystoneNewsletter",
} as const;

/**
 * Whether the workspace adds people from Keystone (site form messages,
 * confirmed newsletter subscribers), and for owners and admins a way to turn
 * each on or off. The API enforces who may change them
 */
const useKeystonePeople = (organizationId: string | null | undefined) => {
  const queryClient = useQueryClient();
  const variables = { organizationId: organizationId ?? "" };
  const { data, isLoading } = useKeystonePeopleSettingsQuery(variables, {
    enabled: !!organizationId,
    staleTime: 60_000,
  });
  const { mutateAsync: create } = useCreateKeystonePeopleSettingsMutation();
  const { mutateAsync: update } = useUpdateKeystonePeopleSettingsMutation();

  const node = data?.organizationSettings?.nodes[0];
  const enabled: Record<KeystonePeopleSource, boolean> = {
    forms: node?.peopleFromKeystoneForms ?? false,
    newsletter: node?.peopleFromKeystoneNewsletter ?? false,
  };

  const setEnabled = useCallback(
    async (source: KeystonePeopleSource, on: boolean) => {
      if (!organizationId) return;
      const patch = { [FIELD[source]]: on };
      if (node?.rowId) {
        await update({ input: { rowId: node.rowId, patch } });
      } else {
        await create({
          input: { organizationSetting: { organizationId, ...patch } },
        });
      }
      await queryClient.invalidateQueries({
        queryKey: useKeystonePeopleSettingsQuery.getKey({ organizationId }),
      });
    },
    [organizationId, node?.rowId, create, update, queryClient],
  );

  /** People a plan's contact limit kept out, counted by the API */
  const skipped = node?.peopleFromKeystoneSkipped ?? 0;

  return { enabled, skipped, isLoading, setEnabled };
};

export default useKeystonePeople;
