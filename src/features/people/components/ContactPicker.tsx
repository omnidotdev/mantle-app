import { OptionsSelect } from "@omnidotdev/thornberry/select";
import { useMemo } from "react";

import { personName } from "@/features/people/types";
import { useAllPeopleQuery } from "@/generated/graphql";

interface ContactPickerProps {
  value: string;
  onValueChange: (value: string) => void;
  organizationId?: string;
}

const ContactPicker = ({
  value,
  onValueChange,
  organizationId,
}: ContactPickerProps) => {
  const { data } = useAllPeopleQuery(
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

  const options = useMemo(
    () =>
      people.map((person) => ({
        value: person.id,
        label: personName(person),
      })),
    [people],
  );

  return (
    <OptionsSelect
      value={value}
      options={options}
      onValueChange={onValueChange}
      placeholder="Select a contact"
    />
  );
};

export default ContactPicker;
