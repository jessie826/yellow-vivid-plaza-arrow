import { createFileRoute, Link } from "@tanstack/react-router";
import { MlsSearchCta } from "@/components/site/mls-search-cta";
import { PageHero } from "@/components/site/page-hero";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

export const Route = createFileRoute("/saved")({
  component: SavedPage,
  head: () => ({
    meta: [{ title: `MLS Search | ${site.legalName}` }],
  }),
});

function SavedPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow={site.mls.shortName}
        title="Search the live MLS."
        lede="Homes are not saved on this site. Open the Emerald Coast Association of REALTORS® search for current listings."
        image="/images/site/hero-gulf.jpg"
        compact
      />
      <section className="mx-auto max-w-6xl px-5 py-12 md:px-10">
        <MlsSearchCta />
        <div className="mt-8">
          <Button asChild variant="outline">
            <Link to="/contact">Ask the broker to pull a list</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
