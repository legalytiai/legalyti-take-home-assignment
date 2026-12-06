import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "neutral" | "teal" | "success" | "warning" | "danger";

const TONES: Record<Tone, string> = {
  neutral: "bg-nav text-ink",
  teal: "bg-teal-tint text-teal",
  success: "bg-success-tint text-success",
  warning: "bg-warning-tint text-warning",
  danger: "bg-danger-tint text-danger",
};

/** A small status pill. Use a status tone only when the color has a meaning. */
export function Badge({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex h-5 items-center rounded-full px-2 text-support font-medium",
        TONES[tone],
      )}
    >
      {children}
    </span>
  );
}
