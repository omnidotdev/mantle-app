/**
 * Built-in contact and company fields a workspace can choose not to collect.
 * Names, emails and company names are always shown: they identify a record
 */

export type BuiltInEntity = "person" | "company";

export const BUILT_IN_FIELDS: Record<
  BuiltInEntity,
  { key: string; label: string }[]
> = {
  person: [
    { key: "phone", label: "Phone" },
    { key: "tags", label: "Tags" },
    { key: "referredBy", label: "Referred by" },
    { key: "notes", label: "Notes" },
  ],
  company: [
    { key: "website", label: "Website" },
    { key: "industry", label: "Industry" },
    { key: "phone", label: "Phone" },
    { key: "email", label: "Email" },
    { key: "address", label: "Address" },
    { key: "notes", label: "Notes" },
  ],
};

export type HiddenFields = Record<BuiltInEntity, ReadonlySet<string>>;

/** The stored setting as sets, ignoring keys that are not built-in fields */
export const parseHiddenFields = (value: unknown): HiddenFields => {
  const raw =
    value && typeof value === "object" && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : {};
  const read = (entity: BuiltInEntity) => {
    const known = new Set(BUILT_IN_FIELDS[entity].map((f) => f.key));
    const list = Array.isArray(raw[entity]) ? (raw[entity] as unknown[]) : [];
    return new Set(
      list.filter((k): k is string => typeof k === "string" && known.has(k)),
    );
  };
  return { person: read("person"), company: read("company") };
};

/** The setting with one field shown or hidden, ready to store */
export const withField = (
  hidden: HiddenFields,
  entity: BuiltInEntity,
  key: string,
  hide: boolean,
): Record<BuiltInEntity, string[]> => {
  const next = new Set(hidden[entity]);
  if (hide) next.add(key);
  else next.delete(key);
  return {
    person: [...(entity === "person" ? next : hidden.person)].sort(),
    company: [...(entity === "company" ? next : hidden.company)].sort(),
  };
};
