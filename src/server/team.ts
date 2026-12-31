import "server-only";
import { isUpload } from "@/ui/picture";
import { getPosition, type Position } from "@/ui/roles";
import { db } from "./db";

export interface TeamMember extends Position {
  id: string;
  name: string;
  photo?: string;
}

/** Everybody who helps run it. This is a public page, so it leaves out their emails. */
export async function getTeam(): Promise<TeamMember[]> {
  const users = await db.user.findMany({
    select: { id: true, name: true, roles: true, image: true },
    orderBy: { name: "asc" },
  });

  return users
    .flatMap(({ id, name, roles, image }) => {
      const position = getPosition(roles);
      const photo = isUpload(image) ? image : undefined;

      return position ? [{ id, name, photo, ...position }] : [];
    })
    .sort((one, other) => one.rank - other.rank);
}
