import "server-only";
import { cache } from "react";
import { DEFAULT_LINKS, type SiteLinks } from "@/ui/siteLinks";
import { db } from "./db";

/** The links admins changed, on top of the ones we started with. Every page has some, so they can't break it. */
export const getLinks = cache(async (): Promise<SiteLinks> => {
  try {
    const changed = await db.siteLink.findMany();

    return {
      ...DEFAULT_LINKS,
      ...Object.fromEntries(changed.map(({ name, url }) => [name, url])),
    };
  } catch (error) {
    console.error("Couldn't get the links", error);

    return DEFAULT_LINKS;
  }
});
