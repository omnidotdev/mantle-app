/**
 * The time zones a workspace can pick, as the Settings picker lists and
 * searches them. The value saved is the IANA name (e.g. America/Chicago); the
 * API checks it on save
 */

/** A time zone as the picker lists it */
export type TimeZoneOption = {
  value: string;
  label: string;
  /** Its offset from UTC right now, e.g. GMT-6, or a note */
  description?: string;
};

/** An IANA name as people read it, e.g. America/New York */
export const timeZoneLabel = (timeZone: string) =>
  timeZone.replaceAll("_", " ");

/** The zone's offset from UTC at `at`, e.g. GMT-6, or null when unknown */
const offsetOf = (timeZone: string, at: Date): string | null => {
  try {
    return (
      new Intl.DateTimeFormat("en-US", {
        timeZone,
        timeZoneName: "shortOffset",
      })
        .formatToParts(at)
        .find((part) => part.type === "timeZoneName")?.value ?? null
    );
  } catch {
    return null;
  }
};

/** Every IANA time zone this browser knows, UTC included, sorted */
const supportedTimeZones = (): string[] => {
  const names =
    typeof Intl.supportedValuesOf === "function"
      ? Intl.supportedValuesOf("timeZone")
      : [];

  return [...new Set(["UTC", ...names])].sort((a, b) => a.localeCompare(b));
};

/**
 * Every time zone to pick from, with the browser's own first (marked as
 * yours) and the saved one kept even when this browser does not list it
 */
export const timeZoneOptions = ({
  browserTimeZone,
  savedTimeZone,
  at = new Date(),
}: {
  browserTimeZone?: string | null;
  savedTimeZone?: string | null;
  at?: Date;
}): TimeZoneOption[] => {
  const option = (value: string, note?: string): TimeZoneOption => {
    const offset = offsetOf(value, at);
    const description = [offset, note].filter(Boolean).join(", ");

    return {
      value,
      label: timeZoneLabel(value),
      ...(description ? { description } : {}),
    };
  };

  const names = supportedTimeZones();
  const first = browserTimeZone
    ? [option(browserTimeZone, "your time zone")]
    : [];
  const rest = [
    ...(savedTimeZone && !names.includes(savedTimeZone) ? [savedTimeZone] : []),
    ...names,
  ]
    .filter((name) => name !== browserTimeZone)
    .map((name) => option(name));

  return [...first, ...rest];
};

/** Text compared without case, and with spaces and underscores alike */
const normalize = (text: string) => text.toLowerCase().replaceAll("_", " ");

/**
 * The options matching what was typed: in the name (e.g. "chicago", "new
 * york") or the offset (e.g. "gmt-6"). Nothing typed lists them all
 */
export const filterTimeZones = (
  options: TimeZoneOption[],
  query: string,
): TimeZoneOption[] => {
  const typed = normalize(query.trim());
  if (!typed) return options;

  return options.filter((option) =>
    [option.value, option.label, option.description ?? ""].some((text) =>
      normalize(text).includes(typed),
    ),
  );
};
