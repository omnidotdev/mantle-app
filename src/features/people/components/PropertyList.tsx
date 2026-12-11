import EmptyValue from "@/components/core/EmptyValue";
import cn from "@/lib/utils";

import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export interface Property {
  label: string;
  icon?: LucideIcon;
  /** Empty values (null, "", an empty list) read "Not set" */
  value: ReactNode;
}

const isEmpty = (value: ReactNode) =>
  value === null ||
  value === undefined ||
  value === false ||
  value === "" ||
  (Array.isArray(value) && value.length === 0);

/** A record's fields as label and value rows, for the side panel of a record page */
const PropertyList = ({
  properties,
  className,
}: {
  properties: Property[];
  className?: string;
}) => (
  <dl className={cn("divide-y divide-border/70", className)}>
    {properties.map(({ label, icon: Icon, value }) => (
      <div
        key={label}
        className="grid grid-cols-[8.5rem_minmax(0,1fr)] items-start gap-3 py-2.5 text-sm first:pt-0 last:pb-0"
      >
        <dt className="flex items-center gap-2 text-muted-foreground">
          {Icon && <Icon className="size-3.5 shrink-0" aria-hidden />}
          <span className="truncate">{label}</span>
        </dt>
        <dd className="min-w-0 break-words">
          {isEmpty(value) ? <EmptyValue /> : value}
        </dd>
      </div>
    ))}
  </dl>
);

export default PropertyList;
