import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as Check } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as cn, i as Button, r as SITE } from "./router-v_FOvZGw.mjs";
import { i as PRODUCTS, r as MATERIALS, t as BELT_WIDTHS } from "./products-CXGD3ZzI.mjs";
import { t as Label } from "./label-CAv16f7S.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/quote-form-CE24BRvI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Input = (0, import_react.forwardRef)(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
	ref,
	className: cn("h-11 w-full rounded-md border border-border bg-paper px-3 text-sm text-fg placeholder:text-muted/80", "transition-[border-color,box-shadow] duration-150", "focus-visible:border-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/30", className),
	...props
}));
Input.displayName = "Input";
var Textarea = (0, import_react.forwardRef)(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
	ref,
	className: cn("min-h-28 w-full rounded-lg border border-border bg-paper px-3 py-2.5 text-sm text-fg placeholder:text-muted/80", "transition-[border-color,box-shadow] duration-150", "focus-visible:border-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/30", className),
	...props
}));
Textarea.displayName = "Textarea";
var KEY = "poweraid-enquiries";
function canStore() {
	return typeof window !== "undefined" && "localStorage" in window;
}
function listEnquiries() {
	if (!canStore()) return [];
	try {
		const raw = window.localStorage.getItem(KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function saveEnquiry(input) {
	const enquiry = {
		...input,
		id: `PA-${Date.now().toString(36).toUpperCase()}`,
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	const next = [enquiry, ...listEnquiries()].slice(0, 40);
	if (canStore()) window.localStorage.setItem(KEY, JSON.stringify(next));
	return enquiry;
}
var fieldClass = "h-11 w-full rounded-md border border-border bg-paper px-3 text-sm text-fg transition-[border-color,box-shadow] duration-150 focus-visible:border-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/30";
function QuoteForm({ presetProduct, stacked }) {
	const [sent, setSent] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	function onSubmit(e) {
		e.preventDefault();
		const data = new FormData(e.currentTarget);
		const name = String(data.get("name") ?? "").trim();
		const phone = String(data.get("phone") ?? "").trim();
		if (!name || !phone) {
			toast.error("Name and phone are required.");
			return;
		}
		setBusy(true);
		const enquiry = saveEnquiry({
			name,
			company: String(data.get("company") ?? "").trim(),
			email: String(data.get("email") ?? "").trim(),
			phone,
			city: String(data.get("city") ?? "").trim(),
			product: String(data.get("product") ?? "").trim(),
			beltWidth: String(data.get("beltWidth") ?? "").trim(),
			material: String(data.get("material") ?? "").trim(),
			message: String(data.get("message") ?? "").trim()
		});
		setSent(enquiry.id);
		setBusy(false);
		toast.success(`Enquiry ${enquiry.id} saved. We will call you back.`);
	}
	if (sent) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-ink p-6 text-paper sm:p-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex size-11 items-center justify-center rounded-md bg-paper/10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-5" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
				className: "font-display mt-4 text-2xl font-semibold tracking-tight",
				children: [
					"Enquiry ",
					sent,
					" received"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-md text-sm leading-relaxed text-paper/70",
				children: "This is held on this device so you can come back to it. Call or email the works if you want to talk through belt width, pulley diameter, or a site visit."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex flex-col gap-2 text-sm sm:flex-row sm:gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: SITE.phoneHref,
					className: "text-paper underline-offset-4 hover:underline",
					children: SITE.phone
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: SITE.emailHref,
					className: "text-paper underline-offset-4 hover:underline",
					children: SITE.email
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				variant: "paper",
				className: "mt-6",
				onClick: () => setSent(null),
				children: "Send another"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit,
		className: cn("grid gap-4", !stacked && "sm:grid-cols-2"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: "name",
				children: "Name"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id: "name",
				name: "name",
				required: true,
				autoComplete: "name"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: "company",
				children: "Company / plant"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id: "company",
				name: "company",
				autoComplete: "organization"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: "phone",
				children: "Phone"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id: "phone",
				name: "phone",
				type: "tel",
				required: true,
				autoComplete: "tel"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: "email",
				children: "Email"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id: "email",
				name: "email",
				type: "email",
				autoComplete: "email"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: "city",
				children: "City"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id: "city",
				name: "city",
				autoComplete: "address-level2"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: "product",
				children: "Product"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				id: "product",
				name: "product",
				defaultValue: presetProduct ?? "",
				className: fieldClass,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "",
					children: "Not sure — advise"
				}), PRODUCTS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: p.slug,
					children: p.name
				}, p.slug))]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: "beltWidth",
				children: "Belt width"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				id: "beltWidth",
				name: "beltWidth",
				className: fieldClass,
				defaultValue: "",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "",
					children: "Select mm"
				}), BELT_WIDTHS.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
					value: `${w}`,
					children: [w, " mm"]
				}, w))]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: "material",
				children: "Material on the belt"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				id: "material",
				name: "material",
				className: fieldClass,
				defaultValue: "",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "",
					children: "Select"
				}), MATERIALS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: m.id,
					children: m.label
				}, m.id))]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn(!stacked && "sm:col-span-2"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "message",
					children: "Belt speed, pulley dia, notes"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id: "message",
					name: "message",
					placeholder: "Head pulley diameter, splice type, sticky or dry, how many conveyors…"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn(!stacked && "sm:col-span-2"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: busy,
					className: "w-full sm:w-auto",
					children: busy ? "Sending…" : "Request a quote"
				})
			})
		]
	});
}
//#endregion
export { QuoteForm as t };
