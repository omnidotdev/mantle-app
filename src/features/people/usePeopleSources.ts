import { useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";

import {
  useCreatePeopleSourcesSettingsMutation,
  usePeopleSourcesSettingsQuery,
  useUpdatePeopleSourcesSettingsMutation,
} from "@/generated/graphql";

/**
 * The ways other Omni products add people, each its own switch: Keystone site
 * form messages and newsletter subscribers, and Blink email signups
 */
export type PeopleSource = "forms" | "newsletter" | "blink";

/** The product a source comes from, which counts its own skips */
export type PeopleSourceProduct = "keystone" | "blink";

const FIELD = {
  forms: "peopleFromKeystoneForms",
  newsletter: "peopleFromKeystoneNewsletter",
  blink: "peopleFromBlinkSignups",
} as const;

/**
 * Whether the workspace adds people from Keystone (site form messages,
 * confirmed newsletter subscribers) and Blink (confirmed email signups), and
 * for owners and admins a way to turn each on or off. The API enforces who may
 * change them
 */
const usePeopleSources = (organizationId: string | null | undefined) => {
  const queryClient = useQueryClient();
  const variables = { organizationId: organizationId ?? "" };
  const { data, isLoading } = usePeopleSourcesSettingsQuery(variables, {
    enabled: !!organizationId,
    staleTime: 60_000,
  });
  const { mutateAsync: create } = useCreatePeopleSourcesSettingsMutation();
  const { mutateAsync: update } = useUpdatePeopleSourcesSettingsMutation();

  const node = data?.organizationSettings?.nodes[0];
  const enabled: Record<PeopleSource, boolean> = {
    forms: node?.peopleFromKeystoneForms ?? false,
    newsletter: node?.peopleFromKeystoneNewsletter ?? false,
    blink: node?.peopleFromBlinkSignups ?? false,
  };

  const setEnabled = useCallback(
    async (source: PeopleSource, on: boolean) => {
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
        queryKey: usePeopleSourcesSettingsQuery.getKey({ organizationId }),
      });
    },
    [organizationId, node?.rowId, create, update, queryClient],
  );

  /** People a plan's contact limit kept out, counted by the API per product */
  const skipped: Record<PeopleSourceProduct, number> = {
    keystone: node?.peopleFromKeystoneSkipped ?? 0,
    blink: node?.peopleFromBlinkSkipped ?? 0,
  };

  return { enabled, skipped, isLoading, setEnabled };
};

export default usePeopleSources;
