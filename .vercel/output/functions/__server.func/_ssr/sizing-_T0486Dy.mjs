import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SiteShell } from "./router-v_FOvZGw.mjs";
import { t as SizingTool } from "./sizing-tool-CNF7FUqe.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sizing-_T0486Dy.js
var import_jsx_runtime = require_jsx_runtime();
function SizingPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "bg-ink text-paper",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-sm tracking-[0.22em] text-paper/50 uppercase",
					children: "Sizing"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display mt-2 max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl",
					children: "A starting spec from width, cargo, and speed."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xl text-paper/70",
					children: "This is an engineering first cut, not a price. We still want pulley diameter, splice type, and a photograph of the head before we cut steel."
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SizingTool, {})
	})] }) });
}
//#endregion
export { SizingPage as component };
