import { formatInTimeZone, fromZonedTime } from "date-fns-tz";

export const DEFAULT_TIMEZONE = "Europe/Istanbul";

export function toUtcFromLocal(localISO: string, tz: string = DEFAULT_TIMEZONE) {
  return fromZonedTime(localISO, tz).toISOString();
}

export function formatDateTimeTR(iso: string, tz: string = DEFAULT_TIMEZONE) {
  return formatInTimeZone(iso, tz, "dd MMM yyyy HH:mm");
}
