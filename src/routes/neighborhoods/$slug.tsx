import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { MlsSearchCta } from "@/components/site/mls-search-cta";
import { PageHero } from "@/components/site/page-hero";
import { Button } from "@/components/ui/button";
import { getNeighborhood } from "@/data/neighborhoods";
import { site } from "@/data/site";

export const Route = createFileRoute("/neighborhoods/$slug")({
  component: NeighborhoodDetailPage,
  head: ({ params }) => {
    const place = getNeighborhood(params.slug);
    return {
      meta: [
        {
          title: place
            ? `${place.name} | ${site.legalName}`
            : `Neighborhood | ${site.legalName}`,
        },
        { name: "description", content: place?.summary ?? site.description },
      ],
    };
  },
});

function NeighborhoodDetailPage() {
  const { slug } = Route.useParams();
  const place = getNeighborhood(slug);
  if (!place) throw notFound();

  return (
    <main id="main">
      <PageHero
        eyebrow={place.region}
        title={place.name}
        lede={place.summary}
        image={place.image}
      />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.3fr_0.7fr] md:px-10">
        <div>
          <p className="text-lg leading-relaxed text-ink-soft">{place.body}</p>
          <h2 className="mt-10 font-display text-3xl">Who it suits</h2>
          <p className="mt-3 text-ink-soft">{place.suits}</p>
          <h2 className="mt-10 font-display text-3xl">Pricing context</h2>
          <p className="mt-3 text-ink-soft">{place.priceNote}</p>
        </div>
        <aside className="h-fit rounded-xl border border-line bg-foam p-6">
          <p className="text-xs uppercase tracking-widest text-muted">At a glance</p>
          <ul className="mt-4 space-y-3">
            {place.highlights.map((item) => (
              <li key={item} className="border-b border-line py-2 text-sm">
                {item}
              </li>
            ))}
          </ul>
          <Button asChild className="mt-6 w-full">
            <a href={site.mls.searchUrl} target="_blank" rel="noreferrer">
              Search live MLS
            </a>
          </Button>
        </aside>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 md:px-10">
        <MlsSearchCta neighborhood={place.name} />
      </section>
    </main>
  );
}
