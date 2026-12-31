import { type ReactNode } from "react";

export interface ClubSummary {
  id: string;
  big: string;
  fullName: string | null;
  description: string;
  link: string | null;
  isLong: boolean;
}

/** The whole row is a link when the club has one. */
export function ClubRow({
  club,
  children,
}: {
  club: ClubSummary;
  children?: ReactNode;
}) {
  const content = (
    <>
      <h2 className={club.isLong ? "long" : undefined}>{club.big}</h2>
      <div>
        <p>
          {club.fullName && <b>{club.fullName}</b>}
          {club.description}
        </p>
        {children}
      </div>
    </>
  );

  // A row with its own buttons can't be one big link too
  if (club.link && !children) {
    return (
      <a className="club" href={club.link}>
        {content}
      </a>
    );
  }

  return <div className="club">{content}</div>;
}
