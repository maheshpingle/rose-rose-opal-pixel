import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Button, n as SiteShell, r as SITE } from "./router-v_FOvZGw.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-BG1enKMx.js
var import_jsx_runtime = require_jsx_runtime();
function AboutPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "bg-ink text-paper",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-sm tracking-[0.22em] text-paper/50 uppercase",
						children: "About"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display mt-2 max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl",
						children: SITE.legalName
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 max-w-xl text-paper/70",
						children: [
							"A Pune manufacturer of conveyor belt cleaning equipment. On the register since 23 February ",
							SITE.established,
							". Still a specialist shop — frames, poles, and blades, not a trading catalogue."
						]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl font-semibold tracking-tight text-ink",
					children: "The works"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-[15px] leading-relaxed text-muted",
					children: "We design and fabricate primary cleaners for the head pulley, secondary scrapers for the return, internal blades, and V-ploughs that protect the tail. Each unit is cut to belt width, pulley diameter, speed, and the material you put on the belt — cement, coal, ore, sinter, fertilizer, or a mixed terminal cargo."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-[15px] leading-relaxed text-muted",
					children: [
						"The company is classified under machinery and equipment manufacturing (CIN ",
						SITE.cin,
						", ",
						SITE.roc,
						"). Goods fall under HSN",
						" ",
						SITE.hsn,
						" — parts for conveyors and related plant."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-[15px] leading-relaxed text-muted",
					children: [
						"Directors ",
						SITE.directors[0],
						" and ",
						SITE.directors[1],
						" have been with the company since incorporation. Enquiries still come to the same works on Sane Guruji Marg."
					]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-hidden rounded-xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/images/workshop.jpg",
					alt: "Poweraid fabrication shop",
					className: "media-frame aspect-[4/3] w-full object-cover"
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-paper-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4 py-14 sm:px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl font-semibold tracking-tight text-ink",
						children: "Company particulars"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "mt-8 grid gap-6 sm:grid-cols-2",
						children: [
							["Legal name", SITE.legalName],
							["CIN", SITE.cin],
							["Incorporated", `23 February ${SITE.established}`],
							["Registrar", SITE.roc],
							["Directors", SITE.directors.join(" · ")],
							["Registered office", SITE.addressLines.join(", ")]
						].map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-border pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs tracking-[0.16em] text-muted uppercase",
								children: k
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 text-[15px] text-fg",
								children: v
							})]
						}, k))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						className: "mt-10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							children: "Visit or call the works"
						})
					})
				]
			})
		})
	] }) });
}
//#endregion
export { AboutPage as component };
