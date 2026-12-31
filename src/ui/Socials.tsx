import { type ReactNode } from "react";
import { type SiteLinks } from "./siteLinks";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {children}
    </svg>
  );
}

function DiscordIcon() {
  return (
    <Icon>
      <path d="M19.6 5.6A17 17 0 0 0 15.4 4.3l-.5 1a15.6 15.6 0 0 0-5.8 0l-.5-1A17 17 0 0 0 4.4 5.6C1.7 9.6 1 13.5 1.3 17.3a17 17 0 0 0 5.2 2.600l1.100-1.800a11 11 0 0 1-1.700-.8l.4-.3a12 12 0 0 0 11.400 0l.4.3-1.700.8 1.100 1.800a17 17 0 0 0 5.200-2.600c.4-4.400-.8-8.200-3.100-11.700ZM8.500 15c-1 0-1.900-1-1.900-2.100s.8-2.100 1.900-2.100 1.900 1 1.900 2.100S9.500 15 8.500 15Zm7 0c-1 0-1.900-1-1.900-2.100s.8-2.100 1.900-2.100 1.900 1 1.900 2.100-.8 2.100-1.900 2.100Z" />
    </Icon>
  );
}

function InstagramIcon() {
  return (
    <Icon>
      <path
        fillRule="evenodd"
        d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.300-3.500a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400Z"
      />
    </Icon>
  );
}

export function Socials({ links }: { links: SiteLinks }) {
  return (
    <>
      <a className="button big" href={links.discord}>
        <DiscordIcon />
        Discord
      </a>
      <a className="button big" href={links.instagram}>
        <InstagramIcon />
        Instagram
      </a>
    </>
  );
}
