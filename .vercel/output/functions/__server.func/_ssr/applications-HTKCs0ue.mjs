import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SiteShell } from "./router-v_FOvZGw.mjs";
import { n as INDUSTRIES, o as getProduct } from "./products-CXGD3ZzI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/applications-HTKCs0ue.js
var import_jsx_runtime = require_jsx_runtime();
function ApplicationsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "bg-ink text-paper",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-sm tracking-[0.22em] text-paper/50 uppercase",
					children: "Applications"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display mt-2 max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl",
					children: "Dirty belts look different in every plant."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xl text-paper/70",
					children: "The scraper set changes with the cargo: wet coal is not clinker, and a port loader is not a kiln feed. These are the conditions we size for."
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6",
		children: INDUSTRIES.map((ind) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			id: ind.slug,
			className: "grid scroll-mt-24 gap-8 lg:grid-cols-2 lg:items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-hidden rounded-xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: ind.image,
					alt: ind.name,
					className: "media-frame aspect-[16/10] w-full object-cover"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl",
					children: ind.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-[15px] leading-relaxed text-muted",
					children: ind.summary
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-5 space-y-2",
					children: ind.issues.map((issue) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "border-l-2 border-steel pl-3 text-sm text-fg",
						children: issue
					}, issue))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 flex flex-wrap gap-2",
					children: ind.products.map((slug) => {
						const p = getProduct(slug);
						if (!p) return null;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/products/$slug",
							params: { slug },
							className: "rounded-full border border-border px-3 py-1.5 text-xs tracking-wide text-muted uppercase hover:border-ink hover:text-ink",
							children: p.shortName
						}, slug);
					})
				})
			] })]
		}, ind.slug))
	})] }) });
}
//#endregion
export { ApplicationsPage as component };
