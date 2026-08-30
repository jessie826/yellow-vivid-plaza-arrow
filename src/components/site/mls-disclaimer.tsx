import { EqualHousingMark } from "@/components/site/equal-housing";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function MlsDisclaimer({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 border-t border-line pt-6 text-xs leading-relaxed text-muted md:flex-row md:items-start md:justify-between",
        className,
      )}
    >
      <p className="max-w-3xl">
        {site.mls.disclaimer}{" "}
        <a
          href={site.mls.searchUrl}
          target="_blank"
          rel="noreferrer"
          className="text-gulf underline-offset-2 hover:underline"
        >
          Search all {site.mls.shortName} listings
        </a>
        .
      </p>
      <EqualHousingMark className="shrink-0 text-muted" />
    </div>
  );
}
