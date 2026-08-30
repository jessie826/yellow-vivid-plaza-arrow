import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as Button } from "./router-BEmcG9ub.mjs";
import { t as InquiryForm } from "./inquiry-form-CTkbzebB.mjs";
import { t as PageHero } from "./page-hero-DQw70YtN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/buy-E7wxc4HQ.js
var import_jsx_runtime = require_jsx_runtime();
var steps = [
	{
		n: "01",
		title: "How you live, not a saved search.",
		body: "Gulf-front, bay, pine lot, or 30A cottage — we start with the week you actually want, then pull inventory that matches. Portals are a start. They are not a strategy on this coast."
	},
	{
		n: "02",
		title: "Insurance and flood before the offer.",
		body: "Wind and flood premiums can change a payment as much as the rate. We look at zone, elevation, wind mitigation, and HOA master policies early, especially on older gulf-front buildings."
	},
	{
		n: "03",
		title: "Write it so it closes.",
		body: "Cash, financed, or a second-home lender from out of state — the contract has to survive inspection, condo questionnaires, and Florida’s disclosure rules. We stay in it through the keys."
	}
];
var faqs = [
	{
		q: "Can you represent me if I am buying from out of state?",
		a: "Yes. A large share of Emerald Coast purchases start with a video tour and a long weekend. We will build a route — Sandestin, Scenic Gulf, Destin harbor, 30A — so the trip is not wasted."
	},
	{
		q: "Do you work new construction and resale?",
		a: "Both. New construction in Santa Rosa Beach and resale on the gulf need different inspection lists. We do not let a builder’s timeline replace yours."
	},
	{
		q: "What about short-term rentals?",
		a: "HOA rules, Walton County registration, and building rental caps vary street by street. If rental income is part of the thesis, we verify it before you write."
	}
];
function BuyPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
				eyebrow: "For buyers",
				title: "Find the right street, then the right house.",
				lede: "Miramar Beach rewards people who know the difference between a gulf-front lanai and a pine lot. We do that work with you.",
				image: "/images/listings/living.jpg"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-6xl px-5 py-16 md:px-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-10 md:grid-cols-3",
					children: steps.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "border-t border-line pt-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs tracking-widest text-gulf",
								children: step.n
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-3 font-display text-3xl",
								children: step.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-relaxed text-muted",
								children: step.body
							})
						]
					}, step.n))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					className: "mt-12",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/listings",
						children: "Browse featured homes"
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-foam",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:px-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-4xl",
						children: "Questions we hear every week."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 space-y-6",
						children: faqs.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
							className: "border-b border-line pb-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
								className: "cursor-pointer font-medium",
								children: item.q
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-relaxed text-muted",
								children: item.a
							})]
						}, item.q))
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs uppercase tracking-widest text-muted",
							children: "Start here"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-display text-3xl",
							children: "Tell us what you want."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InquiryForm, {
							defaultIntent: "buy",
							className: "mt-6"
						})
					] })]
				})
			})
		]
	});
}
//#endregion
export { BuyPage as component };
