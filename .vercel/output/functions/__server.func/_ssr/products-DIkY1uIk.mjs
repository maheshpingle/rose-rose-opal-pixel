import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SiteShell } from "./router-v_FOvZGw.mjs";
import { i as PRODUCTS } from "./products-CXGD3ZzI.mjs";
import { t as ProductCard } from "./product-card-CWv83ReV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/products-DIkY1uIk.js
var import_jsx_runtime = require_jsx_runtime();
function ProductsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-sm tracking-[0.22em] text-muted uppercase",
				children: "Products"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display mt-2 max-w-2xl text-4xl font-semibold tracking-tight text-ink sm:text-6xl",
				children: "Belt cleaners, built to the conveyor."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-xl text-muted",
				children: "Primary at the head pulley, secondary on the return, internal and V-plough ahead of the tail. Sold as pieces or as a matched set."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
				children: PRODUCTS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.slug))
			})
		]
	}) });
}
//#endregion
export { ProductsPage as component };
