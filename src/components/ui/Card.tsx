import { cn } from "@/lib/cn";

import type { HTMLAttributes } from "react";


interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

export function Card({ className, interactive = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-surface p-6 shadow-lg shadow-black/20",
        interactive && "transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
        className,
      )}
      {...props}
    />
  );
}
