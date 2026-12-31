import "server-only";
import { SITES } from "@/ui/sites";
import { db } from "./db";

export interface Policy {
  id: string;
  name: string;
  url: string;
}

/** The first few are in `public/pdfs`, and the rest are uploads. */
export async function getPolicies(): Promise<Policy[]> {
  const pdfs = await db.pdf.findMany({ orderBy: { createdAt: "asc" } });

  return pdfs.map(({ id, name, url }) => ({
    id,
    name,
    url: new URL(url, SITES.home).href,
  }));
}
