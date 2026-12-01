import {
  SwitchControl,
  SwitchHiddenInput,
  SwitchLabel,
  SwitchRoot,
  SwitchThumb,
} from "@omnidotdev/thornberry/switch";
import { toast } from "sonner";

import LoadingState from "@/components/core/LoadingState";
import SectionCard from "@/components/core/SectionCard";
import { BUILT_IN_FIELDS } from "@/features/people/builtInFields";
import useHiddenFields from "@/features/people/useHiddenFields";

import type { BuiltInEntity } from "@/features/people/builtInFields";

const GROUPS: { entity: BuiltInEntity; title: string }[] = [
  { entity: "person", title: "Contacts" },
  { entity: "company", title: "Companies" },
];

/**
 * Turn off the built-in fields the workspace does not collect (e.g. phone).
 * Hidden fields leave forms and lists; values already saved are kept
 */
const BuiltInFieldSettings = ({
  organizationId,
  canManage,
}: {
  organizationId: string;
  canManage: boolean;
}) => {
  const { hidden, isLoading, setHidden } = useHiddenFields(organizationId);

  return (
    <SectionCard title="Standard fields">
      <p className="mb-4 text-sm text-muted-foreground">
        Turn off the fields your workspace does not use. They disappear from
        forms and lists; anything already saved is kept.
        {!canManage && " Only workspace owners and admins can change these."}
      </p>
      {/* Until the saved choices load, every switch would read as on */}
      {isLoading ? (
        <LoadingState label="Loading standard fields" />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {GROUPS.map(({ entity, title }) => (
            <fieldset key={entity} className="space-y-2.5">
              <legend className="mb-2 text-sm font-medium">{title}</legend>
              {BUILT_IN_FIELDS[entity].map((field) => (
                <SwitchRoot
                  key={field.key}
                  ids={{ hiddenInput: `field-${entity}-${field.key}` }}
                  checked={!hidden[entity].has(field.key)}
                  disabled={!canManage}
                  onCheckedChange={(details) =>
                    setHidden(entity, field.key, !details.checked).catch(() =>
                      toast.error("Could not update the field"),
                    )
                  }
                  className="flex items-center justify-between gap-3"
                >
                  <SwitchLabel className="text-sm">{field.label}</SwitchLabel>
                  <SwitchControl>
                    <SwitchThumb />
                  </SwitchControl>
                  <SwitchHiddenInput />
                </SwitchRoot>
              ))}
            </fieldset>
          ))}
        </div>
      )}
    </SectionCard>
  );
};

export default BuiltInFieldSettings;
