import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** A white surface with a hairline border. No shadow. */
export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("rounded-lg border border-hairline bg-card", className)} {...props} />
  );
}
