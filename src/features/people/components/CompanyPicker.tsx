import { OptionsSelect } from "@omnidotdev/thornberry/select";
import { useMemo } from "react";

import { useAllCompanies } from "@/lib/graphql/listQueries";

interface CompanyPickerProps {
  value: string;
  onValueChange: (value: string) => void;
  organizationId?: string;
}

const CompanyPicker = ({
  value,
  onValueChange,
  organizationId,
}: CompanyPickerProps) => {
  const { data } = useAllCompanies(
    { organizationId: organizationId ?? "" },
    { enabled: !!organizationId },
  );

  const companies = useMemo(
    () =>
      (data?.companies?.nodes ?? []).flatMap((node) => {
        if (!node) return [];
        return [{ id: node.rowId, name: node.name }];
      }),
    [data],
  );

  const options = useMemo(
    () => companies.map(({ id, name }) => ({ value: id, label: name })),
    [companies],
  );

  return (
    <OptionsSelect
      value={value}
      options={options}
      onValueChange={onValueChange}
      placeholder="Select a company"
    />
  );
};

export default CompanyPicker;
