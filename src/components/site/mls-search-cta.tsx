import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

type MlsSearchCtaProps = {
  className?: string;
  tone?: "light" | "dark";
  neighborhood?: string;
};

export function MlsSearchCta({
  className,
  tone = "light",
  neighborhood,
}: MlsSearchCtaProps) {
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-5 rounded-xl border p-6 md:flex-row md:items-center md:justify-between md:p-8",
        dark
          ? "border-foam/15 bg-ink text-foam"
          : "border-line bg-foam text-ink",
        className,
      )}
    >
      <div className="max-w-xl">
        <p
          className={cn(
            "text-xs font-medium uppercase tracking-widest",
            dark ? "text-foam/60" : "text-gulf",
          )}
        >
          {site.mls.association}
        </p>
        <h2 className="mt-2 font-display text-3xl font-medium md:text-4xl">
          {neighborhood
            ? `Search live MLS in ${neighborhood}.`
            : "Search the live Emerald Coast MLS."}
        </h2>
        <p
          className={cn(
            "mt-3 text-sm leading-relaxed",
            dark ? "text-foam/75" : "text-muted",
          )}
        >
          Every active listing in Okaloosa and Walton County — prices, photos,
          and MLS® numbers — on the association’s public search. We do not
          republish a private inventory here.
        </p>
      </div>
      <Button asChild size="lg" variant={dark ? "foam" : "default"}>
        <a href={site.mls.searchUrl} target="_blank" rel="noreferrer">
          Open live MLS search
          <ArrowUpRight className="size-4" />
        </a>
      </Button>
    </div>
  );
}
