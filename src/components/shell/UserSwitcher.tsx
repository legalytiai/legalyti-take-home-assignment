"use client";

import { useTransition } from "react";
import { switchUser } from "@/app/actions";

type Option = { id: string; label: string; group: string };

/** Lets you act as any seeded user, or as a signed-out visitor. */
export function UserSwitcher({ options, currentId }: { options: Option[]; currentId: string }) {
  const [pending, startTransition] = useTransition();
  const groups = [...new Set(options.map((o) => o.group))];

  return (
    <label className="flex items-center gap-2 text-support text-secondary">
      <span>Acting as</span>
      <select
        aria-label="Acting as"
        value={currentId}
        disabled={pending}
        onChange={(event) => {
          const id = event.target.value;
          startTransition(() => switchUser(id));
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
