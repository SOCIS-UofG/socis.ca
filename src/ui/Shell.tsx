import { Anybody } from "next/font/google";
import { type ReactNode } from "react";
import { Footer } from "./Footer";
import { Nav } from "./Nav";
import { type Site } from "./sites";
import "./theme.css";

const anybody = Anybody({ subsets: ["latin"], axes: ["wdth"] });

interface ShellProps {
  site: Site;
  isSignedIn?: boolean;
  children: ReactNode;
}

/** The page around every page. */
export function Shell({ site, isSignedIn = false, children }: ShellProps) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={anybody.className}>
        <Nav site={site} isSignedIn={isSignedIn} />
        <main>{children}</main>
        <Footer site={site} />
      </body>
    </html>
  );
}
