import { getCurrentFirm, getCurrentUser } from "@/lib/session";
import { readCollection } from "@/lib/store";
import type { Firm, User } from "@/lib/types";
import { UserSwitcher } from "./UserSwitcher";

const ROLE_LABEL: Record<User["role"], string> = {
  ADMIN: "Admin",
  ATTORNEY: "Attorney",
  PARALEGAL: "Paralegal",
  CLIENT: "Client",
};

export async function TopBar() {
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
      <span className="inline-flex h-8 items-center rounded-md bg-teal-tint px-3 text-base font-medium text-teal">
        {firm ? firm.name : "No firm"}
      </span>
      <UserSwitcher options={options} currentId={user?.id ?? ""} />
    </header>
  );
}
