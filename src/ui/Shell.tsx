import { Anybody } from "next/font/google";
import { type ReactNode } from "react";
import { Footer } from "./Footer";
import { Nav } from "./Nav";
import { type SiteLinks } from "./siteLinks";
import { type Site } from "./sites";
import "./theme.css";

const anybody = Anybody({ subsets: ["latin"], axes: ["wdth"] });

interface ShellProps {
  site: Site;
  links: SiteLinks;
  isSignedIn?: boolean;
  children: ReactNode;
}

/** The page around every page. */
export function Shell({
  site,
  links,
  isSignedIn = false,
  children,
}: ShellProps) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={anybody.className}>
        <Nav site={site} isSignedIn={isSignedIn} />
        <main>{children}</main>
        <Footer site={site} links={links} />
      </body>
    </html>
  );
}
