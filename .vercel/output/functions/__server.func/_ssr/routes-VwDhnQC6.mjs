import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Shield, n as Wrench, o as Gauge, s as Factory, u as ArrowRight } from "../_libs/lucide-react.mjs";
import { i as Button, n as SiteShell, r as SITE } from "./router-v_FOvZGw.mjs";
import { i as PRODUCTS, n as INDUSTRIES } from "./products-CXGD3ZzI.mjs";
import { t as ProductCard } from "./product-card-CWv83ReV.mjs";
import { t as SizingTool } from "./sizing-tool-CNF7FUqe.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-VwDhnQC6.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stats, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Products, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Carryback, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sizing, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Industries, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Workshop, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cta, {})
	] }) });
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative min-h-[min(92dvh,820px)] overflow-hidden bg-ink text-paper",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/images/hero.jpg",
				alt: "Outdoor conveyor gallery discharging bulk material at the head pulley",
				className: "absolute inset-0 h-full w-full object-cover object-[70%_50%]"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-ink via-ink/82 to-ink/35" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto flex min-h-[min(92dvh,820px)] max-w-6xl flex-col justify-end px-4 pb-14 pt-28 sm:px-6 sm:pb-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-display text-sm tracking-[0.28em] text-paper/70 uppercase",
						children: ["Conveyor belt cleaning · Pune · Est. ", SITE.established]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "font-display mt-4 max-w-3xl text-5xl leading-[0.95] font-semibold tracking-tight sm:text-6xl md:text-7xl",
						children: ["Keep the belt clean.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-paper/70",
							children: "Keep the plant running."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-xl text-base leading-relaxed text-paper/75 sm:text-lg",
						children: "Primary scrapers, secondary cleaners, internal blades and V-ploughs — built to your belt width, pulley, and material. A specialist works in Pune, not a catalogue importer."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-col gap-3 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "paper",
							size: "lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/products",
								children: ["View scrapers", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "ghost",
							size: "lg",
							className: "border border-paper/40 bg-ink/80 text-paper hover:bg-ink",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/sizing",
								children: "Size a conveyor"
							})
						})]
					})
				]
			})
		]
	});
}
function Stats() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-b border-border bg-paper-2",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto grid max-w-6xl grid-cols-2 gap-px sm:grid-cols-4",
			children: [
				{
					k: "1988",
					v: "Incorporated in Pune"
				},
				{
					k: "500–2000 mm",
					v: "Belt widths we build for"
				},
				{
					k: "4 positions",
					v: "Primary, secondary, internal, plough"
				},
				{
					k: "HSN 8431",
					v: "Conveyor machinery parts"
				}
			].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 py-6 sm:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-2xl font-semibold tracking-tight text-ink tabular-nums sm:text-3xl",
					children: item.k
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: item.v
				})]
			}, item.k))
		})
	});
}
function Products() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-sm tracking-[0.22em] text-muted uppercase",
				children: "The range"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display mt-2 text-4xl font-semibold tracking-tight text-ink sm:text-5xl",
				children: "Scrapers for the whole belt."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/products",
					children: ["All products", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
			children: PRODUCTS.slice(0, 3).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.slug))
		})]
	});
}
function Carryback() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-ink text-paper",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-sm tracking-[0.22em] text-paper/50 uppercase",
					children: "Why it is on the belt"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display mt-3 text-4xl font-semibold tracking-tight sm:text-5xl",
					children: "The cheapest part that saves the most belt."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-md text-paper/70",
					children: "Spillage at the head, packing at the tail, and a wandering return are usually the same problem: the belt was never cleaned."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-8",
				children: [
					{
						icon: Shield,
						title: "Carry-back is the expensive part",
						body: "Fines that ride the return bury idlers, pack pulleys, and send people under the belt with shovels. A scraper is cheaper than a cover, a pulley, or a lost shift."
					},
					{
						icon: Gauge,
						title: "Matched to speed and material",
						body: "Wet coal wants a wide PU face. Clinker wants carbide tips. Clip joints rule carbide out. We size the set instead of selling one blade for every plant."
					},
					{
						icon: Wrench,
						title: "Changed in a shutdown, not a project",
						body: "Slide-out cartridges, torsion tensioners, hole centres on the drawing. A fitter should be able to swap a blade without dropping the stringer."
					}
				].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(p.icon, { className: "mt-0.5 size-5 shrink-0 text-steel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-medium",
						children: p.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm leading-relaxed text-paper/65",
						children: p.body
					})] })]
				}, p.title))
			})]
		})
	});
}
function Sizing() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-sm tracking-[0.22em] text-muted uppercase",
				children: "Sizing"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display mt-2 max-w-2xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl",
				children: "Tell us the belt. We will name the blades."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-xl text-muted",
				children: "Width, material, speed, and whether you run clip joints. A starting spec — then a quote with drawings from the works."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SizingTool, { compact: true })
			})
		]
	});
}
function Industries() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-paper-2",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-sm tracking-[0.22em] text-muted uppercase",
					children: "Plants we build for"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display mt-2 text-4xl font-semibold tracking-tight text-ink sm:text-5xl",
					children: "Cement, coal, ore, steel."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/applications",
						children: "Applications"
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: INDUSTRIES.slice(0, 3).map((ind) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/applications",
					hash: ind.slug,
					className: "group relative min-h-56 overflow-hidden rounded-xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: ind.image,
							alt: "",
							className: "media-frame absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex h-full min-h-56 flex-col justify-end p-5 text-paper",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-2xl font-semibold",
								children: ind.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-paper/75",
								children: ind.summary
							})]
						})
					]
				}, ind.slug))
			})]
		})
	});
}
function Workshop() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-hidden rounded-xl",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/images/workshop.jpg",
				alt: "Fabrication shop with scraper frames on the bench",
				className: "media-frame aspect-[16/10] w-full object-cover"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-display inline-flex items-center gap-2 text-sm tracking-[0.22em] text-muted uppercase",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Factory, { className: "size-4" }), "The works"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl",
				children: "A Pune shop, not a trading desk."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-[15px] leading-relaxed text-muted",
				children: [
					SITE.legalName,
					" has been on the register since 23 February",
					" ",
					SITE.established,
					", under directors ",
					SITE.directors[0],
					" and",
					" ",
					SITE.directors[1],
					". Frames, poles, and tensioners are built here; blades are cut to the belt you actually run."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/about",
					children: ["About the company", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
				})
			})
		] })]
	});
}
function Cta() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-ink text-paper",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl flex-col gap-6 px-4 py-16 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-4xl font-semibold tracking-tight sm:text-5xl",
				children: "Send the belt width. We will draw the scraper."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-lg text-paper/70",
				children: "Pulley diameter, splice type, and the material on the belt are enough to start. Call the works if the conveyor is already running dirty."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "paper",
				size: "lg",
				className: "shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/contact",
					children: "Request a quote"
				})
			})]
		})
	});
}
//#endregion
export { Home as component };
