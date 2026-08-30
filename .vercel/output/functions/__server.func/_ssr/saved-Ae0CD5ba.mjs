import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { f as listings, h as useHydratedSavedIds, o as Button } from "./router-BEmcG9ub.mjs";
import { n as ListingCard } from "./listing-card-BOXxvqCg.mjs";
import { t as PageHero } from "./page-hero-DQw70YtN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/saved-Ae0CD5ba.js
var import_jsx_runtime = require_jsx_runtime();
function SavedPage() {
	const ids = useHydratedSavedIds();
	const saved = listings.filter((item) => ids.includes(item.id));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "Your list",
			title: "Saved homes.",
			lede: "Kept on this device. Share the list with the office when you are ready to tour.",
			image: "/images/listings/bedroom.jpg",
			compact: true
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto max-w-6xl px-5 py-12 md:px-10",
			children: saved.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-line bg-foam px-6 py-16 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-3xl",
						children: "No homes saved yet."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: "Use the heart on any listing to keep it here."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/listings",
							children: "Browse listings"
						})
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-8 sm:grid-cols-2 lg:grid-cols-3",
				children: saved.map((listing) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingCard, { listing }, listing.id))
			})
		})]
	});
}
//#endregion
export { SavedPage as component };
