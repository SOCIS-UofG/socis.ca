import Link from "next/link";
import { Logo } from "./Logo";
import { getHref, LINKS, NAV_ITEMS, POLICIES_ITEM, type Site } from "./sites";
import { Socials } from "./Socials";

export function Footer({ site }: { site: Site }) {
  return (
    <footer className="footer">
      <div className="links">
        {[...NAV_ITEMS, POLICIES_ITEM].map((item) => (
          <Link key={item.label} href={getHref(item, site)}>
            {item.label}
          </Link>
        ))}
        <a href={LINKS.github}>GitHub</a>
      </div>
      <div className="row between">
        <Logo title="SOCIS" />
        <div className="row">
          <Socials />
        </div>
      </div>
    </footer>
  );
}
