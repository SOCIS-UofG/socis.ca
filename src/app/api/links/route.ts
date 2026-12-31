import { getLinks } from "@/server/siteLinks";

/** The store asks for these, because it doesn't have the database. */
export async function GET(): Promise<Response> {
  return Response.json(await getLinks());
}
