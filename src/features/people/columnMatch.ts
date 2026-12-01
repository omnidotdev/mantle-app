/**
 * "Contains" filters on individual columns (e.g. name contains "ada"), kept
 * in one URL param as `column:text` pairs separated by `;`, each text
 * URI-encoded so it may hold any character
 */

export type ColumnMatch = Record<string, string>;

export const parseColumnMatch = (raw: string): ColumnMatch => {
  const match: ColumnMatch = {};
  for (const pair of raw.split(";")) {
    const at = pair.indexOf(":");
    if (at <= 0) continue;
    try {
      const text = decodeURIComponent(pair.slice(at + 1)).trim();
      if (text) match[pair.slice(0, at)] = text;
    } catch {
      // A malformed pair (hand-edited URL) is ignored
    }
  }
  return match;
};

export const serializeColumnMatch = (match: ColumnMatch): string =>
  Object.entries(match)
    .filter(([, text]) => text.trim())
    .map(([column, text]) => `${column}:${encodeURIComponent(text.trim())}`)
    .join(";");

/** Whether every filtered column's value contains its text, ignoring case */
export const matchesColumns = (
  values: Record<string, string | string[] | null | undefined>,
  match: ColumnMatch,
): boolean =>
  Object.entries(match).every(([column, text]) => {
    const needle = text.toLowerCase();
    const value = values[column];
    const list = Array.isArray(value) ? value : [value ?? ""];
    return list.some((item) => (item ?? "").toLowerCase().includes(needle));
  });
