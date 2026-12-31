import { type Metadata, type Viewport } from "next";
import { type ReactNode } from "react";
import { getLinks } from "@/server/siteLinks";
import { Shell } from "@/ui/Shell";
import { SITES } from "@/ui/sites";

export const dynamic = "force-dynamic";

export const viewport: Viewport = { themeColor: "#0b0b0c" };

export const metadata: Metadata = {
  metadataBase: new URL(SITES.home),
  title: { default: "SOCIS", template: "%s | SOCIS" },
  description:
    "The Society of Computing and Information Science, the computer science society at the University of Guelph.",
  openGraph: { siteName: "SOCIS", type: "website" },
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Shell site="home" links={await getLinks()}>
      {children}
    </Shell>
  );
}
