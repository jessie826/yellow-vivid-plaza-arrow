import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { o as Button, v as cn } from "./router-BEmcG9ub.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/inquiry-form-CTkbzebB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Input({ className, type, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type,
		className: cn("flex h-11 w-full rounded-md border border-line bg-foam px-3 font-sans text-sm text-ink shadow-none transition-colors duration-150 placeholder:text-muted focus-visible:border-gulf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gulf/30 disabled:cursor-not-allowed disabled:opacity-50", className),
		...props
	});
}
function Label({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		className: cn("text-xs font-medium uppercase tracking-widest text-muted", className),
		...props
	});
}
function Textarea({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-32 w-full rounded-lg border border-line bg-foam px-3 py-3 font-sans text-sm text-ink transition-colors duration-150 placeholder:text-muted focus-visible:border-gulf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gulf/30 disabled:cursor-not-allowed disabled:opacity-50", className),
		...props
	});
}
var KEY = "rawson-inquiries";
function listInquiries() {
	if (typeof localStorage === "undefined") return [];
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function saveInquiry(inquiry) {
	const next = {
		...inquiry,
		at: (/* @__PURE__ */ new Date()).toISOString()
	};
	const all = [next, ...listInquiries()].slice(0, 40);
	localStorage.setItem(KEY, JSON.stringify(all));
	return next;
}
var intents = [
	{
		value: "buy",
		label: "Buying"
	},
	{
		value: "sell",
		label: "Selling"
	},
	{
		value: "both",
		label: "Both"
	},
	{
		value: "showing",
		label: "Request a showing"
	}
];
function InquiryForm({ listing, defaultIntent = "buy", className }) {
	const [intent, setIntent] = (0, import_react.useState)(defaultIntent);
	const [sent, setSent] = (0, import_react.useState)(false);
	function onSubmit(event) {
		event.preventDefault();
		const data = new FormData(event.currentTarget);
		const name = String(data.get("name") ?? "").trim();
		const email = String(data.get("email") ?? "").trim();
		const phone = String(data.get("phone") ?? "").trim();
		const message = String(data.get("message") ?? "").trim();
		if (!name || !email || !phone) {
			toast("Please add your name, email, and phone.");
			return;
		}
		saveInquiry({
			name,
			email,
			phone,
			intent,
			message,
			listing
		});
		setSent(true);
		toast("Received. Jessie will follow up by phone.");
		event.currentTarget.reset();
	}
	if (sent) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("rounded-xl border border-line bg-foam p-6", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-2xl text-ink",
				children: "Message received."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm leading-relaxed text-muted",
				children: [
					"Thank you. The office will follow up shortly. If it is urgent, call",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "tel:+18502599176",
						className: "text-gulf underline-offset-4 hover:underline",
						children: "850.259.9176"
					}),
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				variant: "outline",
				className: "mt-5",
				onClick: () => setSent(false),
				children: "Send another"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit,
		className: cn("space-y-4", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "name",
						children: "Name"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "name",
						name: "name",
						autoComplete: "name",
						required: true
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "phone",
						children: "Phone"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "phone",
						name: "phone",
						type: "tel",
						autoComplete: "tel",
						required: true
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "email",
					children: "Email"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "email",
					name: "email",
					type: "email",
					autoComplete: "email",
					required: true
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
					className: "text-xs font-medium uppercase tracking-widest text-muted",
					children: "I am"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: intents.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setIntent(item.value),
						className: cn("h-10 rounded-md border px-3 text-sm transition-colors", intent === item.value ? "border-ink bg-ink text-foam" : "border-line bg-foam text-ink hover:border-ink"),
						children: item.label
					}, item.value))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "message",
					children: "Message"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id: "message",
					name: "message",
					placeholder: listing ? `I would like to know more about ${listing}.` : "Tell us what you are looking for — neighborhood, timing, gulf-front or inland."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				className: "w-full sm:w-auto",
				children: "Send to the brokerage"
			})
		]
	});
}
//#endregion
export { InquiryForm as t };
