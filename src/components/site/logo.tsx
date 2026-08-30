import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Logo({
  tone = "ink",
  className,
}: {
  tone?: "ink" | "foam";
  className?: string;
}) {
  const word = tone === "foam" ? "text-foam" : "text-ink";

  return (
    <Link
      to="/"
      className={cn("flex items-center gap-3 no-underline", className)}
      aria-label="Rawson Realty home"
    >
      <img
        src="/images/brand/rr-mark.png"
        alt=""
        width={40}
        height={40}
        className="size-10 shrink-0 object-cover"
      />
      <span className={cn("flex flex-col leading-none", word)}>
        <span className="font-display text-[15px] font-medium tracking-[0.22em]">
          RAWSON
        </span>
        <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.28em]">
          Realty
        </span>
      </span>
    </Link>
  );
}
