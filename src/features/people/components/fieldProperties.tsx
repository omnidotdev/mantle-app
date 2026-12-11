import { OptionChips } from "@/features/customFields/components/CustomFieldTable";
import { isSelectType } from "@/features/customFields/types";
import { formatValue } from "@/features/customFields/values";
import { formatShortDate } from "@/features/invoices/types/invoice";

import type {
  CustomField,
  CustomFieldValues,
} from "@/features/customFields/types";
import type { Property } from "./PropertyList";

/** A record's custom field values as property rows, select fields as option chips */
const fieldProperties = (
  fields: CustomField[],
  values: CustomFieldValues,
): Property[] =>
  fields.map((field) => {
    const raw = values[field.id];
    const text = formatValue(field, raw);
    if (!text) return { label: field.label, value: null };
    if (isSelectType(field.type)) {
      return {
        label: field.label,
        value: <OptionChips field={field} value={raw} />,
      };
    }
    if (field.type === "date" && /^\d{4}-\d{2}-\d{2}$/.test(text)) {
      return { label: field.label, value: formatShortDate(text) };
    }
    return { label: field.label, value: text };
  });

export default fieldProperties;
