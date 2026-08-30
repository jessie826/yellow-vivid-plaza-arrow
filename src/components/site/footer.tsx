import { Link } from "@tanstack/react-router";
import { EqualHousingMark } from "@/components/site/equal-housing";
import { Logo } from "@/components/site/logo";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink text-foam">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-4 md:px-10">
        <div className="md:col-span-2">
          <Logo tone="foam" />
          <p className="mt-5 max-w-md text-sm leading-relaxed text-foam/70">
            Family owned and operated brokerage on Grand Boulevard in Miramar
            Beach. Jessie Rawson represents buyers and sellers across the
            Emerald Coast — gulf-front, Sandestin, Destin, and 30A. Member
            access to {site.mls.name} through the {site.mls.association}.
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-foam/50">
            Visit
          </p>
          <p className="mt-3 text-sm leading-relaxed">
            {site.address.line1}
            <br />
            {site.address.city}, {site.address.state} {site.address.zip}
            <br />
            <a
              href={site.address.maps}
              className="mt-2 inline-block text-foam/70 underline-offset-4 hover:underline"
            >
              Map
            </a>
          </p>
          <p className="mt-4 text-sm">
            <a href={site.phoneHref} className="hover:opacity-80">
              {site.phone}
            </a>
          </p>
          <p className="mt-1 text-sm">
            <a href={site.emailHref} className="hover:opacity-80">
              {site.email}
            </a>
          </p>
          <p className="mt-1 text-sm text-foam/70">{site.hours}</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-foam/50">
            Explore
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/listings" className="hover:opacity-80">
                MLS Search
              </Link>
            </li>
            <li>
              <Link to="/neighborhoods" className="hover:opacity-80">
                Neighborhoods
              </Link>
            </li>
            <li>
              <Link to="/buy" className="hover:opacity-80">
                Buy
              </Link>
            </li>
            <li>
              <Link to="/sell" className="hover:opacity-80">
                Sell
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:opacity-80">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:opacity-80">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-foam/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 text-xs leading-relaxed text-foam/55 md:flex-row md:items-end md:justify-between md:px-10">
          <p className="max-w-2xl">
            {site.legalName} is a licensed Florida real estate brokerage.{" "}
            {site.mls.disclaimer}
          </p>
          <EqualHousingMark className="shrink-0 text-foam/70" />
        </div>
      </div>
    </footer>
  );
}
