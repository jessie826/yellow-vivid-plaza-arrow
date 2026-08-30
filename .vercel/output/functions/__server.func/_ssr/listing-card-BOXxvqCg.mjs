import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as Heart } from "../_libs/lucide-react.mjs";
import { g as useSaved, h as useHydratedSavedIds, m as statusLabels, v as cn } from "./router-BEmcG9ub.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/listing-card-BOXxvqCg.js
var import_jsx_runtime = require_jsx_runtime();
var badgeVariants = cva("inline-flex items-center rounded-sm px-2 py-1 font-sans text-xs font-medium uppercase tracking-wider", {
	variants: { variant: {
		default: "bg-ink text-foam",
		gulf: "bg-gulf text-foam",
		sand: "bg-paper-deep text-ink",
		foam: "bg-foam/90 text-ink",
		pending: "bg-sand text-ink"
	} },
	defaultVariants: { variant: "default" }
});
function Badge({ className, variant, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn(badgeVariants({ variant }), className),
		...props
	});
}
function SaveButton({ id, className }) {
	const saved = useHydratedSavedIds().includes(id);
	const toggle = useSaved((s) => s.toggle);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-pressed": saved,
		"aria-label": saved ? "Remove from saved homes" : "Save this home",
		onClick: (event) => {
			event.preventDefault();
			event.stopPropagation();
			toggle(id);
		},
		className: cn("flex size-11 items-center justify-center rounded-md bg-foam/90 text-ink transition-colors duration-150 hover:bg-foam", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: cn("size-4", saved && "fill-gulf text-gulf") })
	});
}
function formatPrice(value) {
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
		maximumFractionDigits: 0
	}).format(value);
}
function formatNumber(value) {
	return new Intl.NumberFormat("en-US").format(value);
}
function ListingCard({ listing, className }) {
	const badgeVariant = listing.status === "for-sale" ? "gulf" : listing.status === "pending" ? "pending" : "foam";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: cn("group flex flex-col", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/listings/$id",
			params: { id: listing.id },
			className: "relative block overflow-hidden rounded-xl bg-paper-deep",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: listing.hero,
					alt: listing.title,
					className: "aspect-photo w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: badgeVariant,
					className: "absolute top-3 left-3",
					children: statusLabels[listing.status]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SaveButton, {
					id: listing.id,
					className: "absolute top-3 right-3"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col pt-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-2xl font-medium text-ink",
					children: formatPrice(listing.price)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/listings/$id",
					params: { id: listing.id },
					className: "mt-1 font-sans text-sm text-ink hover:text-gulf",
					children: listing.address
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						listing.city,
						", ",
						listing.state,
						" · ",
						listing.neighborhood
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-muted",
					children: [
						listing.beds,
						" bd · ",
						listing.baths,
						" ba · ",
						formatNumber(listing.sqft),
						" ",
						"sqft"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-xs text-muted",
					children: [
						"MLS® ",
						listing.mlsNumber,
						" · ",
						listing.listingOffice
					]
				})
			]
		})]
	});
}
//#endregion
export { formatPrice as a, formatNumber as i, ListingCard as n, SaveButton as r, Badge as t };
