"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";
import {
  findActive,
  getHref,
  JOIN_ITEM,
  NAV_ITEMS,
  type NavItem,
  type Site,
} from "./sites";

interface NavProps {
  site: Site;
  /** People who are signed in don't need the Join button. */
  isSignedIn: boolean;
}

const HOME_ITEM: NavItem = { label: "Home", site: "home", path: "/" };

export function Nav({ site, isSignedIn }: NavProps) {
  const pathname = usePathname();
  const active = findActive(site, pathname);
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const isOpen = openedOn === pathname;

  const toggleMenu = (): void => setOpenedOn(isOpen ? null : pathname);

  const links = NAV_ITEMS.map((item) => (
    <Link
      key={item.label}
      href={getHref(item, site)}
      aria-current={item === active ? "page" : undefined}
      onClick={() => setOpenedOn(null)}
    >
      {item.label}
    </Link>
  ));

  return (
    <>
      <nav className="nav" aria-label="Main">
        <Link
          className="home"
          href={getHref(HOME_ITEM, site)}
          aria-label="SOCIS home"
          title="SOCIS home"
        >
          <Logo />
        </Link>
        <div className="links">{links}</div>
        <div className="row">
          <button
            type="button"
            className="button plain open"
            aria-expanded={isOpen}
            aria-controls="menu"
            onClick={toggleMenu}
          >
            {isOpen ? "Close" : "Menu"}
          </button>
          {!isSignedIn && (
            <Link className="button join" href={getHref(JOIN_ITEM, site)}>
              Join
            </Link>
          )}
        </div>
      </nav>
      <div id="menu" className="menu" hidden={!isOpen}>
        {links}
        {!isSignedIn && (
          <Link
            href={getHref(JOIN_ITEM, site)}
            onClick={() => setOpenedOn(null)}
          >
            Join
          </Link>
        )}
      </div>
    </>
  );
}
