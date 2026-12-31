import { type Metadata, type Viewport } from "next";
import { type ReactNode } from "react";
import { getUser } from "@/server/session";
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
  const user = await getUser();

  return (
    <Shell site="home" isSignedIn={user !== null}>
      {children}
    </Shell>
  );
}
