import { OptionsSelect } from "@omnidotdev/thornberry/select";
import { useMemo } from "react";

import { personName } from "@/features/people/types";
import { useAllPeople } from "@/lib/graphql/listQueries";

interface ContactPickerProps {
  value: string;
  onValueChange: (value: string) => void;
  organizationId?: string;
  /** Leave one contact out of the list, e.g. the contact being edited */
  excludeId?: string;
  /** Offer a first option that clears the choice (it reports an empty value) */
  noneLabel?: string;
  placeholder?: string;
  id?: string;
}

/** Option value for the clearing choice; never a real row id */
const NONE = "__none__";

const ContactPicker = ({
  value,
  onValueChange,
  organizationId,
  excludeId,
  noneLabel,
  placeholder = "Select a contact",
  id,
}: ContactPickerProps) => {
  const { data } = useAllPeople(
    { organizationId: organizationId ?? "" },
    { enabled: !!organizationId },
  );

  const people = useMemo(
    () =>
      (data?.people?.nodes ?? []).flatMap((node) => {
        if (!node) return [];
        return [
          {
            id: node.rowId,
            firstName: node.firstName,
            lastName: node.lastName,
          },
        ];
      }),
    [data],
  );

  const options = useMemo(() => {
    const contacts = people
      .filter((person) => person.id !== excludeId)
      .map((person) => ({ value: person.id, label: personName(person) }))
      .sort((a, b) => a.label.localeCompare(b.label));
    return noneLabel
      ? [{ value: NONE, label: noneLabel }, ...contacts]
      : contacts;
  }, [people, excludeId, noneLabel]);

  return (
    <OptionsSelect
      id={id}
      value={value}
      options={options}
      onValueChange={(next) => onValueChange(next === NONE ? "" : next)}
      placeholder={placeholder}
    />
  );
};

export default ContactPicker;
