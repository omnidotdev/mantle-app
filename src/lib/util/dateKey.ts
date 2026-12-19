/**
 * Today's local calendar date as `YYYY-MM-DD`, for dates a person reads or
 * picks (form defaults, file names). Use a UTC day only where it must match
 * the API's own day
 */
export const todayKey = (date = new Date()) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

/** The browser's IANA time zone, so the API can date things in the user's day */
export const localTimeZone = () =>
  Intl.DateTimeFormat().resolvedOptions().timeZone;
