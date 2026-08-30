import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/page-hero";
import { neighborhoods } from "@/data/neighborhoods";
import { site } from "@/data/site";

export const Route = createFileRoute("/neighborhoods/")({
  component: NeighborhoodsPage,
  head: () => ({
    meta: [
      { title: `Neighborhoods | ${site.legalName}` },
      {
        name: "description",
        content:
          "Guides to Sandestin, Frangista Beach, Gulf Pines, Avalon Beach Estates, Destin, and 30A — from Rawson Realty in Miramar Beach.",
      },
    ],
  }),
});

function NeighborhoodsPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="The coast"
        title="Where Miramar Beach actually lives."
        lede="Six pockets we sell every week — from gulf-front Frangista to bay houses in Destin and cottages on 30A."
        image="/images/neighborhoods/frangista.jpg"
      />
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-10">
        <div className="grid gap-10">
          {neighborhoods.map((place, index) => (
            <Link
              key={place.slug}
              to="/neighborhoods/$slug"
              params={{ slug: place.slug }}
              className="grid items-center gap-6 overflow-hidden rounded-xl border border-line bg-foam md:grid-cols-2"
            >
              <img
                src={place.image}
                alt={place.name}
                className={
                  index % 2 === 1
                    ? "aspect-wide w-full object-cover md:order-2"
                    : "aspect-wide w-full object-cover"
                }
              />
              <div className="p-6 md:p-8">
                <p className="text-xs uppercase tracking-widest text-gulf">
                  {place.region}
                </p>
                <h2 className="mt-2 font-display text-3xl md:text-4xl">{place.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{place.summary}</p>
                <p className="mt-5 text-sm text-gulf">Read the guide</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
