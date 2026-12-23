import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SiteShell, r as SITE } from "./router-v_FOvZGw.mjs";
import { t as QuoteForm } from "./quote-form-CE24BRvI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-UOdVLX_a.js
var import_jsx_runtime = require_jsx_runtime();
function ContactPage() {
	const mapsQuery = encodeURIComponent("Parijat Snehnagar Neelayam Theatre Sane Guruji Marg Pune");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "bg-ink text-paper",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-sm tracking-[0.22em] text-paper/50 uppercase",
					children: "Contact"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display mt-2 max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl",
					children: "Talk to the works."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xl text-paper/70",
					children: "Belt width, material, and a phone number are enough. If the conveyor is already running dirty, call — a drawing can wait."
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[20rem_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "space-y-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-sm tracking-[0.2em] text-muted uppercase",
						children: "Telephone"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-lg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: SITE.phoneHref,
							className: "hover:underline",
							children: SITE.phone
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "tel:+912024252226",
							className: "hover:underline",
							children: SITE.phoneAlt
						})
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-sm tracking-[0.2em] text-muted uppercase",
					children: "Email"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: SITE.emailHref,
						className: "hover:underline",
						children: SITE.email
					})
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-sm tracking-[0.2em] text-muted uppercase",
						children: "Works"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("address", {
						className: "mt-2 not-italic leading-relaxed text-fg",
						children: SITE.addressLines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block",
							children: line
						}, line))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
						target: "_blank",
						rel: "noreferrer",
						className: "mt-3 inline-block text-sm text-steel-2 underline-offset-4 hover:underline",
						children: "Open in maps"
					})
				] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl font-semibold tracking-tight text-ink",
				children: "Request a quote"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 mb-6 max-w-lg text-sm text-muted",
				children: "Stored on this device so you can keep a copy. For a formal quotation, we still need a phone conversation about the conveyor."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuoteForm, {})
		] })]
	})] }) });
}
//#endregion
export { ContactPage as component };
