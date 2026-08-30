import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as neighborhoods } from "./router-BEmcG9ub.mjs";
import { t as PageHero } from "./page-hero-DQw70YtN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/neighborhoods-D7XgJHxB.js
var import_jsx_runtime = require_jsx_runtime();
function NeighborhoodsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "The coast",
			title: "Where Miramar Beach actually lives.",
			lede: "Six pockets we sell every week — from gulf-front Frangista to bay houses in Destin and cottages on 30A.",
			image: "/images/neighborhoods/frangista.jpg"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto max-w-6xl px-5 py-16 md:px-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-10",
				children: neighborhoods.map((place, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/neighborhoods/$slug",
					params: { slug: place.slug },
					className: "grid items-center gap-6 overflow-hidden rounded-xl border border-line bg-foam md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: place.image,
						alt: place.name,
						className: index % 2 === 1 ? "aspect-wide w-full object-cover md:order-2" : "aspect-wide w-full object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-6 md:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs uppercase tracking-widest text-gulf",
								children: place.region
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-2 font-display text-3xl md:text-4xl",
								children: place.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-relaxed text-muted",
								children: place.summary
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 text-sm text-gulf",
								children: "Read the guide"
							})
						]
					})]
				}, place.slug))
			})
		})]
	});
}
//#endregion
export { NeighborhoodsPage as component };
