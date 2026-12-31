/** Every part of SOCIS is its own site. */
export const SITES = {
  home: "https://socis.ca",
  events: "https://events.socis.ca",
  clubs: "https://clubs.socis.ca",
  store: "https://store.socis.ca",
  account: "https://account.socis.ca",
  auth: "https://auth.socis.ca",
} as const;

export type Site = keyof typeof SITES;

export const SIGN_IN_URL = `${SITES.auth}/signin`;
export const SIGN_UP_URL = `${SITES.auth}/signup`;

export const LINKS = {
  discord: "https://discord.com/invite/vhryqfkQ3u",
  instagram: "https://www.instagram.com/socis.uog/",
  linktree: "https://linktr.ee/socis",
  github: "https://github.com/SOCIS-UofG",
} as const;

export interface NavItem {
  label: string;
  site: Site;
  path: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Events", site: "events", path: "/" },
  { label: "Clubs", site: "clubs", path: "/" },
  { label: "Projects", site: "clubs", path: "/projects" },
  { label: "Store", site: "store", path: "/" },
  { label: "Team", site: "home", path: "/team" },
  { label: "Account", site: "account", path: "/" },
];

export const JOIN_ITEM: NavItem = {
  label: "Join",
  site: "home",
  path: "/join",
};

export const POLICIES_ITEM: NavItem = {
  label: "Policies",
  site: "home",
  path: "/policies",
};

/** A short link on the site you're on, and a full one to the others. */
export function getHref({ site, path }: NavItem, current: Site): string {
  return site === current ? path : new URL(path, SITES[site]).href;
}

/** The link that goes with the page you're on. The longest one wins. */
export function findActive(
  current: Site,
  pathname: string,
): NavItem | undefined {
  return NAV_ITEMS.filter(
    ({ site, path }) => site === current && pathname.startsWith(path),
  ).reduce<NavItem | undefined>(
    (best, item) => (best && best.path.length > item.path.length ? best : item),
    undefined,
  );
}
