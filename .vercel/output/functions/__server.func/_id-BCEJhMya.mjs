import { i as __toESM } from "./_runtime.mjs";
import { n as require_react } from "./_libs/@radix-ui/react-compose-refs+[...].mjs";
import { B as notFound, x as require_jsx_runtime, y as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { a as Maximize, d as Bath, f as ArrowUpRight, u as BedDouble } from "./_libs/lucide-react.mjs";
import { _ as site, d as getRelatedListings, m as statusLabels, r as Route$2, u as getListing, v as cn } from "./_ssr/router-BEmcG9ub.mjs";
import { t as InquiryForm } from "./_ssr/inquiry-form-CTkbzebB.mjs";
import { a as formatPrice, i as formatNumber, n as ListingCard, r as SaveButton, t as Badge } from "./_ssr/listing-card-BOXxvqCg.mjs";
import { t as MlsDisclaimer } from "./_ssr/mls-disclaimer-Bz98FUeX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_id-BCEJhMya.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ListingDetailPage() {
	const { id } = Route$2.useParams();
	const listing = getListing(id);
	const [active, setActive] = (0, import_react.useState)(0);
	if (!listing) throw notFound();
	const related = getRelatedListings(listing.id);
	const photo = listing.gallery[active] ?? listing.hero;
	const maps = `https://maps.google.com/?q=${encodeURIComponent(`${listing.address}, ${listing.city}, ${listing.state} ${listing.zip}`)}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-5 py-8 md:px-10 md:py-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs uppercase tracking-widest text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/listings",
							className: "hover:text-gulf",
							children: "Listings"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mx-2",
							children: "/"
						}),
						listing.neighborhood
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-4xl font-medium md:text-5xl",
							children: listing.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-muted",
							children: [
								listing.address,
								", ",
								listing.city,
								", ",
								listing.state,
								" ",
								listing.zip
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-xs uppercase tracking-widest text-muted",
							children: [
								"MLS® ",
								listing.mlsNumber,
								" · ",
								listing.listingOffice,
								listing.listingAgent ? ` · ${listing.listingAgent}` : ""
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-3xl md:text-4xl",
						children: formatPrice(listing.price)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mt-8 overflow-hidden rounded-xl bg-paper-deep",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: photo,
							alt: listing.title,
							className: "aspect-wide w-full object-cover md:aspect-photo"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: listing.status === "for-sale" ? "gulf" : "foam",
							className: "absolute top-4 left-4",
							children: statusLabels[listing.status]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SaveButton, {
							id: listing.id,
							className: "absolute top-4 right-4"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 grid grid-cols-4 gap-2",
					children: listing.gallery.map((src, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setActive(index),
						className: cn("overflow-hidden rounded-md border", index === active ? "border-ink" : "border-transparent"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src,
							alt: "",
							className: "aspect-photo w-full object-cover"
						})
					}, src + index))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 grid gap-12 lg:grid-cols-[1.4fr_0.8fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "flex flex-wrap gap-6 border-y border-line py-5 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BedDouble, { className: "size-4 text-gulf" }),
										listing.beds,
										" bedrooms"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bath, { className: "size-4 text-gulf" }),
										listing.baths,
										" baths"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize, { className: "size-4 text-gulf" }),
										formatNumber(listing.sqft),
										" sqft · built ",
										listing.year
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-8 text-lg leading-relaxed text-ink-soft",
							children: listing.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-10 font-display text-3xl",
							children: "Features"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 grid gap-2 sm:grid-cols-2",
							children: listing.features.map((feature) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "border-b border-line py-3 text-sm text-ink-soft",
								children: feature
							}, feature))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-6 text-sm text-muted",
							children: [
								listing.hoa ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["HOA: ", listing.hoa] }) : null,
								listing.taxes ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: listing.taxes }) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: maps,
									className: "inline-flex items-center gap-1 text-gulf hover:underline",
									children: ["Open in Maps", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-3.5" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: site.mls.searchUrl,
									target: "_blank",
									rel: "noreferrer",
									className: "inline-flex items-center gap-1 text-gulf hover:underline",
									children: [
										"Search live ",
										site.mls.shortName,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-3.5" })
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MlsDisclaimer, { className: "mt-10" })
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "h-fit rounded-xl border border-line bg-foam p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs uppercase tracking-widest text-muted",
								children: "Request this home"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-display text-2xl",
								children: "Ask the brokerage"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-sm text-muted",
								children: [
									"Direct to ",
									site.broker,
									". Or call",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: site.phoneHref,
										className: "text-gulf",
										children: site.phone
									}),
									"."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InquiryForm, {
								listing: listing.address,
								defaultIntent: "showing",
								className: "mt-6"
							})
						]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-5 pb-20 md:px-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl",
				children: "Nearby on the coast"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-8 sm:grid-cols-3",
				children: related.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingCard, { listing: item }, item.id))
			})]
		})]
	});
}
//#endregion
export { ListingDetailPage as component };
