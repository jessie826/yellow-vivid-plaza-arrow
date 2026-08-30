import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/page-hero";
import { InquiryForm } from "@/components/site/inquiry-form";
import { site } from "@/data/site";

const beats = [
  {
    title: "Price to the street, not last spring.",
    body: "Gulf-front and inland have diverged. We pull the sales that actually match your elevation, HOA, and view — then talk about days on market like adults.",
  },
  {
    title: "The house has to photograph.",
    body: "Editorial photography, a floor plan, and a showing plan that does not exhaust you. Second-home sellers often list from another state; we handle the local side.",
  },
  {
    title: "Offers that survive.",
    body: "Inspection, wind mitigation, condo questionnaires, and Florida disclosures. We would rather lose a weak offer in week one than a closing in week six.",
  },
];

export const Route = createFileRoute("/sell")({
  component: SellPage,
  head: () => ({
    meta: [
      { title: `Sell | ${site.legalName}` },
      {
        name: "description",
        content: `List your Miramar Beach or Emerald Coast home with ${site.legalName}. Family owned and operated, boutique marketing, direct broker access.`,
      },
    ],
  }),
});

function SellPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="For sellers"
        title="List with a brokerage that still does the work."
        lede="A pricing conversation, a marketing plan, and a broker who will be on the other end of the phone when an offer lands."
        image="/images/listings/kitchen.jpg"
      />

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          {beats.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-line bg-foam p-6"
            >
              <h2 className="font-display text-3xl">{item.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ink text-foam">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:px-10">
          <div>
            <h2 className="font-display text-4xl">Request a listing consultation.</h2>
            <p className="mt-4 max-w-md text-foam/75">
              Send the address. We will follow up with a pricing range and a
              plan — no deck full of stock photos of other people’s houses.
            </p>
            <p className="mt-6 text-sm">
              Or call{" "}
              <a href={site.phoneHref} className="underline-offset-4 hover:underline">
                {site.phone}
              </a>
            </p>
          </div>
          <InquiryForm defaultIntent="sell" className="rounded-xl bg-paper p-6 text-ink" />
        </div>
      </section>
    </main>
  );
}
