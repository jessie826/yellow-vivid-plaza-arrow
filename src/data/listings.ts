export type ListingStatus = "for-sale" | "pending" | "coming-soon";
export type PropertyType = "condo" | "single-family" | "townhome" | "estate";

export type Listing = {
  id: string;
  mlsNumber: string;
  title: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  neighborhood: string;
  neighborhoodSlug: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  year: number;
  type: PropertyType;
  status: ListingStatus;
  featured: boolean;
  listingOffice: string;
  listingAgent?: string;
  hero: string;
  gallery: string[];
  blurb: string;
  description: string;
  features: string[];
  taxes?: string;
  hoa?: string;
};

/** On-site inventory is intentionally empty. Live homes live on the ECAR search. */
export const listings: Listing[] = [];

export function getListing(id: string) {
  return listings.find((item) => item.id === id);
}

export function getFeaturedListings() {
  return listings.filter((item) => item.featured);
}

export function getRelatedListings(_id: string, _limit = 3) {
  return [] as Listing[];
}

export const propertyTypes: { value: PropertyType | "all"; label: string }[] = [
  { value: "all", label: "All types" },
  { value: "condo", label: "Condo" },
  { value: "single-family", label: "Single family" },
  { value: "townhome", label: "Townhome" },
  { value: "estate", label: "Estate" },
];

export const statusLabels: Record<ListingStatus, string> = {
  "for-sale": "For sale",
  pending: "Pending",
  "coming-soon": "Coming soon",
};
