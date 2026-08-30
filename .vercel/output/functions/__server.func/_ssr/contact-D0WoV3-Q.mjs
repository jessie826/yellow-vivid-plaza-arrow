import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as site } from "./router-BEmcG9ub.mjs";
import { t as InquiryForm } from "./inquiry-form-CTkbzebB.mjs";
import { t as PageHero } from "./page-hero-DQw70YtN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-D0WoV3-Q.js
var import_jsx_runtime = require_jsx_runtime();
function ContactPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "Contact",
			title: "Come by Grand Boulevard, or call.",
			lede: `${site.address.line1}, ${site.address.city}. ${site.hours}.`,
			image: "/images/site/grand-blvd.jpg",
			compact: true
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:px-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-4xl",
					children: "Write to the office."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-muted",
					children: [site.broker, " reads these. Include timing, neighborhood, and whether you are buying, selling, or both."]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InquiryForm, { className: "mt-8" })
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "h-fit rounded-xl border border-line bg-foam p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs uppercase tracking-widest text-muted",
						children: "Office"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 font-display text-3xl",
						children: site.legalName
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: site.ownership
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-sm leading-relaxed",
						children: [
							site.address.line1,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							site.address.city,
							", ",
							site.address.state,
							" ",
							site.address.zip
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: site.phoneHref,
							className: "text-gulf",
							children: site.phone
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: site.hours
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: site.address.maps,
						className: "mt-6 inline-flex h-11 items-center rounded-md border border-line px-4 text-sm hover:border-ink",
						children: "Open in Google Maps"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/images/site/grand-blvd.jpg",
						alt: "Grand Boulevard village",
						className: "mt-8 aspect-wide w-full rounded-lg object-cover"
					})
				]
			})]
		})]
	});
}
//#endregion
export { ContactPage as component };
