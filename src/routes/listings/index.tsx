import { createFileRoute, Link } from "@tanstack/react-router";
import { MlsDisclaimer } from "@/components/site/mls-disclaimer";
import { MlsSearchCta } from "@/components/site/mls-search-cta";
import { PageHero } from "@/components/site/page-hero";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

export const Route = createFileRoute("/listings/")({
  component: ListingsPage,
  head: () => ({
    meta: [
      { title: `MLS Search | ${site.legalName}` },
      {
        name: "description",
        content: `Search live ${site.mls.name} listings in Miramar Beach, Destin, Sandestin, and 30A through the ${site.mls.association}.`,
      },
    ],
  }),
});

function ListingsPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow={`${site.mls.shortName} · ${site.mls.association}`}
        title="Search the live Emerald Coast MLS."
        lede="Current homes in Okaloosa and Walton County — prices, photos, and MLS® numbers — on the association’s public search. We do not keep a private inventory on this site."
        image="/images/site/hero-gulf.jpg"
      />

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24">
        <MlsSearchCta />

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-line bg-foam p-6">
            <p className="text-xs font-medium uppercase tracking-widest text-gulf">
              Working with us
            </p>
            <h2 className="mt-2 font-display text-3xl">Find a home, then call.</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Use the live MLS to browse. When a street or a building looks
              right, {site.broker} will pull the full record, walk the
              insurance and flood, and write with you.
            </p>
            <Button asChild className="mt-6">
              <Link to="/contact">Talk with the broker</Link>
            </Button>
          </div>
          <div className="rounded-xl border border-line bg-foam p-6">
            <p className="text-xs font-medium uppercase tracking-widest text-gulf">
              Neighborhoods
            </p>
            <h2 className="mt-2 font-display text-3xl">Know the street first.</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Sandestin, Scenic Gulf, Destin, Gulf Pines, 30A — each has a
              different relationship to the water. Read the guides, then search
              the live feed.
            </p>
            <Button asChild variant="outline" className="mt-6">
              <Link to="/neighborhoods">Neighborhood guides</Link>
            </Button>
          </div>
        </div>

        <MlsDisclaimer className="mt-12" />
      </section>
    </main>
  );
}
