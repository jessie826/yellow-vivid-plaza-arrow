import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/page-hero";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: `About | ${site.legalName}` },
      {
        name: "description",
        content: `Meet ${site.legalName}, the family owned and operated Emerald Coast brokerage led by ${site.broker}.`,
      },
    ],
  }),
});

function AboutPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="The brokerage"
        title="A family practice on Grand Boulevard."
        lede={`${site.legalName} is family owned and operated on the Emerald Coast. You work with the broker, not a rotating desk.`}
        image="/images/site/grand-blvd.jpg"
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:px-10 md:py-24">
        <div>
          <h2 className="font-display text-4xl">Why family still matters here.</h2>
          <p className="mt-5 leading-relaxed text-ink-soft">
            The Emerald Coast is full of large brands. {site.legalName} is
            family owned and operated so {site.broker} can represent buyers and
            sellers without handing the relationship off. The office is at{" "}
            {site.address.line1}, in the Grand Boulevard village next to
            Sandestin — close to the gulf, the harbor, and 30A.
          </p>
          <p className="mt-4 leading-relaxed text-ink-soft">
            We are intentionally boutique. That means fewer files, more time on
            the ones we take, and a phone that the broker actually answers. If
            you are relocating from Atlanta, Nashville, or Houston, or you
            already keep a key on Scenic Gulf Drive, the work is the same:
            neighborhood first, insurance early, contracts that close.
          </p>
        </div>
        <div className="overflow-hidden rounded-xl border border-line bg-foam">
          <img
            src="/images/brand/jessie-rawson.jpg"
            alt="Jessie Rawson, broker-owner of Rawson Realty"
            className="aspect-[4/5] w-full object-cover object-top"
          />
          <div className="p-8">
            <p className="text-xs uppercase tracking-widest text-muted">
              Broker-owner
            </p>
            <p className="mt-3 font-display text-4xl">{site.broker}</p>
            <p className="mt-1 text-sm text-muted">{site.brokerTitle}</p>
            <p className="mt-5 text-sm leading-relaxed text-ink-soft">
              Licensed Florida broker representing the Emerald Coast — Miramar
              Beach, Destin, Santa Rosa Beach, Sandestin, and 30A. Direct line{" "}
              <a href={site.phoneHref} className="text-gulf">
                {site.phone}
              </a>
              .{" "}
              <a href={site.emailHref} className="text-gulf">
                {site.email}
              </a>
              .
            </p>
            <dl className="mt-8 space-y-4 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-widest text-muted">
                  Office
                </dt>
                <dd className="mt-1">
                  {site.address.line1}
                  <br />
                  {site.address.city}, {site.address.state} {site.address.zip}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-widest text-muted">
                  Hours
                </dt>
                <dd className="mt-1">{site.hours}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-paper-deep">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-10">
          <h2 className="font-display text-3xl">Where we work</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {site.serviceAreas.map((area) => (
              <li
                key={area}
                className="rounded-lg border border-line bg-foam px-4 py-4 font-display text-2xl"
              >
                {area}
              </li>
            ))}
          </ul>
          <Button asChild className="mt-10">
            <Link to="/contact">Request a consultation</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
