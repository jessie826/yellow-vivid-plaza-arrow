import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { f as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { _ as site, c as neighborhoods, f as listings, i as Route$3, o as Button, p as propertyTypes } from "./router-BEmcG9ub.mjs";
import { n as ListingCard } from "./listing-card-BOXxvqCg.mjs";
import { t as MlsDisclaimer } from "./mls-disclaimer-Bz98FUeX.mjs";
import { t as PageHero } from "./page-hero-DQw70YtN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/listings-2Hfzn3-y.js
var import_jsx_runtime = require_jsx_runtime();
function ListingsPage() {
	const search = Route$3.useSearch();
	const navigate = Route$3.useNavigate();
	const filtered = listings.filter((listing) => {
		if (search.neighborhood && listing.neighborhoodSlug !== search.neighborhood) return false;
		if (search.type && search.type !== "all" && listing.type !== search.type) return false;
		if (search.beds && listing.beds < search.beds) return false;
		if (search.q) {
			if (!`${listing.title} ${listing.address} ${listing.city} ${listing.neighborhood} ${listing.mlsNumber} ${listing.listingOffice}`.toLowerCase().includes(search.q.toLowerCase())) return false;
		}
		return true;
	});
	function patch(next) {
		navigate({ search: (prev) => {
			const merged = {
				...prev,
				...next
			};
			if (!merged.q) delete merged.q;
			if (!merged.neighborhood) delete merged.neighborhood;
			if (!merged.type || merged.type === "all") delete merged.type;
			if (!merged.beds) delete merged.beds;
			return merged;
		} });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: `${site.mls.shortName} · ${site.mls.updated}`,
			title: "Homes on the Emerald Coast MLS.",
			lede: `Real addresses, prices, and MLS® numbers from the ${site.mls.association} public search. This is a working selection — search the full live inventory anytime.`,
			image: "/images/listings/majestic-sun.jpg"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-5 py-12 md:px-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-8 flex flex-col gap-4 rounded-xl border border-line bg-foam p-5 md:flex-row md:items-center md:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium uppercase tracking-widest text-gulf",
							children: site.mls.association
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 font-display text-2xl",
							children: [
								"Search every active ",
								site.mls.shortName,
								" listing."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 max-w-xl text-sm text-muted",
							children: [
								"The homes below are current MLS records as of ",
								site.mls.updated,
								". The full Okaloosa and Walton inventory lives on the association search."
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: site.mls.searchUrl,
							target: "_blank",
							rel: "noreferrer",
							children: ["Open live MLS search", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4" })]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "grid gap-3 rounded-xl border border-line bg-foam p-4 md:grid-cols-4",
					onSubmit: (event) => event.preventDefault(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: "Search"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: search.q ?? "",
								onChange: (event) => patch({ q: event.target.value || void 0 }),
								placeholder: "Address, MLS® #, or area",
								className: "h-11 w-full rounded-md border border-line bg-paper px-3 text-sm"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: "Neighborhood"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: search.neighborhood ?? "",
								onChange: (event) => patch({ neighborhood: event.target.value || void 0 }),
								className: "h-11 w-full rounded-md border border-line bg-paper px-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "All neighborhoods"
								}), neighborhoods.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: item.slug,
									children: item.name
								}, item.slug))]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: "Type"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: search.type ?? "all",
								onChange: (event) => patch({ type: event.target.value }),
								className: "h-11 w-full rounded-md border border-line bg-paper px-3 text-sm",
								children: propertyTypes.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: item.value,
									children: item.label
								}, item.value))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: "Minimum bedrooms"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: search.beds ?? "",
								onChange: (event) => patch({ beds: event.target.value ? Number(event.target.value) : void 0 }),
								className: "h-11 w-full rounded-md border border-line bg-paper px-3 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "Any beds"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "2",
										children: "2+"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "3",
										children: "3+"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "4",
										children: "4+"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "5",
										children: "5+"
									})
								]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-6 text-sm text-muted",
					children: [
						filtered.length,
						" ",
						filtered.length === 1 ? "home" : "homes"
					]
				}),
				filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 rounded-xl border border-line bg-foam p-10 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl",
							children: "No homes match those filters."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm text-muted",
							children: [
								"Clear the search, or open the live ",
								site.mls.shortName,
								" feed and we will write on what you find."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "mt-5 h-11 rounded-md bg-ink px-5 text-sm text-foam",
							onClick: () => void navigate({ search: {} }),
							children: "Reset filters"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3",
					children: filtered.map((listing) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingCard, { listing }, listing.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MlsDisclaimer, { className: "mt-12" })
			]
		})]
	});
}
//#endregion
export { ListingsPage as component };
