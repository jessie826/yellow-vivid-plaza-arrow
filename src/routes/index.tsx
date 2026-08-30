import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Compass, Home, KeyRound } from "lucide-react";
import { MlsSearchCta } from "@/components/site/mls-search-cta";
import { Button } from "@/components/ui/button";
import { neighborhoods } from "@/data/neighborhoods";
import { site } from "@/data/site";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: `${site.legalName} | Miramar Beach, Florida` },
      { name: "description", content: site.description },
    ],
  }),
});

function HomePage() {
  const places = neighborhoods.slice(0, 4);

  return (
    <main id="main">
      <section className="relative min-h-svh overflow-hidden bg-ink text-foam">
        <img
          src="/images/site/hero-gulf.jpg"
          alt="Aerial view of Miramar Beach on the Emerald Coast"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/45 to-ink/20" />
        <div className="relative mx-auto flex min-h-svh max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:px-10 md:pb-20">
          <p className="text-xs font-medium uppercase tracking-widest text-foam/75">
            {site.ownership} · Miramar Beach
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-medium leading-none md:text-7xl">
            Emerald Coast.
            <br />
            Elevated.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-foam/85 md:text-lg">
            {site.legalName} is a family owned and operated brokerage on Grand
            Boulevard. Gulf-front condos, Sandestin villas, and South Walton
            cottages — represented personally by broker-owner {site.broker}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="foam" size="lg">
              <a href={site.mls.searchUrl} target="_blank" rel="noreferrer">
                Search live MLS
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-foam/40 text-foam hover:border-foam hover:bg-foam/10"
            >
              <Link to="/contact">Talk with the broker</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-foam">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-8 md:grid-cols-4 md:px-10">
          {[
            { k: "Practice", v: site.ownership },
            { k: "Broker", v: site.broker },
            { k: "Service area", v: "Emerald Coast" },
            { k: "Call", v: site.phone, href: site.phoneHref },
          ].map((item) => (
            <div key={item.k}>
              <p className="text-xs uppercase tracking-widest text-muted">{item.k}</p>
              {item.href ? (
                <a href={item.href} className="mt-1 block font-display text-xl">
                  {item.v}
                </a>
              ) : (
                <p className="mt-1 font-display text-xl">{item.v}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24">
        <MlsSearchCta />
      </section>

      <section className="bg-ink text-foam">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24">
          <p className="text-xs font-medium uppercase tracking-widest text-foam/55">
            Neighborhoods
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-medium md:text-5xl">
            Miramar Beach is not one market.
          </h2>
          <p className="mt-4 max-w-xl text-foam/70">
            Sandestin, Frangista, Gulf Pines, Avalon — each street has a
            different relationship to the gulf. We work them all.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {places.map((place) => (
              <Link
                key={place.slug}
                to="/neighborhoods/$slug"
                params={{ slug: place.slug }}
                className="group relative min-h-64 overflow-hidden rounded-xl"
              >
                <img
                  src={place.image}
                  alt={place.name}
                  className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs uppercase tracking-widest text-foam/70">
                    {place.region}
                  </p>
                  <p className="font-display text-3xl">{place.name}</p>
                </div>
              </Link>
            ))}
          </div>
          <Button asChild variant="foam" className="mt-8">
            <Link to="/neighborhoods">Neighborhood guides</Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3 md:px-10 md:py-24">
        {[
          {
            icon: Home,
            title: "Buy",
            body: "A private search, not a portal dump. We start with how you actually live — gulf-front, bay, or a pine lot — then write with insurance and flood in the room.",
            to: "/buy" as const,
          },
          {
            icon: KeyRound,
            title: "Sell",
            body: "Boutique marketing from Grand Boulevard. Pricing that respects the current Emerald Coast market, and a process that does not waste your weeks.",
            to: "/sell" as const,
          },
          {
            icon: Compass,
            title: "Advise",
            body: "Second homes, 1031s, and first purchases from out of state. Direct access to the broker, from first call through closing.",
            to: "/contact" as const,
          },
        ].map((item) => (
          <Link
            key={item.title}
            to={item.to}
            className="rounded-xl border border-line bg-foam p-6 transition-colors hover:border-ink"
          >
            <item.icon className="size-5 text-gulf" />
            <h3 className="mt-5 font-display text-3xl">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
          </Link>
        ))}
      </section>

      <section className="relative overflow-hidden">
        <img
          src="/images/site/grand-blvd.jpg"
          alt="Grand Boulevard in Miramar Beach"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:px-10 md:py-28">
          <div className="text-foam">
            <p className="text-xs font-medium uppercase tracking-widest text-foam/70">
              The brokerage
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium md:text-5xl">
              Family owned. On Grand Boulevard.
            </h2>
            <p className="mt-5 max-w-md text-foam/80">
              {site.broker} established {site.legalName} as a family owned and
              operated Florida brokerage so clients would not be handed off. The
              office is at {site.address.line1} — walkable from The Village, ten
              minutes from the gulf.
            </p>
            <Button asChild variant="foam" className="mt-8">
              <Link to="/about">About Rawson Realty</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
