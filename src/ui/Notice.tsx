import { type ReactNode } from "react";
import { Art } from "./Art";

const TRUCHET = 7;

interface NoticeProps {
  title: string;
  children: ReactNode;
  actions?: ReactNode;
}

/** A page that only has something to tell you. */
export function Notice({ title, children, actions }: NoticeProps) {
  return (
    <section className="halves below-nav">
      <Art art={TRUCHET} />
      <div className="details">
        <h1>{title}</h1>
        <p>{children}</p>
        {actions && <div className="row">{actions}</div>}
      </div>
    </section>
  );
}
