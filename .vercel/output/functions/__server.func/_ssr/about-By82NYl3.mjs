import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as site, o as Button } from "./router-BEmcG9ub.mjs";
import { t as PageHero } from "./page-hero-DQw70YtN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-By82NYl3.js
var import_jsx_runtime = require_jsx_runtime();
function AboutPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
				eyebrow: "The brokerage",
				title: "A family practice on Grand Boulevard.",
				lede: `${site.legalName} is family owned and operated in Miramar Beach. You work with the broker, not a rotating desk.`,
				image: "/images/site/grand-blvd.jpg"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:px-10 md:py-24",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-4xl",
						children: "Why family still matters here."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-5 leading-relaxed text-ink-soft",
						children: [
							"The Emerald Coast is full of large brands. ",
							site.legalName,
							" is family owned and operated so ",
							site.broker,
							" can represent buyers and sellers without handing the relationship off. The office is at",
							" ",
							site.address.line1,
							", in the Grand Boulevard village next to Sandestin — close to the gulf, the harbor, and 30A."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 leading-relaxed text-ink-soft",
						children: "We are intentionally boutique. That means fewer files, more time on the ones we take, and a phone that the broker actually answers. If you are relocating from Atlanta, Nashville, or Houston, or you already keep a key on Scenic Gulf Drive, the work is the same: neighborhood first, insurance early, contracts that close."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-line bg-foam p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs uppercase tracking-widest text-muted",
							children: "Broker-owner"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 font-display text-4xl",
							children: site.broker
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: site.brokerTitle
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-5 text-sm leading-relaxed text-ink-soft",
							children: [
								"Licensed Florida broker representing Miramar Beach, Destin, Santa Rosa Beach, Sandestin, and Scenic Highway 30A. Direct line",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: site.phoneHref,
									className: "text-gulf",
									children: site.phone
								}),
								"."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-8 space-y-4 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs uppercase tracking-widest text-muted",
								children: "Office"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
								className: "mt-1",
								children: [
									site.address.line1,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									site.address.city,
									", ",
									site.address.state,
									" ",
									site.address.zip
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs uppercase tracking-widest text-muted",
								children: "Hours"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1",
								children: site.hours
							})] })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-paper-deep",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-6xl px-5 py-16 md:px-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl",
							children: "Where we work"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3",
							children: site.serviceAreas.map((area) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "rounded-lg border border-line bg-foam px-4 py-4 font-display text-2xl",
								children: area
							}, area))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							className: "mt-10",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/contact",
								children: "Request a consultation"
							})
						})
					]
				})
			})
		]
	});
}
//#endregion
export { AboutPage as component };
