import "server-only";
import { type NextAuthOptions, getServerSession } from "next-auth";
import { cache } from "react";
import { db } from "./db";
import { can, type Permission } from "./permissions";

const IS_SECURE = process.env.NODE_ENV !== "development";
const DOMAIN_PARTS = 2;

/** "events.socis.ca" and "socis.ca" both give ".socis.ca", so one sign-in works on all of them. */
function getCookieDomain(): string {
  const { hostname } = new URL(
    process.env.NEXTAUTH_URL ?? "http://localhost:3000",
  );

  return `.${hostname.split(".").slice(-DOMAIN_PARTS).join(".")}`;
}

/** Signing in happens on auth.socis.ca. The other sites only read the cookie, so these have to match it. */
export const authOptions: NextAuthOptions = {
  providers: [],
  cookies: {
    sessionToken: {
      name: IS_SECURE
        ? "__Secure-next-auth.session-token"
        : "next-auth.session-token",
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        domain: getCookieDomain(),
        secure: IS_SECURE,
      },
    },
  },
};

/** The person who's signed in. Never add their password or secret here. */
export const getUser = cache(async () => {
  const session = await getServerSession(authOptions);
  const email = session?.user?.email;

  if (!email) {
    return null;
  }

  return db.user.findUnique({
    where: { email },
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
      roles: true,
      permissions: true,
    },
  });
});

export type SignedInUser = NonNullable<Awaited<ReturnType<typeof getUser>>>;

/** For actions: gives you the person, or nothing when they aren't allowed to do this. */
export async function getUserWho(
  permission: Permission,
): Promise<SignedInUser | null> {
  const user = await getUser();

  return can(user, permission) ? user : null;
}
