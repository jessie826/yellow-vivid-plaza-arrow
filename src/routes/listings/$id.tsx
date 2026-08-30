import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, Bath, BedDouble, Maximize } from "lucide-react";
import { ListingCard } from "@/components/listings/listing-card";
import { SaveButton } from "@/components/listings/save-button";
import { InquiryForm } from "@/components/site/inquiry-form";
import { MlsDisclaimer } from "@/components/site/mls-disclaimer";
import { Badge } from "@/components/ui/badge";
import {
  getListing,
  getRelatedListings,
  statusLabels,
} from "@/data/listings";
import { site } from "@/data/site";
import { formatNumber, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/listings/$id")({
  component: ListingDetailPage,
  head: ({ params }) => {
    const listing = getListing(params.id);
    return {
      meta: [
        {
          title: listing
            ? `${listing.address} | ${site.legalName}`
            : `Listing | ${site.legalName}`,
        },
        {
          name: "description",
          content: listing?.blurb ?? site.description,
        },
      ],
    };
  },
});

function ListingDetailPage() {
  const { id } = Route.useParams();
  const listing = getListing(id);
  const [active, setActive] = useState(0);

  if (!listing) throw notFound();

  const related = getRelatedListings(listing.id);
  const photo = listing.gallery[active] ?? listing.hero;
  const maps = `https://maps.google.com/?q=${encodeURIComponent(
    `${listing.address}, ${listing.city}, ${listing.state} ${listing.zip}`,
  )}`;

  return (
    <main id="main">
      <section className="mx-auto max-w-6xl px-5 py-8 md:px-10 md:py-12">
        <p className="text-xs uppercase tracking-widest text-muted">
          <Link to="/listings" className="hover:text-gulf">
            Listings
          </Link>
          <span className="mx-2">/</span>
          {listing.neighborhood}
        </p>
        <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-display text-4xl font-medium md:text-5xl">
              {listing.title}
            </h1>
            <p className="mt-2 text-muted">
              {listing.address}, {listing.city}, {listing.state} {listing.zip}
            </p>
            <p className="mt-2 text-xs uppercase tracking-widest text-muted">
              MLS® {listing.mlsNumber} · {listing.listingOffice}
              {listing.listingAgent ? ` · ${listing.listingAgent}` : ""}
            </p>
          </div>
          <p className="font-display text-3xl md:text-4xl">
            {formatPrice(listing.price)}
          </p>
        </div>

        <div className="relative mt-8 overflow-hidden rounded-xl bg-paper-deep">
          <img
            src={photo}
            alt={listing.title}
            className="aspect-wide w-full object-cover md:aspect-photo"
          />
          <Badge
            variant={listing.status === "for-sale" ? "gulf" : "foam"}
            className="absolute top-4 left-4"
          >
            {statusLabels[listing.status]}
          </Badge>
          <SaveButton id={listing.id} className="absolute top-4 right-4" />
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {listing.gallery.map((src, index) => (
            <button
              key={src + index}
              type="button"
              onClick={() => setActive(index)}
              className={cn(
                "overflow-hidden rounded-md border",
                index === active ? "border-ink" : "border-transparent",
              )}
            >
              <img src={src} alt="" className="aspect-photo w-full object-cover" />
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.4fr_0.8fr]">
          <div>
            <ul className="flex flex-wrap gap-6 border-y border-line py-5 text-sm">
              <li className="flex items-center gap-2">
                <BedDouble className="size-4 text-gulf" />
                {listing.beds} bedrooms
              </li>
              <li className="flex items-center gap-2">
                <Bath className="size-4 text-gulf" />
                {listing.baths} baths
              </li>
              <li className="flex items-center gap-2">
                <Maximize className="size-4 text-gulf" />
                {formatNumber(listing.sqft)} sqft · built {listing.year}
              </li>
            </ul>
            <p className="mt-8 text-lg leading-relaxed text-ink-soft">
              {listing.description}
            </p>
            <h2 className="mt-10 font-display text-3xl">Features</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {listing.features.map((feature) => (
                <li
                  key={feature}
                  className="border-b border-line py-3 text-sm text-ink-soft"
                >
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted">
              {listing.hoa ? <p>HOA: {listing.hoa}</p> : null}
              {listing.taxes ? <p>{listing.taxes}</p> : null}
              <a
                href={maps}
                className="inline-flex items-center gap-1 text-gulf hover:underline"
              >
                Open in Maps
                <ArrowUpRight className="size-3.5" />
              </a>
              <a
                href={site.mls.searchUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-gulf hover:underline"
              >
                Search live {site.mls.shortName}
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
            <MlsDisclaimer className="mt-10" />
          </div>

          <aside className="h-fit rounded-xl border border-line bg-foam p-6">
            <p className="text-xs uppercase tracking-widest text-muted">
              Request this home
            </p>
            <p className="mt-2 font-display text-2xl">Ask the brokerage</p>
            <p className="mt-2 text-sm text-muted">
              Direct to {site.broker}. Or call{" "}
              <a href={site.phoneHref} className="text-gulf">
                {site.phone}
              </a>
              .
            </p>
            <InquiryForm
              listing={listing.address}
              defaultIntent="showing"
              className="mt-6"
            />
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 md:px-10">
        <h2 className="font-display text-3xl">Nearby on the coast</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          {related.map((item) => (
            <ListingCard key={item.id} listing={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
