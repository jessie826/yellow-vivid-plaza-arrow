import { i as __toESM } from "../_runtime.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
import { _ as createFileRoute, b as useRouter, d as HeadContent, f as useRouterState, g as lazyRouteComponent, h as Outlet, m as createRouter, u as Scripts, v as createRootRoute, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as Heart, i as Menu, n as TriangleAlert, r as Phone, t as X } from "../_libs/lucide-react.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/utils-C_uf36nf.js
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/site-BlqyJ78S.js
var site = {
	name: "Rawson Realty",
	legalName: "Rawson Realty L.L.C.",
	shortName: "Rawson",
	tagline: "Emerald Coast. Elevated.",
	ownership: "Family owned and operated",
	description: "Family owned and operated real estate brokerage in Miramar Beach, Florida. Gulf-front condos, Sandestin homes, and South Walton cottages — represented personally by broker-owner Jessie Rawson.",
	phone: "850.259.9176",
	phoneHref: "tel:+18502599176",
	address: {
		line1: "495 Grand Blvd #206",
		city: "Miramar Beach",
		state: "FL",
		zip: "32550",
		maps: "https://maps.google.com/?q=495+Grand+Blvd+206+Miramar+Beach+FL+32550"
	},
	hours: "By appointment, seven days",
	broker: "Jessie Rawson",
	brokerTitle: "Broker-Owner",
	serviceAreas: [
		"Miramar Beach",
		"Destin",
		"Santa Rosa Beach",
		"Sandestin",
		"30A",
		"South Walton"
	],
	mls: {
		name: "Emerald Coast MLS",
		shortName: "ECMLS",
		association: "Emerald Coast Association of REALTORS®",
		searchUrl: "https://emeraldcoasthomesonline.com/",
		updated: "August 30, 2026",
		disclaimer: "Listing data is provided by Emerald Coast MLS and the Emerald Coast Association of REALTORS®. Information is deemed reliable but not guaranteed and should be independently verified. Listings displayed here are a current selection from the MLS, not a complete inventory, and may be listed by other brokerages. © 2026 Emerald Coast MLS, Inc. Equal Housing Opportunity."
	}
};
var jsonLd = {
	"@context": "https://schema.org",
	"@type": "RealEstateAgent",
	name: site.legalName,
	url: "https://rawsonrealty.grok.me",
	telephone: "+18502599176",
	description: site.description,
	slogan: site.ownership,
	address: {
		"@type": "PostalAddress",
		streetAddress: site.address.line1,
		addressLocality: site.address.city,
		addressRegion: site.address.state,
		postalCode: site.address.zip,
		addressCountry: "US"
	},
	areaServed: site.serviceAreas.map((name) => ({
		"@type": "City",
		name
	})),
	employee: {
		"@type": "Person",
		name: site.broker,
		jobTitle: site.brokerTitle
	}
};
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/listings-DQ-HpepO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var useSaved = create()(persist((set, get) => ({
	ids: [],
	toggle: (id) => set((state) => ({ ids: state.ids.includes(id) ? state.ids.filter((item) => item !== id) : [...state.ids, id] })),
	has: (id) => get().ids.includes(id)
}), { name: "rawson-saved-homes" }));
function useHydratedSavedIds() {
	const ids = useSaved((s) => s.ids);
	const [hydrated, setHydrated] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setHydrated(true), []);
	return hydrated ? ids : [];
}
var listings = [
	{
		id: "mls-1009993",
		mlsNumber: "1009993",
		title: "Majestic Sun penthouse, Seascape",
		address: "1200 Scenic Gulf Dr, B1201",
		city: "Miramar Beach",
		state: "FL",
		zip: "32550",
		neighborhood: "Scenic Gulf",
		neighborhoodSlug: "frangista-beach",
		price: 109e4,
		beds: 3,
		baths: 3,
		sqft: 1502,
		year: 2001,
		type: "condo",
		status: "for-sale",
		featured: true,
		listingOffice: "Bastion Realty LLC",
		hero: "/images/listings/majestic-sun.jpg",
		gallery: [
			"/images/listings/majestic-sun.jpg",
			"/images/listings/edgewater.jpg",
			"/images/listings/scenic-gulf.jpg",
			"/images/listings/sandestin-beach.jpg"
		],
		blurb: "Gulf-front penthouse at Majestic Sun — 3 bedrooms, two deeded garage spaces, and the Seascape beach across Scenic Gulf Drive.",
		description: "Unit B1201 is a 3-bedroom, 3-bath penthouse at Majestic Sun in Seascape Resort. The open floor plan looks at the gulf through a private balcony; the split bedrooms give guests a door to close. Two deeded covered parking spaces come with the unit — uncommon in this building. Majestic Sun has indoor and outdoor pools, hot tubs, a fitness center, and tennis and pickleball. Seascape golf, dining, and the public beach access are across the street. Listed on Emerald Coast MLS as of August 30, 2026.",
		features: [
			"Gulf-front penthouse balcony",
			"Two deeded covered parking spaces",
			"Split-bedroom floor plan",
			"Majestic Sun / Seascape amenities",
			"Beach access across Scenic Gulf Drive"
		],
		hoa: "Majestic Sun at Seascape"
	},
	{
		id: "mls-997514",
		mlsNumber: "997514",
		title: "Majestic Sun 8th floor, gulf front",
		address: "1200 Scenic Gulf Dr, B802",
		city: "Miramar Beach",
		state: "FL",
		zip: "32550",
		neighborhood: "Scenic Gulf",
		neighborhoodSlug: "frangista-beach",
		price: 769e3,
		beds: 2,
		baths: 2,
		sqft: 1139,
		year: 2001,
		type: "condo",
		status: "for-sale",
		featured: true,
		listingOffice: "Keller Williams Realty SRB",
		hero: "/images/listings/edgewater.jpg",
		gallery: [
			"/images/listings/edgewater.jpg",
			"/images/listings/majestic-sun.jpg",
			"/images/listings/scenic-gulf.jpg",
			"/images/listings/sandestin-beach-day.jpg"
		],
		blurb: "Furnished 2-bedroom gulf-front condo on the 8th floor of Majestic Sun, with a private balcony on the water.",
		description: "B802 is a furnished 2-bedroom, 2-bath gulf-front unit at Majestic Sun. Tile throughout, granite in the kitchen, stainless appliances, and a balcony the primary bedroom also opens onto. Eighth floor — high enough for a long look down the beach, low enough that you are not living in an elevator. The building sits inside gated Seascape Resort. Listed on Emerald Coast MLS as of August 30, 2026.",
		features: [
			"Gulf-front 8th-floor balcony",
			"Furnished",
			"Granite kitchen, stainless appliances",
			"Primary suite opens to the balcony",
			"Gated Seascape Resort"
		],
		hoa: "Majestic Sun at Seascape"
	},
	{
		id: "mls-999902",
		mlsNumber: "999902",
		title: "Edgewater Beach, unit 505",
		address: "291 Scenic Gulf Dr, Unit 505",
		city: "Miramar Beach",
		state: "FL",
		zip: "32550",
		neighborhood: "Scenic Gulf",
		neighborhoodSlug: "frangista-beach",
		price: 499e3,
		beds: 1,
		baths: 1,
		sqft: 936,
		year: 1985,
		type: "condo",
		status: "for-sale",
		featured: true,
		listingOffice: "The Premier Property Group Seacrest Office",
		listingAgent: "James B. Bagby",
		hero: "/images/listings/edgewater.jpg",
		gallery: [
			"/images/listings/edgewater.jpg",
			"/images/listings/majestic-sun.jpg",
			"/images/listings/scenic-gulf.jpg",
			"/images/listings/topsl.jpg"
		],
		blurb: "One-bedroom gulf-front at Edgewater Beach Resort — a working beach building on Scenic Gulf Drive.",
		description: "Unit 505 at Edgewater Beach Resort (Phase 2) is a 1-bedroom, 1-bath, 936-square-foot gulf-front condo built in 1985. The building sits on Scenic Gulf Drive with a pool deck, lawn, and the beach beyond the dunes. This is the price band most people actually start in on this street. Listed office is The Premier Property Group; shown on Emerald Coast MLS on August 30, 2026 at $499,000.",
		features: [
			"Gulf-front Edgewater Beach Resort",
			"1 bedroom, 936 sqft",
			"Pool, lawn, and beach access",
			"Scenic Gulf Drive address",
			"Phase 2 building"
		],
		hoa: "Edgewater Beach Condo Ph 2"
	},
	{
		id: "mls-1010842",
		mlsNumber: "1010842",
		title: "Market Street Inn, The Village",
		address: "9200 Baytowne Wharf Blvd, #532",
		city: "Miramar Beach",
		state: "FL",
		zip: "32550",
		neighborhood: "Sandestin",
		neighborhoodSlug: "sandestin",
		price: 5e5,
		beds: 2,
		baths: 2,
		sqft: 1278,
		year: 2002,
		type: "condo",
		status: "for-sale",
		featured: true,
		listingOffice: "The Agency Northwest Florida Beaches",
		hero: "/images/listings/market-street.jpg",
		gallery: [
			"/images/listings/market-street.jpg",
			"/images/listings/grand-sandestin.jpg",
			"/images/listings/baytowne.jpg",
			"/images/listings/sandestin-bayside.jpg"
		],
		blurb: "5th-floor end unit at Market Street Inn — dual balconies, the pool terrace on one side and Baytowne Wharf on the other.",
		description: "A rare 5th-floor end unit at Market Street Inn in Sandestin. Two bedrooms, two baths, 1,278 square feet, sold furnished. East balcony looks at the amenity terrace and resort pool; west balcony looks down the pedestrian path into the Village of Baytowne Wharf. Short-term rental is allowed. Sandestin golf, marina, beach, and the Village are inside the gates. Listing office: The Agency Northwest Florida Beaches. Emerald Coast MLS #1010842.",
		features: [
			"End unit, dual balconies",
			"Furnished",
			"Walk to Baytowne Wharf",
			"Short-term rental allowed",
			"Sandestin resort amenities"
		],
		hoa: "Market Street Inn / Sandestin"
	},
	{
		id: "mls-1009558",
		mlsNumber: "1009558",
		title: "Bayfront, Anchorage at Sandestin",
		address: "8696 Anchorage Dr, #8696",
		city: "Miramar Beach",
		state: "FL",
		zip: "32550",
		neighborhood: "Sandestin",
		neighborhoodSlug: "sandestin",
		price: 1849e3,
		beds: 4,
		baths: 4,
		sqft: 2425,
		year: 1997,
		type: "townhome",
		status: "for-sale",
		featured: true,
		listingOffice: "Paradise Property Brokers Inc",
		hero: "/images/listings/sandestin-bayside.jpg",
		gallery: [
			"/images/listings/sandestin-bayside.jpg",
			"/images/listings/destin-bay.jpg",
			"/images/listings/grand-sandestin.jpg",
			"/images/listings/sandestin-beach.jpg"
		],
		blurb: "Renovated 4-bedroom bayfront end unit at The Anchorage — private garage, main-level living, no short-term rentals.",
		description: "8696 is an end unit at The Anchorage on Sandestin’s bayside: 4 bedrooms, 4 baths, 2,425 square feet, fully renovated, with a private garage and a walk-out fenced green space on the bay. Main-level living. The building does not allow short-term rentals. Panoramic Choctawhatchee Bay views and western sunsets. Listed by Paradise Property Brokers. Emerald Coast MLS #1009558.",
		features: [
			"Bayfront end unit",
			"Private garage",
			"Fully renovated",
			"Main-level living",
			"Non-rental building"
		],
		hoa: "The Anchorage at Sandestin"
	},
	{
		id: "mls-1008871",
		mlsNumber: "1008871",
		title: "One Beach Club Drive, TS1",
		address: "1 Beach Club Dr, TS 1",
		city: "Miramar Beach",
		state: "FL",
		zip: "32550",
		neighborhood: "Sandestin",
		neighborhoodSlug: "sandestin",
		price: 325e4,
		beds: 4,
		baths: 4.5,
		sqft: 3126,
		year: 2002,
		type: "condo",
		status: "for-sale",
		featured: true,
		listingOffice: "Listed on Emerald Coast MLS",
		hero: "/images/listings/sandestin-beach.jpg",
		gallery: [
			"/images/listings/sandestin-beach.jpg",
			"/images/listings/sandestin-beach-day.jpg",
			"/images/listings/southwinds.jpg",
			"/images/listings/grand-sandestin.jpg"
		],
		blurb: "Gulf-front penthouse at One Beach Club Drive — 4 bedrooms, 3,126 square feet, Sandestin Beachside.",
		description: "TS 1 is the penthouse at One Beach Club Drive, Sandestin’s gulf-front tower on the beach. Four bedrooms, 4.5 baths, 3,126 square feet. The building was finished in 2002. This is Beachside Sandestin: the sand is the front yard, the Village and the golf are a golf-cart ride. Emerald Coast MLS #1008871, asking $3,250,000 as of late August 2026.",
		features: [
			"Gulf-front penthouse",
			"4 bedrooms, 3,126 sqft",
			"Sandestin Beachside",
			"Resort beach, golf, and Village",
			"Covered parking"
		],
		hoa: "One Beach Club Drive"
	},
	{
		id: "mls-1008744",
		mlsNumber: "1008744",
		title: "Southwinds III, gulf front",
		address: "4642 Southwinds Dr, #4642",
		city: "Miramar Beach",
		state: "FL",
		zip: "32550",
		neighborhood: "Sandestin",
		neighborhoodSlug: "sandestin",
		price: 2099e3,
		beds: 3,
		baths: 3,
		sqft: 1975,
		year: 1999,
		type: "condo",
		status: "for-sale",
		featured: false,
		listingOffice: "Listed on Emerald Coast MLS",
		hero: "/images/listings/southwinds.jpg",
		gallery: [
			"/images/listings/southwinds.jpg",
			"/images/listings/sandestin-beach-day.jpg",
			"/images/listings/sandestin-beach.jpg",
			"/images/listings/majestic-sun.jpg"
		],
		blurb: "3-bedroom gulf-front at Southwinds III — Beachside Sandestin, sugar sand and the towers on the dune.",
		description: "Southwinds III sits on Sandestin’s gulf-front dune. Unit 4642 is 3 bedrooms, 3 baths, 1,975 square feet, built in 1999. Direct gulf exposure, resort beach, and the rest of Sandestin inside the gates. Emerald Coast MLS #1008744, $2,099,000.",
		features: [
			"Gulf-front Southwinds III",
			"3 bedrooms, 1,975 sqft",
			"Sandestin Beachside",
			"Resort beach access",
			"Gated Sandestin"
		],
		hoa: "Southwinds III"
	},
	{
		id: "mls-1010848",
		mlsNumber: "1010848",
		title: "Osprey Pointe 5401",
		address: "9000 E Heron Walk Dr, #5401",
		city: "Miramar Beach",
		state: "FL",
		zip: "32550",
		neighborhood: "Sandestin",
		neighborhoodSlug: "sandestin",
		price: 805250,
		beds: 3,
		baths: 3,
		sqft: 1570,
		year: 2020,
		type: "condo",
		status: "pending",
		featured: false,
		listingOffice: "The Agency Northwest Florida Beaches",
		hero: "/images/listings/osprey-pointe.jpg",
		gallery: [
			"/images/listings/osprey-pointe.jpg",
			"/images/listings/sandestin-bayside.jpg",
			"/images/listings/grand-sandestin.jpg",
			"/images/listings/market-street.jpg"
		],
		blurb: "2020 Sandestin bayside condo — quartz, GE Profile, private balcony. Pending; backup offers still move.",
		description: "Osprey Pointe 5401 is a 3-bedroom, 3-bath, 1,570-square-foot residence finished in 2020 on Sandestin’s bayside. Quartz, custom cabinetry, GE Profile appliances, 9-foot ceilings, private balcony, assigned covered parking. The building has a zero-entry pool, hydrotherapy spa, and fitness. HOA is reported at $1,234/month. Status: pending as of late August 2026. Listing office: The Agency Northwest Florida Beaches. MLS #1010848.",
		features: [
			"Built 2020",
			"Private balcony",
			"Assigned covered parking",
			"Zero-entry pool and spa",
			"Pending — backup offers"
		],
		hoa: "Osprey Pointe — about $1,234/month"
	},
	{
		id: "mls-1010462",
		mlsNumber: "1010462",
		title: "Players Club on the Bay",
		address: "25 Players Club, #25",
		city: "Miramar Beach",
		state: "FL",
		zip: "32550",
		neighborhood: "Sandestin",
		neighborhoodSlug: "sandestin",
		price: 965e3,
		beds: 3,
		baths: 3.5,
		sqft: 2213,
		year: 1985,
		type: "townhome",
		status: "for-sale",
		featured: false,
		listingOffice: "Listed on Emerald Coast MLS",
		hero: "/images/listings/sandestin-bayside.jpg",
		gallery: [
			"/images/listings/sandestin-bayside.jpg",
			"/images/listings/destin-bay.jpg",
			"/images/listings/osprey-pointe.jpg",
			"/images/listings/grand-sandestin.jpg"
		],
		blurb: "3-bedroom townhome in Players Club at Sandestin — 28 residences on the bay side of the resort.",
		description: "Players Club is 28 residences on Sandestin’s bayside. Unit 25 is 3 bedrooms, 3.5 baths, 2,213 square feet, built in 1985. Golf, the bay, and the rest of the resort are inside the gates. Emerald Coast MLS #1010462, $965,000.",
		features: [
			"Players Club at Sandestin",
			"3 bedrooms, 2,213 sqft",
			"28-residence community",
			"Bayside Sandestin",
			"Golf and resort amenities"
		],
		hoa: "Players Club at Sandestin"
	},
	{
		id: "mls-1005437",
		mlsNumber: "1005437",
		title: "Ridge Wood Circle, Destin",
		address: "408 Ridge Wood Cir",
		city: "Destin",
		state: "FL",
		zip: "32541",
		neighborhood: "Destin",
		neighborhoodSlug: "destin",
		price: 645e3,
		beds: 4,
		baths: 3,
		sqft: 2403,
		year: 1992,
		type: "single-family",
		status: "for-sale",
		featured: true,
		listingOffice: "Elevation Realty Inc",
		listingAgent: "Amanda S. Walker",
		hero: "/images/listings/santa-rosa.jpg",
		gallery: [
			"/images/listings/santa-rosa.jpg",
			"/images/listings/destin-bay.jpg",
			"/images/listings/gulf-pines.jpg",
			"/images/listings/gulf-pines.jpg"
		],
		blurb: "4-bedroom Destin house on Ridge Wood Circle — pool, screened porch, two-car garage, 2,403 square feet.",
		description: "A 1992 single-family house in Destin proper: 4 bedrooms, 3 baths, 2,403 square feet on 0.18 acres. In-ground pool, screened back porch, two-car garage, hardwood, vaulted ceilings, fireplace, granite and stainless in the kitchen, fenced yard, sprinklers. Harbor and the gulf are a short drive; this is a year-round house, not a tower. Listed by Elevation Realty. Emerald Coast MLS #1005437. Price on the ECAR public search August 30, 2026: $645,000.",
		features: [
			"In-ground pool",
			"Screened porch",
			"Two-car garage",
			"Fenced yard",
			"Destin residential street"
		]
	},
	{
		id: "mls-1009807",
		mlsNumber: "1009807",
		title: "New house, Gulf Pines",
		address: "274 Overlook Dr",
		city: "Miramar Beach",
		state: "FL",
		zip: "32550",
		neighborhood: "Gulf Pines",
		neighborhoodSlug: "gulf-pines",
		price: 45e5,
		beds: 6,
		baths: 8,
		sqft: 4595,
		year: 2025,
		type: "estate",
		status: "for-sale",
		featured: true,
		listingOffice: "Beach Sunsets Inc",
		hero: "/images/listings/gulf-pines.jpg",
		gallery: [
			"/images/listings/gulf-pines.jpg",
			"/images/listings/avalon.jpg",
			"/images/listings/frangista.jpg",
			"/images/listings/scenic-gulf.jpg"
		],
		blurb: "2025 Castle Construction house in Gulf Pines — 6 en-suite bedrooms, elevator, gulf views, deeded beach.",
		description: "274 Overlook Drive is a 2025 custom house by Castle Construction in Gulf Pines. Six oversized en-suite bedrooms (two primaries), 4,595 square feet, three floors with an elevator. Outdoor kitchen and living on the first floor, open living and professional kitchen on the second, family room and wet bar on the third with a gulf-view balcony. Metal roof, room for a future pool. Gulf Pines has more than 1,300 feet of private deeded beach. Listing office: Beach Sunsets Inc. Emerald Coast MLS #1009807.",
		features: [
			"2025 Castle Construction",
			"Elevator, three floors",
			"Six en-suite bedrooms",
			"Outdoor kitchen",
			"Gulf Pines deeded beach"
		]
	},
	{
		id: "mls-997931",
		mlsNumber: "997931",
		title: "Sunset Key, Inlet Beach",
		address: "33 Sunset Key Ct",
		city: "Inlet Beach",
		state: "FL",
		zip: "32461",
		neighborhood: "South Walton",
		neighborhoodSlug: "south-walton",
		price: 829e3,
		beds: 4,
		baths: 4,
		sqft: 2092,
		year: 2021,
		type: "single-family",
		status: "for-sale",
		featured: false,
		listingOffice: "Scenic Sotheby's International Realty",
		listingAgent: "Craig Baranowski",
		hero: "/images/listings/thirty-a.jpg",
		gallery: [
			"/images/listings/thirty-a.jpg",
			"/images/listings/srb-cottage.jpg",
			"/images/listings/santa-rosa.jpg",
			"/images/listings/frangista.jpg"
		],
		blurb: "2021 4-bedroom cottage at Sunset Key in Inlet Beach — east 30A, listed by Scenic Sotheby’s.",
		description: "33 Sunset Key Court is a 2021 single-family house in Inlet Beach: 4 bedrooms, 4 baths, 2,092 square feet. Sunset Key is a small cottage street on the east end of 30A, a short run to the gulf and Rosemary. Listed by Scenic Sotheby’s International Realty. Shown on the Emerald Coast Association of REALTORS® public search August 30, 2026 at $829,000. MLS #997931.",
		features: [
			"Built 2021",
			"4 bedrooms, 2,092 sqft",
			"Sunset Key, Inlet Beach",
			"East 30A",
			"Near Rosemary Beach"
		]
	},
	{
		id: "mls-989854",
		mlsNumber: "989854",
		title: "Cottage on 1st Street",
		address: "14 1st St",
		city: "Santa Rosa Beach",
		state: "FL",
		zip: "32459",
		neighborhood: "South Walton",
		neighborhoodSlug: "south-walton",
		price: 349e3,
		beds: 3,
		baths: 2,
		sqft: 1378,
		year: 2019,
		type: "single-family",
		status: "for-sale",
		featured: false,
		listingOffice: "Beycome of Florida LLC",
		listingAgent: "Steve Koleno",
		hero: "/images/listings/srb-cottage.jpg",
		gallery: [
			"/images/listings/srb-cottage.jpg",
			"/images/listings/thirty-a.jpg",
			"/images/listings/santa-rosa.jpg",
			"/images/listings/gulf-pines.jpg"
		],
		blurb: "2019 3-bedroom cottage in Santa Rosa Beach — 1,378 square feet, no HOA, a 30A address without a resort fee.",
		description: "14 1st Street is a 2019 house in Santa Rosa Beach: 3 bedrooms, 2 baths, 1,378 square feet on about 6,100 square feet of lot. Open living, kitchen island, no recorded-project HOA. East of Miramar Beach, south Walton, a bicycle or short drive to 30A. Listed by Beycome of Florida. Price on the ECAR public search August 30, 2026: $349,000. MLS #989854.",
		features: [
			"Built 2019",
			"No recorded-project HOA",
			"Open kitchen and living",
			"Santa Rosa Beach",
			"Short drive to 30A"
		]
	},
	{
		id: "mls-985877",
		mlsNumber: "985877",
		title: "Ridgewalk, Santa Rosa Beach",
		address: "429 Ridgewalk Cir",
		city: "Santa Rosa Beach",
		state: "FL",
		zip: "32459",
		neighborhood: "South Walton",
		neighborhoodSlug: "south-walton",
		price: 1359e3,
		beds: 3,
		baths: 3,
		sqft: 2356,
		year: 2021,
		type: "single-family",
		status: "for-sale",
		featured: false,
		listingOffice: "Epique Realty Inc",
		listingAgent: "Kelly L. Webb",
		hero: "/images/listings/santa-rosa.jpg",
		gallery: [
			"/images/listings/santa-rosa.jpg",
			"/images/listings/thirty-a.jpg",
			"/images/listings/frangista.jpg",
			"/images/listings/srb-cottage.jpg"
		],
		blurb: "2021 3-bedroom in Ridgewalk — 2,356 square feet, Santa Rosa Beach, listed with an open house on the ECAR feed.",
		description: "429 Ridgewalk Circle is a 2021 house in Santa Rosa Beach: 3 bedrooms, 3 baths, 2,356 square feet on 0.11 acres. Newer South Walton construction, a short drive to 30A and Grayton. Listing office: Epique Realty. Shown as active with an open house on the Emerald Coast MLS public search August 30, 2026 at $1,359,000. MLS #985877.",
		features: [
			"Built 2021",
			"2,356 sqft",
			"Ridgewalk, Santa Rosa Beach",
			"South Walton",
			"Open house scheduled"
		]
	},
	{
		id: "mls-1010140",
		mlsNumber: "1010140",
		title: "Blue Mountain Beach lot and house",
		address: "113 Gulf Point Rd",
		city: "Santa Rosa Beach",
		state: "FL",
		zip: "32459",
		neighborhood: "South Walton",
		neighborhoodSlug: "south-walton",
		price: 1499e3,
		beds: 3,
		baths: 3.5,
		sqft: 1199,
		year: 1978,
		type: "single-family",
		status: "for-sale",
		featured: false,
		listingOffice: "Somers & Company",
		listingAgent: "John Paul Somers",
		hero: "/images/listings/thirty-a.jpg",
		gallery: [
			"/images/listings/thirty-a.jpg",
			"/images/listings/srb-cottage.jpg",
			"/images/listings/frangista.jpg",
			"/images/listings/scenic-gulf.jpg"
		],
		blurb: "1978 Blue Mountain Beach house on a 75-by-150 lot, about 500 feet from neighborhood beach access on 30A.",
		description: "113 Gulf Point Road is a 1978 beach house in historic Blue Mountain Beach: 3 bedrooms, 3.5 baths, 1,199 square feet on a 75-by-150-foot lot (about 0.26 acres). Neighborhood beach access is roughly 500 feet. Gulf and lake views from the property. Showings by appointment on or after September 3, 2026. Listing office: Somers & Company. Emerald Coast MLS #1010140, $1,499,000.",
		features: [
			"75 × 150 lot in Blue Mountain Beach",
			"About 500 ft to beach access",
			"1978 beach house",
			"Gulf and lake views",
			"Showings from September 3, 2026"
		]
	}
];
function getListing(id) {
	return listings.find((item) => item.id === id);
}
function getFeaturedListings() {
	return [
		"mls-1009993",
		"mls-1009558",
		"mls-1005437",
		"mls-1009807",
		"mls-1010842",
		"mls-1008871",
		"mls-999902"
	].map((id) => getListing(id)).filter((item) => Boolean(item));
}
function getRelatedListings(id, limit = 3) {
	const current = getListing(id);
	const rest = listings.filter((item) => item.id !== id);
	if (!current) return rest.slice(0, limit);
	return [...rest].sort((a, b) => {
		const aMatch = a.neighborhoodSlug === current.neighborhoodSlug ? 1 : 0;
		return (b.neighborhoodSlug === current.neighborhoodSlug ? 1 : 0) - aMatch;
	}).slice(0, limit);
}
var propertyTypes = [
	{
		value: "all",
		label: "All types"
	},
	{
		value: "condo",
		label: "Condo"
	},
	{
		value: "single-family",
		label: "Single family"
	},
	{
		value: "townhome",
		label: "Townhome"
	},
	{
		value: "estate",
		label: "Estate"
	}
];
var statusLabels = {
	"for-sale": "For sale",
	pending: "Pending",
	"coming-soon": "Coming soon"
};
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/neighborhoods-D87j2Pw-.js
var neighborhoods = [
	{
		slug: "sandestin",
		name: "Sandestin",
		region: "Miramar Beach",
		image: "/images/neighborhoods/sandestin.jpg",
		summary: "A 2,400-acre resort with gulf, bay, and lake addresses — plus The Village of Baytowne Wharf.",
		body: "Sandestin is its own town inside Miramar Beach. Beachside delivers gulf-front condominiums and houses; Bayside is quieter water and private docks on Choctawhatchee Bay; Lakeside is villas and single-family around still water; The Village is walkable dining and events. Buyers come for amenities they do not have to leave — golf, marina, beach, and a main street — and for a rental market that stays busy most of the year.",
		suits: "Second-home owners who want resort services, and primary residents who like a lock-and-leave address.",
		priceNote: "Condos often start in the mid-hundreds; gulf-front and custom homes run well into the millions.",
		highlights: [
			"Gulf, bay, and lake waterfront in one gated resort",
			"The Village of Baytowne Wharf",
			"Golf, marina, and tennis on site",
			"Strong short-term rental demand"
		]
	},
	{
		slug: "frangista-beach",
		name: "Frangista Beach",
		region: "Scenic Gulf Drive",
		image: "/images/neighborhoods/frangista.jpg",
		summary: "Mediterranean and coastal houses along Scenic Gulf Drive, with the sugar sand a few steps from the porch.",
		body: "Frangista sits on the quiet stretch of Scenic Gulf Drive between the outlets and Destin. Architecture leans Mediterranean — stucco, tile roofs, courtyards — mixed with newer gulf-front contemporaries. It is not a high-rise corridor. Lots are deeper, houses are larger, and the beach in front of the neighborhood is the reason people pay for it. Silver Sands and Destin Commons are a short drive; the gulf is a walk.",
		suits: "Buyers who want a true beach house, not a tower, and are ready for gulf-front pricing.",
		priceNote: "Gulf-front and gulf-view homes typically trade from the mid-seven figures upward.",
		highlights: [
			"Direct gulf access from a residential street",
			"Larger lots than the condo corridor",
			"Near Silver Sands and Destin Commons",
			"Strong architectural character"
		]
	},
	{
		slug: "gulf-pines",
		name: "Gulf Pines",
		region: "Miramar Beach",
		image: "/images/neighborhoods/gulf-pines.jpg",
		summary: "A pine-shaded neighborhood of cottages and family houses on large lots, with beach access and almost no bustle.",
		body: "Gulf Pines is what many people picture when they say they want to live at the beach without living on the strip. Slash pines, crushed-shell drives, and houses that sit back from the road. The gulf is close; the crowds are not. Inventory runs from modest cottages to larger family homes, which makes it one of the more livable year-round pockets in Miramar Beach.",
		suits: "Primary residents and quiet second-home owners who want trees and a little space.",
		priceNote: "Typically the high six figures to the low seven, depending on lot and renovation.",
		highlights: [
			"Mature canopy and larger lots",
			"Neighborhood beach access",
			"Mix of cottages and family homes",
			"Quieter than Scenic 98"
		]
	},
	{
		slug: "avalon-beach-estates",
		name: "Avalon Beach Estates",
		region: "Miramar Beach",
		image: "/images/neighborhoods/avalon.jpg",
		summary: "A mix of Florida beach houses and contemporary builds with private beach facilities, a pool, tennis, and a clubhouse.",
		body: "Avalon Beach Estates sits between the gulf and the more commercial stretch of Highway 98. It is a proper neighborhood — streets, yards, a clubhouse — used by both full-time residents and vacation owners. Many homes look at the water or sit a short walk from the private beach. Architecture ranges from classic low-country porches to newer glass-and-stucco contemporaries.",
		suits: "Households who want amenities and neighbors, without a high-rise HOA.",
		priceNote: "Family homes often start around a million; gulf-front estates are several times that.",
		highlights: [
			"Private beach, pool, tennis, clubhouse",
			"Primary residences and vacation homes",
			"Gulf views on select streets",
			"Community rather than a tower"
		]
	},
	{
		slug: "destin",
		name: "Destin",
		region: "Harbor & East Pass",
		image: "/images/listings/destin-bay.jpg",
		summary: "Harbor, East Pass, and Choctawhatchee Bay — fishing culture, restaurants, and houses with actual boat water.",
		body: "Destin is the working water next door to Miramar Beach. The harbor and East Pass are why the town exists: charter boats, marinas, and bay-front streets where a dock is as valuable as a gulf view. Buyers here are often splitting time between a boat and a beach. Crystal Beach and Holiday Isle feel residential; the harbor is livelier. We regularly represent Destin purchases for clients who start their search in Miramar Beach and realize they want to be on the bay.",
		suits: "Boating households, harbor-view buyers, and anyone who wants Destin restaurants in walking or short-drive range.",
		priceNote: "Bay and canal homes vary widely; docks and pass access command a premium.",
		highlights: [
			"Choctawhatchee Bay and East Pass",
			"Private docks and boat lifts",
			"Harbor dining and marina life",
			"Minutes from Miramar Beach sand"
		]
	},
	{
		slug: "south-walton",
		name: "Santa Rosa Beach & 30A",
		region: "South Walton",
		image: "/images/listings/thirty-a.jpg",
		summary: "Scenic Highway 30A — Grayton, WaterColor, Seagrove, and the quieter residential streets behind the gulf.",
		body: "South Walton starts just east of Miramar Beach and runs through Santa Rosa Beach along 30A. It is a different product: planned communities, coastal cottages, dune lakes, and a pedestrian beach culture that buyers specifically ask for by name. We work this corridor for clients who want 30A but still like the practicality of Miramar Beach — Grand Boulevard, the airport, and a slightly less fevered price per square foot on some streets.",
		suits: "Buyers chasing 30A character, dune-lake lots, or a cottage they can actually bicycle from.",
		priceNote: "30A pricing is among the highest on the Emerald Coast; inland Santa Rosa Beach can be more approachable.",
		highlights: [
			"Scenic Highway 30A and the dune lakes",
			"Grayton, Seagrove, and Santa Rosa Beach",
			"Cottage architecture and planned communities",
			"A short drive from the Grand Boulevard office"
		]
	}
];
function getNeighborhood(slug) {
	return neighborhoods.find((item) => item.slug === slug);
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-BEmcG9ub.js
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: error.message || "An unexpected error occurred. Try reloading the page."
			})
		]
	});
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-sans text-sm font-medium transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gulf focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-ink text-foam hover:bg-ink-soft",
			gulf: "bg-gulf text-foam hover:bg-gulf-light",
			outline: "border border-line bg-transparent text-ink hover:border-ink hover:bg-paper-deep",
			ghost: "text-ink hover:bg-paper-deep",
			foam: "bg-foam text-ink hover:bg-paper",
			link: "rounded-none text-gulf underline-offset-4 hover:underline"
		},
		size: {
			default: "h-11 px-5",
			sm: "h-9 px-3 text-xs",
			lg: "h-12 px-7 text-base",
			icon: "size-11"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Button({ className, variant, size, asChild = false, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		...props
	});
}
function NotFound() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-svh flex-col items-center justify-center gap-5 px-6 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium uppercase tracking-widest text-gulf",
				children: "404"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl font-medium text-ink md:text-5xl",
				children: "That page has moved."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-muted",
				children: "The listing or page you were looking for is not here. Browse current Emerald Coast homes, or call the office."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/listings",
						children: "View listings"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						children: "Back home"
					})
				})]
			})
		]
	});
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	if (typeof window === "undefined") return () => {};
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	const parentOrigin = resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		if (envelope.data.type === "hello") {
			if (!HelloSchema.safeParse(event.data).success) return;
			announce();
			return;
		}
		if (envelope.data.type === "navigate") {
			const parsed = NavigateSchema.safeParse(event.data);
			if (!parsed.success) return;
			navigate(parsed.data.path);
			queueMicrotask(reportLocation);
			return;
		}
		if (envelope.data.type === "history") {
			const parsed = HistorySchema.safeParse(event.data);
			if (!parsed.success) return;
			if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
			window.history.go(parsed.data.delta);
		}
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
function EqualHousingMark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 48 48",
		className: cn("size-10", className),
		"aria-label": "Equal Housing Opportunity",
		role: "img",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M4 22.5 24 6l20 16.5V42H4V22.5Zm4 2.2V38h32V24.7L24 10.8 8 24.7Z"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M16 26h16v2.4H16V26Zm0 6h16v2.4H16V32Z"
		})]
	});
}
function Logo({ tone = "ink", className }) {
	const mark = tone === "foam" ? "border-foam text-foam" : "border-ink text-ink";
	const word = tone === "foam" ? "text-foam" : "text-ink";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/",
		className: cn("flex items-center gap-3 no-underline", className),
		"aria-label": "Rawson Realty home",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: cn("flex size-10 items-center justify-center border font-display text-lg font-medium leading-none", mark),
			children: "R"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: cn("flex flex-col leading-none", word),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-display text-lg font-medium tracking-tight",
				children: "Rawson"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs font-medium uppercase tracking-widest",
				children: "Realty"
			})]
		})]
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "border-t border-line bg-ink text-foam",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-4 md:px-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { tone: "foam" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-5 max-w-md text-sm leading-relaxed text-foam/70",
						children: [
							"Family owned and operated brokerage on Grand Boulevard in Miramar Beach. Jessie Rawson represents buyers and sellers across the Emerald Coast — gulf-front, Sandestin, Destin, and 30A. Member access to ",
							site.mls.name,
							" through the ",
							site.mls.association,
							"."
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-widest text-foam/50",
						children: "Visit"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm leading-relaxed",
						children: [
							site.address.line1,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							site.address.city,
							", ",
							site.address.state,
							" ",
							site.address.zip,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: site.address.maps,
								className: "mt-2 inline-block text-foam/70 underline-offset-4 hover:underline",
								children: "Map"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: site.phoneHref,
							className: "hover:opacity-80",
							children: site.phone
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-foam/70",
						children: site.hours
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-widest text-foam/50",
					children: "Explore"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-3 space-y-2 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/listings",
							className: "hover:opacity-80",
							children: "Listings"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/neighborhoods",
							className: "hover:opacity-80",
							children: "Neighborhoods"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/buy",
							className: "hover:opacity-80",
							children: "Buy"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/sell",
							className: "hover:opacity-80",
							children: "Sell"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/about",
							className: "hover:opacity-80",
							children: "About"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							className: "hover:opacity-80",
							children: "Contact"
						}) })
					]
				})] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-foam/10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 text-xs leading-relaxed text-foam/55 md:flex-row md:items-end md:justify-between md:px-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "max-w-2xl",
					children: [
						site.legalName,
						" is a licensed Florida real estate brokerage.",
						" ",
						site.mls.disclaimer
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EqualHousingMark, { className: "shrink-0 text-foam/70" })]
			})
		})]
	});
}
var nav = [
	{
		to: "/listings",
		label: "Listings"
	},
	{
		to: "/neighborhoods",
		label: "Neighborhoods"
	},
	{
		to: "/buy",
		label: "Buy"
	},
	{
		to: "/sell",
		label: "Sell"
	},
	{
		to: "/about",
		label: "About"
	}
];
function SiteHeader() {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [open, setOpen] = (0, import_react.useState)(false);
	const savedCount = useHydratedSavedIds().length;
	const invert = pathname === "/" && !scrolled && !open;
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 24);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	(0, import_react.useEffect)(() => {
		setOpen(false);
	}, [pathname]);
	(0, import_react.useEffect)(() => {
		document.body.style.overflow = open ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: cn("sticky top-0 z-40 transition-colors duration-200", invert ? "border-b border-foam/15 bg-transparent text-foam" : "border-b border-line bg-paper text-ink"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:h-18 md:px-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { tone: invert ? "foam" : "ink" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden items-center gap-7 lg:flex",
					"aria-label": "Primary",
					children: nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: item.to,
						className: cn("text-sm tracking-wide transition-opacity duration-150 hover:opacity-70", pathname.startsWith(item.to) ? "opacity-100" : "opacity-80"),
						children: item.label
					}, item.to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/saved",
							className: cn("relative flex size-11 items-center justify-center rounded-md transition-colors", invert ? "hover:bg-foam/10" : "hover:bg-paper-deep"),
							"aria-label": "Saved homes",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "size-4" }), savedCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-1.5 right-1.5 size-1.5 rounded-full bg-gulf" }) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: invert ? "foam" : "default",
							size: "sm",
							className: "hidden md:inline-flex",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: site.phoneHref,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-3.5" }), site.phone]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: invert ? "outline" : "gulf",
							size: "sm",
							className: "hidden sm:inline-flex",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/contact",
								className: invert ? "border-foam/40 text-foam hover:border-foam hover:bg-foam/10" : void 0,
								children: "Contact"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: cn("flex size-11 items-center justify-center rounded-md lg:hidden", invert ? "text-foam" : "text-ink"),
							"aria-expanded": open,
							"aria-label": open ? "Close menu" : "Open menu",
							onClick: () => setOpen((value) => !value),
							children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
						})
					]
				})
			]
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 top-16 z-40 bg-paper text-ink lg:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "flex flex-col px-5 py-8",
				"aria-label": "Mobile",
				children: [
					nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: item.to,
						className: "flex min-h-14 items-center border-b border-line font-display text-3xl",
						children: item.label
					}, item.to)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/contact",
						className: "flex min-h-14 items-center border-b border-line font-display text-3xl",
						children: "Contact"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: site.phoneHref,
						className: "mt-8 flex min-h-11 items-center justify-center rounded-md bg-ink text-foam",
						children: ["Call ", site.phone]
					})
				]
			})
		}) : null]
	});
}
var styles_default = "/assets/styles-B42-gKKu.css";
var APP_NAME = site.legalName;
var Route$10 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: `${APP_NAME} | Miramar Beach, Florida` },
			{
				name: "description",
				content: site.description
			},
			{
				name: "theme-color",
				content: "#1C2A32"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: RootDocument
});
function RootDocument() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "min-h-screen bg-paper font-sans text-ink antialiased",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthProvider, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#main",
						className: "sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-foam focus:px-4 focus:py-2",
						children: "Skip to content"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
						position: "bottom-right",
						toastOptions: { className: "!bg-ink !text-foam !border-ink-soft !font-sans !rounded-md" }
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
					type: "application/ld+json",
					dangerouslySetInnerHTML: { __html: JSON.stringify(jsonLd) }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
			]
		})]
	});
}
var $$splitComponentImporter$9 = () => import("./routes-BtpJLrQj.mjs");
var Route$9 = createFileRoute("/")({
	component: lazyRouteComponent($$splitComponentImporter$9, "component"),
	head: () => ({ meta: [{ title: `${site.legalName} | Miramar Beach, Florida` }, {
		name: "description",
		content: site.description
	}] })
});
var $$splitComponentImporter$8 = () => import("./about-By82NYl3.mjs");
var Route$8 = createFileRoute("/about")({
	component: lazyRouteComponent($$splitComponentImporter$8, "component"),
	head: () => ({ meta: [{ title: `About | ${site.legalName}` }, {
		name: "description",
		content: `Meet ${site.legalName}, the family owned and operated Miramar Beach brokerage led by ${site.broker}.`
	}] })
});
var $$splitComponentImporter$7 = () => import("./buy-E7wxc4HQ.mjs");
var Route$7 = createFileRoute("/buy")({
	component: lazyRouteComponent($$splitComponentImporter$7, "component"),
	head: () => ({ meta: [{ title: `Buy | ${site.legalName}` }, {
		name: "description",
		content: "Buy a home on the Emerald Coast with Rawson Realty — Miramar Beach, Destin, Sandestin, and 30A."
	}] })
});
var $$splitComponentImporter$6 = () => import("./contact-D0WoV3-Q.mjs");
var Route$6 = createFileRoute("/contact")({
	component: lazyRouteComponent($$splitComponentImporter$6, "component"),
	head: () => ({ meta: [{ title: `Contact | ${site.legalName}` }, {
		name: "description",
		content: `Contact ${site.legalName} at ${site.address.line1}, ${site.address.city}, ${site.address.state}. ${site.phone}.`
	}] })
});
var $$splitComponentImporter$5 = () => import("./saved-Ae0CD5ba.mjs");
var Route$5 = createFileRoute("/saved")({
	component: lazyRouteComponent($$splitComponentImporter$5, "component"),
	head: () => ({ meta: [{ title: `Saved homes | ${site.legalName}` }] })
});
var $$splitComponentImporter$4 = () => import("./sell-BQp3qLFD.mjs");
var Route$4 = createFileRoute("/sell")({
	component: lazyRouteComponent($$splitComponentImporter$4, "component"),
	head: () => ({ meta: [{ title: `Sell | ${site.legalName}` }, {
		name: "description",
		content: `List your Miramar Beach or Emerald Coast home with ${site.legalName}. Family owned and operated, boutique marketing, direct broker access.`
	}] })
});
var $$splitComponentImporter$3 = () => import("./listings-2Hfzn3-y.mjs");
var Route$3 = createFileRoute("/listings/")({
	validateSearch: (search) => ({
		q: typeof search.q === "string" ? search.q : void 0,
		neighborhood: typeof search.neighborhood === "string" ? search.neighborhood : void 0,
		type: search.type === "condo" || search.type === "single-family" || search.type === "townhome" || search.type === "estate" || search.type === "all" ? search.type : void 0,
		beds: typeof search.beds === "number" ? search.beds : Number(search.beds) || void 0
	}),
	component: lazyRouteComponent($$splitComponentImporter$3, "component"),
	head: () => ({ meta: [{ title: `Listings | ${site.legalName}` }, {
		name: "description",
		content: `Current ${site.mls.name} listings in Miramar Beach, Destin, Sandestin, and 30A. Search the live Emerald Coast Association of REALTORS® inventory with ${site.legalName}.`
	}] })
});
var $$splitComponentImporter$2 = () => import("../_id-BCEJhMya.mjs");
var Route$2 = createFileRoute("/listings/$id")({
	component: lazyRouteComponent($$splitComponentImporter$2, "component"),
	head: ({ params }) => {
		const listing = getListing(params.id);
		return { meta: [{ title: listing ? `${listing.address} | ${site.legalName}` : `Listing | ${site.legalName}` }, {
			name: "description",
			content: listing?.blurb ?? site.description
		}] };
	}
});
var $$splitComponentImporter$1 = () => import("./neighborhoods-D7XgJHxB.mjs");
var Route$1 = createFileRoute("/neighborhoods/")({
	component: lazyRouteComponent($$splitComponentImporter$1, "component"),
	head: () => ({ meta: [{ title: `Neighborhoods | ${site.legalName}` }, {
		name: "description",
		content: "Guides to Sandestin, Frangista Beach, Gulf Pines, Avalon Beach Estates, Destin, and 30A — from Rawson Realty in Miramar Beach."
	}] })
});
var $$splitComponentImporter = () => import("../_slug-Cs5xIY6I.mjs");
var Route = createFileRoute("/neighborhoods/$slug")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	head: ({ params }) => {
		const place = getNeighborhood(params.slug);
		return { meta: [{ title: place ? `${place.name} | ${site.legalName}` : `Neighborhood | ${site.legalName}` }, {
			name: "description",
			content: place?.summary ?? site.description
		}] };
	}
});
var IndexRoute = Route$9.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$10
});
var AboutRoute = Route$8.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$10
});
var BuyRoute = Route$7.update({
	id: "/buy",
	path: "/buy",
	getParentRoute: () => Route$10
});
var ContactRoute = Route$6.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$10
});
var SavedRoute = Route$5.update({
	id: "/saved",
	path: "/saved",
	getParentRoute: () => Route$10
});
var SellRoute = Route$4.update({
	id: "/sell",
	path: "/sell",
	getParentRoute: () => Route$10
});
var ListingsIndexRoute = Route$3.update({
	id: "/listings/",
	path: "/listings/",
	getParentRoute: () => Route$10
});
var ListingsIdRoute = Route$2.update({
	id: "/listings/$id",
	path: "/listings/$id",
	getParentRoute: () => Route$10
});
var NeighborhoodsIndexRoute = Route$1.update({
	id: "/neighborhoods/",
	path: "/neighborhoods/",
	getParentRoute: () => Route$10
});
var rootRouteChildren = {
	IndexRoute,
	AboutRoute,
	BuyRoute,
	ContactRoute,
	SavedRoute,
	SellRoute,
	ListingsIdRoute,
	NeighborhoodsSlugRoute: Route.update({
		id: "/neighborhoods/$slug",
		path: "/neighborhoods/$slug",
		getParentRoute: () => Route$10
	}),
	ListingsIndexRoute,
	NeighborhoodsIndexRoute
};
var routeTree = Route$10._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		defaultErrorComponent: AppErrorComponent,
		defaultNotFoundComponent: NotFound
	});
}
//#endregion
export { site as _, EqualHousingMark as a, neighborhoods as c, getRelatedListings as d, listings as f, useSaved as g, useHydratedSavedIds as h, Route$3 as i, getFeaturedListings as l, statusLabels as m, Route as n, Button as o, propertyTypes as p, Route$2 as r, getNeighborhood as s, router_exports as t, getListing as u, cn as v };
