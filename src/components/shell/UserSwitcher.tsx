"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { setTestUser } from "@/lib/session-cookie";

type Option = { id: string; label: string; group: string };

/**
 * The "Test as" menu. This app has no sign-in page.
 * Pick a seeded user here to see the app as that person, or pick "Signed out".
 */
export function UserSwitcher({ options, currentId }: { options: Option[]; currentId: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const groups = [...new Set(options.map((o) => o.group))];

  return (
    <label className="flex shrink-0 items-center gap-2">
      <span className="text-support text-secondary">Test as</span>
      <select
        value={currentId}
        disabled={pending}
        title="This app has no sign-in page. Pick a test user to see the app as that person."
        onChange={(event) => {
          setTestUser(event.target.value);
          startTransition(() => router.refresh());
        }}
        className="h-8 max-w-64 rounded-md border border-hairline bg-card px-2 text-base text-ink"
      >
        <option value="">Signed out (new visitor)</option>
        {groups.map((group) => (
          <optgroup key={group} label={group}>
            {options
              .filter((o) => o.group === group)
              .map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
          </optgroup>
        ))}
      </select>
    </label>
  );
}
