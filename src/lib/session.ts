import { cookies } from "next/headers";
import { SESSION_COOKIE } from "./session-cookie";
import { IS_STATIC_COPY } from "./site";
import { readCollection } from "./store";
import type { Firm, User } from "./types";

/**
 * A fake sign-in. There are no passwords.
 *
 * The "Test as" menu in the top bar saves the id of a seeded user in a cookie.
 * getCurrentUser() reads that cookie on the server. No cookie means "signed out".
 * To sign a user in from your own code, see setTestUser() in session-cookie.ts.
 */

export async function getCurrentUser(): Promise<User | null> {
  if (IS_STATIC_COPY) return null;
  const id = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!id) return null;
  return readCollection<User>("users").find((u) => u.id === id) ?? null;
}

export async function getCurrentFirm(): Promise<Firm | null> {
  const user = await getCurrentUser();
  if (!user) return null;
  return readCollection<Firm>("firms").find((f) => f.id === user.firmId) ?? null;
}
