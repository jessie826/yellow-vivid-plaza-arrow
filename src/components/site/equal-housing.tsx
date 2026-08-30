import { cn } from "@/lib/utils";

export function EqualHousingMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("size-10", className)}
      aria-label="Equal Housing Opportunity"
      role="img"
    >
      <path
        fill="currentColor"
        d="M4 22.5 24 6l20 16.5V42H4V22.5Zm4 2.2V38h32V24.7L24 10.8 8 24.7Z"
      />
      <path
        fill="currentColor"
        d="M16 26h16v2.4H16V26Zm0 6h16v2.4H16V32Z"
      />
    </svg>
  );
}
