export type Neighborhood = {
  slug: string;
  name: string;
  region: string;
  image: string;
  summary: string;
  body: string;
  suits: string;
  priceNote: string;
  highlights: string[];
};

export const neighborhoods: Neighborhood[] = [
  {
    slug: "sandestin",
    name: "Sandestin",
    region: "Miramar Beach",
    image: "/images/neighborhoods/sandestin.jpg",
    summary:
      "A 2,400-acre resort with gulf, bay, and lake addresses — plus The Village of Baytowne Wharf.",
    body: "Sandestin is its own town inside Miramar Beach. Beachside delivers gulf-front condominiums and houses; Bayside is quieter water and private docks on Choctawhatchee Bay; Lakeside is villas and single-family around still water; The Village is walkable dining and events. Buyers come for amenities they do not have to leave — golf, marina, beach, and a main street — and for a rental market that stays busy most of the year.",
    suits:
      "Second-home owners who want resort services, and primary residents who like a lock-and-leave address.",
    priceNote:
      "Condos often start in the mid-hundreds; gulf-front and custom homes run well into the millions.",
    highlights: [
      "Gulf, bay, and lake waterfront in one gated resort",
      "The Village of Baytowne Wharf",
      "Golf, marina, and tennis on site",
      "Strong short-term rental demand",
    ],
  },
  {
    slug: "frangista-beach",
    name: "Frangista Beach",
    region: "Scenic Gulf Drive",
    image: "/images/neighborhoods/frangista.jpg",
    summary:
      "Mediterranean and coastal houses along Scenic Gulf Drive, with the sugar sand a few steps from the porch.",
    body: "Frangista sits on the quiet stretch of Scenic Gulf Drive between the outlets and Destin. Architecture leans Mediterranean — stucco, tile roofs, courtyards — mixed with newer gulf-front contemporaries. It is not a high-rise corridor. Lots are deeper, houses are larger, and the beach in front of the neighborhood is the reason people pay for it. Silver Sands and Destin Commons are a short drive; the gulf is a walk.",
    suits: "Buyers who want a true beach house, not a tower, and are ready for gulf-front pricing.",
    priceNote:
      "Gulf-front and gulf-view homes typically trade from the mid-seven figures upward.",
    highlights: [
      "Direct gulf access from a residential street",
      "Larger lots than the condo corridor",
      "Near Silver Sands and Destin Commons",
      "Strong architectural character",
    ],
  },
  {
    slug: "gulf-pines",
    name: "Gulf Pines",
    region: "Miramar Beach",
    image: "/images/neighborhoods/gulf-pines.jpg",
    summary:
      "A pine-shaded neighborhood of cottages and family houses on large lots, with beach access and almost no bustle.",
    body: "Gulf Pines is what many people picture when they say they want to live at the beach without living on the strip. Slash pines, crushed-shell drives, and houses that sit back from the road. The gulf is close; the crowds are not. Inventory runs from modest cottages to larger family homes, which makes it one of the more livable year-round pockets in Miramar Beach.",
    suits: "Primary residents and quiet second-home owners who want trees and a little space.",
    priceNote: "Typically the high six figures to the low seven, depending on lot and renovation.",
    highlights: [
      "Mature canopy and larger lots",
      "Neighborhood beach access",
      "Mix of cottages and family homes",
      "Quieter than Scenic 98",
    ],
  },
  {
    slug: "avalon-beach-estates",
    name: "Avalon Beach Estates",
    region: "Miramar Beach",
    image: "/images/neighborhoods/avalon.jpg",
    summary:
      "A mix of Florida beach houses and contemporary builds with private beach facilities, a pool, tennis, and a clubhouse.",
    body: "Avalon Beach Estates sits between the gulf and the more commercial stretch of Highway 98. It is a proper neighborhood — streets, yards, a clubhouse — used by both full-time residents and vacation owners. Many homes look at the water or sit a short walk from the private beach. Architecture ranges from classic low-country porches to newer glass-and-stucco contemporaries.",
    suits: "Households who want amenities and neighbors, without a high-rise HOA.",
    priceNote: "Family homes often start around a million; gulf-front estates are several times that.",
    highlights: [
      "Private beach, pool, tennis, clubhouse",
      "Primary residences and vacation homes",
      "Gulf views on select streets",
      "Community rather than a tower",
    ],
  },
  {
    slug: "destin",
    name: "Destin",
    region: "Harbor & East Pass",
    image: "/images/listings/destin-bay.jpg",
    summary:
      "Harbor, East Pass, and Choctawhatchee Bay — fishing culture, restaurants, and houses with actual boat water.",
    body: "Destin is the working water next door to Miramar Beach. The harbor and East Pass are why the town exists: charter boats, marinas, and bay-front streets where a dock is as valuable as a gulf view. Buyers here are often splitting time between a boat and a beach. Crystal Beach and Holiday Isle feel residential; the harbor is livelier. We regularly represent Destin purchases for clients who start their search in Miramar Beach and realize they want to be on the bay.",
    suits: "Boating households, harbor-view buyers, and anyone who wants Destin restaurants in walking or short-drive range.",
    priceNote: "Bay and canal homes vary widely; docks and pass access command a premium.",
    highlights: [
      "Choctawhatchee Bay and East Pass",
      "Private docks and boat lifts",
      "Harbor dining and marina life",
      "Minutes from Miramar Beach sand",
    ],
  },
  {
    slug: "south-walton",
    name: "Santa Rosa Beach & 30A",
    region: "South Walton",
    image: "/images/listings/thirty-a.jpg",
    summary:
      "Scenic Highway 30A — Grayton, WaterColor, Seagrove, and the quieter residential streets behind the gulf.",
    body: "South Walton starts just east of Miramar Beach and runs through Santa Rosa Beach along 30A. It is a different product: planned communities, coastal cottages, dune lakes, and a pedestrian beach culture that buyers specifically ask for by name. We work this corridor for clients who want 30A but still like the practicality of Miramar Beach — Grand Boulevard, the airport, and a slightly less fevered price per square foot on some streets.",
    suits: "Buyers chasing 30A character, dune-lake lots, or a cottage they can actually bicycle from.",
    priceNote: "30A pricing is among the highest on the Emerald Coast; inland Santa Rosa Beach can be more approachable.",
    highlights: [
      "Scenic Highway 30A and the dune lakes",
      "Grayton, Seagrove, and Santa Rosa Beach",
      "Cottage architecture and planned communities",
      "A short drive from the Grand Boulevard office",
    ],
  },
];

export function getNeighborhood(slug: string) {
  return neighborhoods.find((item) => item.slug === slug);
}
