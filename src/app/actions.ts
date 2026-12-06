"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { SESSION_COOKIE } from "@/lib/session";

/** Used by the user switcher. An empty id signs you out. */
export async function switchUser(userId: string) {
  const store = await cookies();
  if (userId) {
    store.set(SESSION_COOKIE, userId, { path: "/", sameSite: "lax" });
  } else {
    store.delete(SESSION_COOKIE);
  }
  revalidatePath("/", "layout");
}
