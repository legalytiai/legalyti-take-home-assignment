import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const CONTROL =
  "h-8 w-full rounded-md border border-hairline bg-card px-2.5 text-base text-ink placeholder:text-secondary";

/** A label, a control and an optional hint or error. */
export function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-base font-medium">{label}</span>
      {children}
      {error ? (
        <span className="text-support text-danger">{error}</span>
      ) : hint ? (
        <span className="text-support text-secondary">{hint}</span>
      ) : null}
    </label>
  );
}

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(CONTROL, className)} {...props} />;
}

export function Select({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn(CONTROL, "pr-7", className)} {...props} />;
}
