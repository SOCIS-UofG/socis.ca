import Link from "next/link";
import { Logo } from "./Logo";
import { getHref, NAV_ITEMS, POLICIES_ITEM, type Site } from "./sites";
import { type SiteLinks } from "./siteLinks";
import { Socials } from "./Socials";

interface FooterProps {
  site: Site;
  links: SiteLinks;
}

export function Footer({ site, links }: FooterProps) {
  return (
    <footer className="footer">
      <div className="links">
        {[...NAV_ITEMS, POLICIES_ITEM].map((item) => (
          <Link key={item.label} href={getHref(item, site)}>
            {item.label}
          </Link>
        ))}
        <a href={links.github}>GitHub</a>
      </div>
      <div className="row between">
        <Logo title="SOCIS" />
        <div className="row">
          <Socials links={links} />
        </div>
      </div>
    </footer>
  );
}
