import { IS_STATIC_COPY, REPO_URL } from "@/lib/site";

export function TopBar() {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-hairline bg-card px-4">
      <p className="text-secondary">
        {IS_STATIC_COPY
          ? "This is a read-only copy. Build your challenge on your own computer."
          : "Starter app"}
      </p>
      <a href={REPO_URL} className="shrink-0 font-medium text-teal hover:text-teal-hover">
        Open the repository
      </a>
    </header>
  );
}
