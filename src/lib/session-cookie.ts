/** The cookie that holds the id of the test user. Safe to import in client code. */
export const SESSION_COOKIE = "takehome_user";

/**
 * Set the test user from the browser. An empty id signs you out.
 * Call router.refresh() after it, so the server reads the new cookie.
 */
export function setTestUser(userId: string): void {
  document.cookie = userId
    ? `${SESSION_COOKIE}=${userId}; path=/; samesite=lax`
    : `${SESSION_COOKIE}=; path=/; max-age=0`;
}
