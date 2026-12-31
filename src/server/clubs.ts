import "server-only";
import { type Club } from "@prisma/client";
import { type ClubSummary } from "@/ui/ClubRow";
import { toWebLink } from "@/ui/links";
import { db } from "./db";

const LONGEST_SHORT_NAME = 7;
const SHORT_NAME = /\s*\(([^()]+)\)\s*$/;

/** "Guelph Coding Community (GCC)" gives a big GCC with the full name next to it. */
export function summarizeClub(club: Club): ClubSummary {
  const short = SHORT_NAME.exec(club.name)?.[1];
  const fullName = club.name.replace(SHORT_NAME, "");
  const big = short ?? club.name;

  return {
    id: club.id,
    big,
    fullName: short ? fullName : null,
    description: club.description,
    link: toWebLink(club.linktree),
    isLong: big.length > LONGEST_SHORT_NAME,
  };
}

export async function getClubs(): Promise<ClubSummary[]> {
  const clubs = await db.club.findMany({ orderBy: { createdAt: "asc" } });

  return clubs.map(summarizeClub);
}
