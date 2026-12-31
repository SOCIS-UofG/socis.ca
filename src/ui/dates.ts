const TIME_ZONE = "America/Toronto";
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}/;
const TIME_PATTERN = /T(\d{2}:\d{2})/;
const DATE_LENGTH = 10;

/** Events save their date as "2026-10-03" or "2026-10-03T18:00". Old ones can be any text. */
export function getDay(date: string): string | null {
  return DATE_PATTERN.test(date) ? date.slice(0, DATE_LENGTH) : null;
}

export function getTime(date: string): string | null {
  return TIME_PATTERN.exec(date)?.[1] ?? null;
}

export function joinDate(day: string, time: string): string {
  return time ? `${day}T${time}` : day;
}

/** Today in Guelph, no matter where the server is. */
export function getToday(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(
    new Date(),
  );
}

/** An event stays up until its day is over. */
export function isPast(date: string, today = getToday()): boolean {
  const day = getDay(date);

  return day !== null && day < today;
}

/** Like "Oct 3", with the year when it isn't this one. */
export function formatDay(date: string, today = getToday()): string {
  const day = getDay(date);

  if (!day) {
    return date;
  }

  const isThisYear = day.slice(0, 4) === today.slice(0, 4);
  const parsed = new Date(`${day}T00:00:00Z`);

  if (Number.isNaN(parsed.getTime())) {
    return date;
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: isThisYear ? undefined : "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

/** Like "6:00 PM". */
export function formatTime(date: string): string | null {
  const time = getTime(date);

  if (!time) {
    return null;
  }

  const [hours, minutes] = time.split(":");
  const hour = Number(hours) % 12 || 12;
  const half = Number(hours) < 12 ? "AM" : "PM";

  return `${hour}:${minutes} ${half}`;
}

export function formatDate(date: string): string {
  return [formatDay(date), formatTime(date)].filter(Boolean).join(", ");
}

/** Soonest first. Dates that are just text, like "Every Wednesday", come before the rest. */
export function compareDates(one: string, other: string): number {
  const getKey = (date: string): string => (getDay(date) ? date : "");

  return getKey(one).localeCompare(getKey(other));
}
