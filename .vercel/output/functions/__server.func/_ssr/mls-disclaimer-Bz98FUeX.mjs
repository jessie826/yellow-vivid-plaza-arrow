import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as site, a as EqualHousingMark, v as cn } from "./router-BEmcG9ub.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mls-disclaimer-Bz98FUeX.js
var import_jsx_runtime = require_jsx_runtime();
function MlsDisclaimer({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex flex-col gap-4 border-t border-line pt-6 text-xs leading-relaxed text-muted md:flex-row md:items-start md:justify-between", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "max-w-3xl",
			children: [
				site.mls.disclaimer,
				" Featured homes last checked against the public",
				" ",
				site.mls.name,
				" search on ",
				site.mls.updated,
				". For the full live inventory,",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: site.mls.searchUrl,
					target: "_blank",
					rel: "noreferrer",
					className: "text-gulf underline-offset-2 hover:underline",
					children: [
						"search all ",
						site.mls.shortName,
						" listings"
					]
				}),
				"."
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EqualHousingMark, { className: "shrink-0 text-muted" })]
	});
}
//#endregion
export { MlsDisclaimer as t };
