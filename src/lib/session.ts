import { cookies } from "next/headers";
import { readCollection } from "./store";
import type { Firm, User } from "./types";

/**
 * A fake sign-in. There are no passwords.
 * The user switcher in the top bar saves a user id in a cookie.
 * No cookie means "signed out".
 */

export const SESSION_COOKIE = "takehome_user";

export async function getCurrentUser(): Promise<User | null> {
  const id = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!id) return null;
  return readCollection<User>("users").find((u) => u.id === id) ?? null;
}

export async function getCurrentFirm(): Promise<Firm | null> {
  const user = await getCurrentUser();
  if (!user) return null;
  return readCollection<Firm>("firms").find((f) => f.id === user.firmId) ?? null;
}
