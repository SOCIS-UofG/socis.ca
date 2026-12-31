import Link from "next/link";
import { type Picture } from "./picture";
import { PictureView } from "./PictureView";

export interface EventSummary {
  id: string;
  name: string;
  description: string;
  /** Already written out, like "Oct 3". */
  when: string;
  going: number;
  picture: Picture;
}

interface EventPosterProps {
  event: EventSummary;
  /** The start of the link, for sites that aren't the events one. */
  base?: string;
}

export function EventPoster({ event, base = "" }: EventPosterProps) {
  return (
    <Link className="poster" href={`${base}/event/${event.id}`}>
      <PictureView picture={event.picture} />
      <div>
        <p className="facts">
          <span>{event.when}</span>
          <span>{event.going} going</span>
        </p>
        <h2>{event.name}</h2>
        <p className="about">{event.description}</p>
      </div>
    </Link>
  );
}
