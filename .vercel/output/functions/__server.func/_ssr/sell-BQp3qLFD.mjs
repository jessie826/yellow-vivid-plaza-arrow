import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as site } from "./router-BEmcG9ub.mjs";
import { t as InquiryForm } from "./inquiry-form-CTkbzebB.mjs";
import { t as PageHero } from "./page-hero-DQw70YtN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sell-BQp3qLFD.js
var import_jsx_runtime = require_jsx_runtime();
var beats = [
	{
		title: "Price to the street, not last spring.",
		body: "Gulf-front and inland have diverged. We pull the sales that actually match your elevation, HOA, and view — then talk about days on market like adults."
	},
	{
		title: "The house has to photograph.",
		body: "Editorial photography, a floor plan, and a showing plan that does not exhaust you. Second-home sellers often list from another state; we handle the local side."
	},
	{
		title: "Offers that survive.",
		body: "Inspection, wind mitigation, condo questionnaires, and Florida disclosures. We would rather lose a weak offer in week one than a closing in week six."
	}
];
function SellPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
				eyebrow: "For sellers",
				title: "List with a brokerage that still does the work.",
				lede: "A pricing conversation, a marketing plan, and a broker who will be on the other end of the phone when an offer lands.",
				image: "/images/listings/kitchen.jpg"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mx-auto max-w-6xl px-5 py-16 md:px-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-6 md:grid-cols-3",
					children: beats.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-xl border border-line bg-foam p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl",
							children: item.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm leading-relaxed text-muted",
							children: item.body
						})]
					}, item.title))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-ink text-foam",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:px-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-4xl",
							children: "Request a listing consultation."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-md text-foam/75",
							children: "Send the address. We will follow up with a pricing range and a plan — no deck full of stock photos of other people’s houses."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-6 text-sm",
							children: [
								"Or call",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: site.phoneHref,
									className: "underline-offset-4 hover:underline",
									children: site.phone
								})
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InquiryForm, {
						defaultIntent: "sell",
						className: "rounded-xl bg-paper p-6 text-ink"
					})]
				})
			})
		]
	});
}
//#endregion
export { SellPage as component };
