import { createFileRoute } from "@tanstack/react-router";
import { InquiryForm } from "@/components/site/inquiry-form";
import { PageHero } from "@/components/site/page-hero";
import { site } from "@/data/site";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: `Contact | ${site.legalName}` },
      {
        name: "description",
        content: `Contact ${site.legalName} at ${site.address.line1}, ${site.address.city}, ${site.address.state}. ${site.phone}.`,
      },
    ],
  }),
});

function ContactPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Contact"
        title="Come by Grand Boulevard, or call."
        lede={`${site.address.line1}, ${site.address.city}. ${site.hours}.`}
        image="/images/site/grand-blvd.jpg"
        compact
      />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:px-10">
        <div>
          <h2 className="font-display text-4xl">Write to the office.</h2>
          <p className="mt-4 text-muted">
            {site.broker} reads these. Include timing, neighborhood, and whether
            you are buying, selling, or both.
          </p>
          <InquiryForm className="mt-8" />
        </div>
        <aside className="h-fit rounded-xl border border-line bg-foam p-6">
          <p className="text-xs uppercase tracking-widest text-muted">Office</p>
          <p className="mt-3 font-display text-3xl">{site.legalName}</p>
          <p className="mt-1 text-sm text-muted">{site.ownership}</p>
          <p className="mt-4 text-sm leading-relaxed">
            {site.address.line1}
            <br />
            {site.address.city}, {site.address.state} {site.address.zip}
          </p>
          <p className="mt-4 text-sm">
            <a href={site.phoneHref} className="text-gulf">
              {site.phone}
            </a>
          </p>
          <p className="mt-2 text-sm">
            <a href={site.emailHref} className="text-gulf">
              {site.email}
            </a>
          </p>
          <p className="mt-1 text-sm text-muted">{site.hours}</p>
          <a
            href={site.address.maps}
            className="mt-6 inline-flex h-11 items-center rounded-md border border-line px-4 text-sm hover:border-ink"
          >
            Open in Google Maps
          </a>
          <img
            src="/images/site/grand-blvd.jpg"
            alt="Grand Boulevard village"
            className="mt-8 aspect-wide w-full rounded-lg object-cover"
          />
        </aside>
      </section>
    </main>
  );
}
