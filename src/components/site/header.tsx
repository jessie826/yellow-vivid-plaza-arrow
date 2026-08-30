import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/site/logo";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/listings", label: "MLS Search" },
  { to: "/neighborhoods", label: "Neighborhoods" },
  { to: "/buy", label: "Buy" },
  { to: "/sell", label: "Sell" },
  { to: "/about", label: "About" },
] as const;

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";
  const invert = isHome && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-colors duration-200",
        invert
          ? "border-b border-foam/15 bg-transparent text-foam"
          : "border-b border-line bg-paper text-ink",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:h-18 md:px-10">
        <Logo tone={invert ? "foam" : "ink"} />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "text-sm tracking-wide transition-opacity duration-150 hover:opacity-70",
                pathname.startsWith(item.to) ? "opacity-100" : "opacity-80",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            variant={invert ? "foam" : "default"}
            size="sm"
            className="hidden md:inline-flex"
          >
            <a href={site.phoneHref}>
              <Phone className="size-3.5" />
              {site.phone}
            </a>
          </Button>
          <Button asChild variant={invert ? "outline" : "gulf"} size="sm" className="hidden sm:inline-flex">
            <Link
              to="/contact"
              className={invert ? "border-foam/40 text-foam hover:border-foam hover:bg-foam/10" : undefined}
            >
              Contact
            </Link>
          </Button>
          <button
            type="button"
            className={cn(
              "flex size-11 items-center justify-center rounded-md lg:hidden",
              invert ? "text-foam" : "text-ink",
            )}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 top-16 z-40 bg-paper text-ink lg:hidden">
          <nav className="flex flex-col px-5 py-8" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex min-h-14 items-center border-b border-line font-display text-3xl"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="flex min-h-14 items-center border-b border-line font-display text-3xl"
            >
              Contact
            </Link>
            <a
              href={site.phoneHref}
              className="mt-8 flex min-h-11 items-center justify-center rounded-md bg-ink text-foam"
            >
              Call {site.phone}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
