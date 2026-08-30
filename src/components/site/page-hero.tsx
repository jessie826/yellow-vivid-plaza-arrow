import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  lede,
  image,
  compact,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  image: string;
  compact?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-foam">
      <img
        src={image}
        alt=""
        className="absolute inset-0 size-full object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/55 to-ink/25" />
      <div
        className={cn(
          "relative mx-auto max-w-6xl px-5 md:px-10",
          compact ? "py-16 md:py-20" : "py-20 md:py-28",
        )}
      >
        <p className="text-xs font-medium uppercase tracking-widest text-foam/70">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-medium leading-tight md:text-6xl">
          {title}
        </h1>
        {lede ? (
          <p className="mt-5 max-w-xl text-base leading-relaxed text-foam/80 md:text-lg">
            {lede}
          </p>
        ) : null}
      </div>
    </section>
  );
}
