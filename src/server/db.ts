import "server-only";
import { PrismaClient } from "@prisma/client";

const shared = globalThis as unknown as { db?: PrismaClient };

export const db = shared.db ?? new PrismaClient();

// Next.js reloads this file all the time while you're working on the site
if (process.env.NODE_ENV !== "production") {
  shared.db = db;
}
