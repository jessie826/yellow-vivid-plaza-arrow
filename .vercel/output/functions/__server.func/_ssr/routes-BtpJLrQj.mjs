import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as Compass, o as KeyRound, p as ArrowRight, s as House } from "../_libs/lucide-react.mjs";
import { _ as site, c as neighborhoods, l as getFeaturedListings, o as Button } from "./router-BEmcG9ub.mjs";
import { n as ListingCard } from "./listing-card-BOXxvqCg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BtpJLrQj.js
var import_jsx_runtime = require_jsx_runtime();
function HomePage() {
	const featured = getFeaturedListings().slice(0, 4);
	const places = neighborhoods.slice(0, 4);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative min-h-svh overflow-hidden bg-ink text-foam",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/images/site/hero-gulf.jpg",
						alt: "Aerial view of Miramar Beach on the Emerald Coast",
						className: "absolute inset-0 size-full object-cover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-linear-to-t from-ink via-ink/45 to-ink/20" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mx-auto flex min-h-svh max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:px-10 md:pb-20",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-medium uppercase tracking-widest text-foam/75",
								children: [site.ownership, " · Miramar Beach"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-4 max-w-3xl font-display text-5xl font-medium leading-none md:text-7xl",
								children: [
									"Emerald Coast.",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"Elevated."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-6 max-w-lg text-base leading-relaxed text-foam/85 md:text-lg",
								children: [
									site.legalName,
									" is a family owned and operated brokerage on Grand Boulevard. Gulf-front condos, Sandestin villas, and South Walton cottages — represented personally by broker-owner ",
									site.broker,
									"."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "foam",
									size: "lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/listings",
										children: "Browse listings"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "outline",
									size: "lg",
									className: "border-foam/40 text-foam hover:border-foam hover:bg-foam/10",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/contact",
										children: "Talk with the broker"
									})
								})]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-b border-line bg-foam",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto grid max-w-6xl gap-8 px-5 py-8 md:grid-cols-4 md:px-10",
					children: [
						{
							k: "Practice",
							v: site.ownership
						},
						{
							k: "Broker",
							v: site.broker
						},
						{
							k: "Service area",
							v: "Miramar Beach to 30A"
						},
						{
							k: "Call",
							v: site.phone,
							href: site.phoneHref
						}
					].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs uppercase tracking-widest text-muted",
						children: item.k
					}), item.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: item.href,
						className: "mt-1 block font-display text-xl",
						children: item.v
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-display text-xl",
						children: item.v
					})] }, item.k))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col justify-between gap-4 md:flex-row md:items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-medium uppercase tracking-widest text-gulf",
							children: [site.mls.shortName, " listings"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 font-display text-4xl font-medium md:text-5xl",
							children: "On the water, and just behind it."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/listings",
								children: ["All listings", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10 grid gap-8 sm:grid-cols-2",
						children: featured.map((listing) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingCard, { listing }, listing.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-8 text-sm text-muted",
						children: [
							"These are current ",
							site.mls.name,
							" listings as of ",
							site.mls.updated,
							" — real addresses, prices, and MLS® numbers, including homes listed by other brokerages. Availability changes.",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: site.mls.searchUrl,
								target: "_blank",
								rel: "noreferrer",
								className: "text-gulf underline-offset-2 hover:underline",
								children: "Search the full live inventory"
							}),
							"."
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-ink text-foam",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium uppercase tracking-widest text-foam/55",
							children: "Neighborhoods"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 max-w-2xl font-display text-4xl font-medium md:text-5xl",
							children: "Miramar Beach is not one market."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-xl text-foam/70",
							children: "Sandestin, Frangista, Gulf Pines, Avalon — each street has a different relationship to the gulf. We work them all."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-10 grid gap-4 sm:grid-cols-2",
							children: places.map((place) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/neighborhoods/$slug",
								params: { slug: place.slug },
								className: "group relative min-h-64 overflow-hidden rounded-xl",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: place.image,
										alt: place.name,
										className: "absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-linear-to-t from-ink via-ink/30 to-transparent" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute inset-x-0 bottom-0 p-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs uppercase tracking-widest text-foam/70",
											children: place.region
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display text-3xl",
											children: place.name
										})]
									})
								]
							}, place.slug))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "foam",
							className: "mt-8",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/neighborhoods",
								children: "Neighborhood guides"
							})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3 md:px-10 md:py-24",
				children: [
					{
						icon: House,
						title: "Buy",
						body: "A private search, not a portal dump. We start with how you actually live — gulf-front, bay, or a pine lot — then write with insurance and flood in the room.",
						to: "/buy"
					},
					{
						icon: KeyRound,
						title: "Sell",
						body: "Boutique marketing from Grand Boulevard. Pricing that respects the current Emerald Coast market, and a process that does not waste your weeks.",
						to: "/sell"
					},
					{
						icon: Compass,
						title: "Advise",
						body: "Second homes, 1031s, and first purchases from out of state. Direct access to the broker, from first call through closing.",
						to: "/contact"
					}
				].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: item.to,
					className: "rounded-xl border border-line bg-foam p-6 transition-colors hover:border-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "size-5 text-gulf" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-5 font-display text-3xl",
							children: item.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed text-muted",
							children: item.body
						})
					]
				}, item.title))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/images/site/grand-blvd.jpg",
						alt: "Grand Boulevard in Miramar Beach",
						className: "absolute inset-0 size-full object-cover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-ink/70" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:px-10 md:py-28",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-foam",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium uppercase tracking-widest text-foam/70",
									children: "The brokerage"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-3 font-display text-4xl font-medium md:text-5xl",
									children: "Family owned. On Grand Boulevard."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-5 max-w-md text-foam/80",
									children: [
										site.broker,
										" established ",
										site.legalName,
										" as a family owned and operated Florida brokerage so clients would not be handed off. The office is at ",
										site.address.line1,
										" — walkable from The Village, ten minutes from the gulf."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "foam",
									className: "mt-8",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/about",
										children: "About Rawson Realty"
									})
								})
							]
						})
					})
				]
			})
		]
	});
}
//#endregion
export { HomePage as component };
