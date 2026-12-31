import "server-only";
import { type Event } from "@prisma/client";
import { compareDates, formatDate, isPast } from "@/ui/dates";
import { type EventSummary } from "@/ui/EventPoster";
import { readPicture } from "@/ui/picture";
import { db } from "./db";

/** Leaves out who's going, because that's nobody else's business. */
export function summarize(event: Event): EventSummary {
  return {
    id: event.id,
    name: event.name,
    description: event.description,
    when: formatDate(event.date),
    going: event.rsvps.length,
    picture: readPicture(event.image, event.id),
  };
}

function compareEvents(one: Event, other: Event): number {
  return (
    Number(other.pinned) - Number(one.pinned) ||
    compareDates(one.date, other.date)
  );
}

/** What's coming up, with the pinned ones first, and what's over, with the latest first. */
export async function getEvents(): Promise<{
  upcoming: Event[];
  past: Event[];
}> {
  const events = await db.event.findMany();
  const upcoming = events.filter(({ date }) => !isPast(date));
  const past = events.filter(({ date }) => isPast(date));

  return {
    upcoming: upcoming.sort(compareEvents),
    past: past.sort((one, other) => compareDates(other.date, one.date)),
  };
}
