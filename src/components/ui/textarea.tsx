import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "flex min-h-32 w-full rounded-lg border border-line bg-foam px-3 py-3 font-sans text-sm text-ink transition-colors duration-150 placeholder:text-muted focus-visible:border-gulf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gulf/30 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
