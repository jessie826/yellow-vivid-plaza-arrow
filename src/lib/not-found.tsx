import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

export function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-5 px-6 text-center">
      <p className="text-xs font-medium uppercase tracking-widest text-gulf">404</p>
      <h1 className="font-display text-4xl font-medium text-ink md:text-5xl">
        That page has moved.
      </h1>
      <p className="max-w-md text-muted">
        The page you were looking for is not here. Search the live Emerald
        Coast MLS, or call the office.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button asChild>
          <a href={site.mls.searchUrl} target="_blank" rel="noreferrer">
            Search live MLS
            <ArrowUpRight className="size-4" />
          </a>
        </Button>
        <Button asChild variant="outline">
          <Link to="/">Back home</Link>
        </Button>
      </div>
    </main>
  );
}
