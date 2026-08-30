import { Link } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { SaveButton } from "@/components/listings/save-button";
import { statusLabels, type Listing } from "@/data/listings";
import { formatNumber, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

export function ListingCard({
  listing,
  className,
}: {
  listing: Listing;
  className?: string;
}) {
  const badgeVariant =
    listing.status === "for-sale"
      ? "gulf"
      : listing.status === "pending"
        ? "pending"
        : "foam";

  return (
    <article className={cn("group flex flex-col", className)}>
      <Link
        to="/listings/$id"
        params={{ id: listing.id }}
        className="relative block overflow-hidden rounded-xl bg-paper-deep"
      >
        <img
          src={listing.hero}
          alt={listing.title}
          className="aspect-photo w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <Badge variant={badgeVariant} className="absolute top-3 left-3">
          {statusLabels[listing.status]}
        </Badge>
        <SaveButton id={listing.id} className="absolute top-3 right-3" />
      </Link>
      <div className="flex flex-1 flex-col pt-4">
        <p className="font-display text-2xl font-medium text-ink">
          {formatPrice(listing.price)}
        </p>
        <Link
          to="/listings/$id"
          params={{ id: listing.id }}
          className="mt-1 font-sans text-sm text-ink hover:text-gulf"
        >
          {listing.address}
        </Link>
        <p className="text-sm text-muted">
          {listing.city}, {listing.state} · {listing.neighborhood}
        </p>
        <p className="mt-3 text-sm text-muted">
          {listing.beds} bd · {listing.baths} ba · {formatNumber(listing.sqft)}{" "}
          sqft
        </p>
        <p className="mt-1 text-xs text-muted">
          MLS® {listing.mlsNumber} · {listing.listingOffice}
        </p>
      </div>
    </article>
  );
}
