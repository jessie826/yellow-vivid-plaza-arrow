import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { InquiryForm } from "@/components/site/inquiry-form";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

const steps = [
  {
    n: "01",
    title: "How you live, not a saved search.",
    body: "Gulf-front, bay, pine lot, or 30A cottage — we start with the week you actually want, then pull inventory that matches. Portals are a start. They are not a strategy on this coast.",
  },
  {
    n: "02",
    title: "Insurance and flood before the offer.",
    body: "Wind and flood premiums can change a payment as much as the rate. We look at zone, elevation, wind mitigation, and HOA master policies early, especially on older gulf-front buildings.",
  },
  {
    n: "03",
    title: "Write it so it closes.",
    body: "Cash, financed, or a second-home lender from out of state — the contract has to survive inspection, condo questionnaires, and Florida’s disclosure rules. We stay in it through the keys.",
  },
];

const faqs = [
  {
    q: "Can you represent me if I am buying from out of state?",
    a: "Yes. A large share of Emerald Coast purchases start with a video tour and a long weekend. We will build a route — Sandestin, Scenic Gulf, Destin harbor, 30A — so the trip is not wasted.",
  },
  {
    q: "Do you work new construction and resale?",
    a: "Both. New construction in Santa Rosa Beach and resale on the gulf need different inspection lists. We do not let a builder’s timeline replace yours.",
  },
  {
    q: "What about short-term rentals?",
    a: "HOA rules, Walton County registration, and building rental caps vary street by street. If rental income is part of the thesis, we verify it before you write.",
  },
];

export const Route = createFileRoute("/buy")({
  component: BuyPage,
  head: () => ({
    meta: [
      { title: `Buy | ${site.legalName}` },
      {
        name: "description",
        content:
          "Buy a home on the Emerald Coast with Rawson Realty — Miramar Beach, Destin, Sandestin, and 30A.",
      },
    ],
  }),
});

function BuyPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="For buyers"
        title="Find the right street, then the right house."
        lede="Miramar Beach rewards people who know the difference between a gulf-front lanai and a pine lot. We do that work with you."
        image="/images/listings/living.jpg"
      />

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-10">
        <div className="grid gap-10 md:grid-cols-3">
          {steps.map((step) => (
            <article key={step.n} className="border-t border-line pt-6">
              <p className="text-xs tracking-widest text-gulf">{step.n}</p>
              <h2 className="mt-3 font-display text-3xl">{step.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{step.body}</p>
            </article>
          ))}
        </div>
        <Button asChild className="mt-12">
          <a href={site.mls.searchUrl} target="_blank" rel="noreferrer">
            Search live MLS
            <ArrowUpRight className="size-4" />
          </a>
        </Button>
      </section>

      <section className="bg-foam">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:px-10">
          <div>
            <h2 className="font-display text-4xl">Questions we hear every week.</h2>
            <div className="mt-8 space-y-6">
              {faqs.map((item) => (
                <details key={item.q} className="border-b border-line pb-5">
                  <summary className="cursor-pointer font-medium">{item.q}</summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-muted">Start here</p>
            <h2 className="mt-2 font-display text-3xl">Tell us what you want.</h2>
            <InquiryForm defaultIntent="buy" className="mt-6" />
          </div>
        </div>
      </section>
    </main>
  );
}
