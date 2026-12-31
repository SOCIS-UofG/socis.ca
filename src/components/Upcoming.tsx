import { type EventSummary, EventPoster } from "@/ui/EventPoster";
import { SITES } from "@/ui/sites";

interface UpcomingProps {
  upcoming: EventSummary[];
  past: EventSummary[];
}

const COUNT_UPCOMING = 6;
const COUNT_PAST = 3;

/** What's next, or what you missed when nothing's planned yet. */
export function Upcoming({ upcoming, past }: UpcomingProps) {
  const isEmpty = upcoming.length === 0;
  const shown = isEmpty
    ? past.slice(0, COUNT_PAST)
    : upcoming.slice(0, COUNT_UPCOMING);

  return (
    <>
      {isEmpty && (
        <section className="band raised">
          <h2 className="title">
            {shown.length > 0 ? "What you missed" : "Nothing's planned yet"}
          </h2>
        </section>
      )}
      <section className="posters">
        {shown.map((event) => (
          <EventPoster key={event.id} event={event} base={SITES.events} />
        ))}
      </section>
    </>
  );
}
