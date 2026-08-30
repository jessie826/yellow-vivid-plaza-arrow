import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-11 w-full rounded-md border border-line bg-foam px-3 font-sans text-sm text-ink shadow-none transition-colors duration-150 placeholder:text-muted focus-visible:border-gulf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gulf/30 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
