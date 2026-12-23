import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as ArrowRight } from "../_libs/lucide-react.mjs";
import { i as Button } from "./router-v_FOvZGw.mjs";
import { a as SPEEDS, o as getProduct, r as MATERIALS, s as sizeSystem, t as BELT_WIDTHS } from "./products-CXGD3ZzI.mjs";
import { t as Label } from "./label-CAv16f7S.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sizing-tool-CNF7FUqe.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var fieldClass = "h-11 w-full rounded-md border border-border bg-paper px-3 text-sm text-fg transition-[border-color,box-shadow] duration-150 focus-visible:border-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/30";
function SizingTool({ compact }) {
	const [width, setWidth] = (0, import_react.useState)(1e3);
	const [materialId, setMaterialId] = (0, import_react.useState)("cement");
	const [speedId, setSpeedId] = (0, import_react.useState)("mid");
	const [fasteners, setFasteners] = (0, import_react.useState)(false);
	const result = (0, import_react.useMemo)(() => sizeSystem({
		width,
		materialId,
		speedId,
		fasteners
	}), [
		width,
		materialId,
		speedId,
		fasteners
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: compact ? "grid gap-6 lg:grid-cols-2" : "grid gap-8 lg:grid-cols-[minmax(0,20rem)_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
					className: "font-display mb-3 text-sm tracking-[0.2em] text-muted uppercase",
					children: "Conveyor"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "width",
					children: "Belt width"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					id: "width",
					className: fieldClass,
					value: width,
					onChange: (e) => setWidth(Number(e.target.value)),
					children: BELT_WIDTHS.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
						value: w,
						children: [w, " mm"]
					}, w))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "material",
					children: "Material"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					id: "material",
					className: fieldClass,
					value: materialId,
					onChange: (e) => setMaterialId(e.target.value),
					children: MATERIALS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: m.id,
						children: m.label
					}, m.id))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "speed",
					children: "Belt speed"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					id: "speed",
					className: fieldClass,
					value: speedId,
					onChange: (e) => setSpeedId(e.target.value),
					children: SPEEDS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: s.id,
						children: s.label
					}, s.id))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex min-h-11 items-center gap-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: fasteners,
						onChange: (e) => setFasteners(e.target.checked),
						className: "size-4 accent-ink"
					}), "Mechanical fasteners / clip joints"]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-xl bg-ink p-5 text-paper sm:p-7",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-display text-sm tracking-[0.2em] text-paper/50 uppercase",
					children: [
						"Recommended set · ",
						width,
						" mm"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spec, {
							label: "Primary",
							value: result.primary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spec, {
							label: "Secondary",
							value: result.secondary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spec, {
							label: "Tail",
							value: result.plough
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spec, {
							label: "Frame",
							value: result.frame
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spec, {
							label: "Blade segments",
							value: `${result.segments} on the primary pole`
						})
					]
				}),
				result.notes.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-5 space-y-2 border-t border-paper/10 pt-4 text-sm leading-relaxed text-paper/70",
					children: result.notes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: n }, n))
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 flex flex-wrap gap-2",
					children: result.products.map((slug) => {
						const p = getProduct(slug);
						if (!p) return null;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/products/$slug",
							params: { slug },
							className: "rounded-full border border-paper/20 px-3 py-1.5 text-xs tracking-wide text-paper/80 uppercase hover:border-paper/50",
							children: p.shortName
						}, slug);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "paper",
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/contact",
						children: ["Send this spec", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
					})
				})
			]
		})]
	});
}
function Spec({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-xs tracking-[0.16em] text-paper/45 uppercase",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "mt-1 text-[15px] leading-snug",
		children: value
	})] });
}
//#endregion
export { SizingTool as t };
