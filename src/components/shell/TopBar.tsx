import { getCurrentFirm, getCurrentUser } from "@/lib/session";
import { IS_STATIC_COPY, REPO_URL } from "@/lib/site";
import { readCollection } from "@/lib/store";
import type { Firm, User } from "@/lib/types";
import { UserSwitcher } from "./UserSwitcher";

const ROLE_LABEL: Record<User["role"], string> = {
  ADMIN: "Admin",
  ATTORNEY: "Attorney",
  PARALEGAL: "Paralegal",
  CLIENT: "Client",
};

/**
 * The top bar is a test tool, not part of the product.
 * It says which seeded user you are, and the "Test as" menu changes it.
 */
export async function TopBar() {
  if (IS_STATIC_COPY) {
    return (
      <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-hairline bg-card px-4">
        <p className="text-secondary">
          This is a read-only copy. Run the app on your computer to build your challenge.
        </p>
        <a href={REPO_URL} className="shrink-0 font-medium text-teal hover:text-teal-hover">
          Open the repository
        </a>
      </header>
    );
  }

  const [user, firm] = await Promise.all([getCurrentUser(), getCurrentFirm()]);
  const firms = readCollection<Firm>("firms");
  const options = readCollection<User>("users")
    .filter((u) => u.status === "ACTIVE")
    .map((u) => ({
      id: u.id,
      label: `${u.name} (${ROLE_LABEL[u.role]})`,
      group: firms.find((f) => f.id === u.firmId)?.name ?? "No firm",
    }));

  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-hairline bg-card px-4">
      <p className="min-w-0 truncate text-secondary">
        {user && firm ? (
          <>
            You see the app as <span className="font-medium text-ink">{user.name}</span>,{" "}
            {ROLE_LABEL[user.role].toLowerCase()} at{" "}
            <span className="font-medium text-teal">{firm.name}</span>.
          </>
        ) : (
          <>
            You see the app as a <span className="font-medium text-ink">signed-out visitor</span>.
          </>
        )}
      </p>
      <UserSwitcher options={options} currentId={user?.id ?? ""} />
    </header>
  );
}
