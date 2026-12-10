import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Y as require_react, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { s as money } from "./router-BFm6zFKi.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ui-C-MwioEV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SEED_QUOTES = [
	{
		symbol: "NVDA",
		name: "Nvidia",
		price: 142.2,
		open: 142.2,
		prev: 142.2
	},
	{
		symbol: "AAPL",
		name: "Apple",
		price: 228.15,
		open: 228.15,
		prev: 228.15
	},
	{
		symbol: "MSFT",
		name: "Microsoft",
		price: 428.4,
		open: 428.4,
		prev: 428.4
	},
	{
		symbol: "BTC",
		name: "Bitcoin",
		price: 96420,
		open: 96420,
		prev: 96420
	},
	{
		symbol: "ETH",
		name: "Ether",
		price: 3624,
		open: 3624,
		prev: 3624
	},
	{
		symbol: "XAU",
		name: "Gold",
		price: 2648,
		open: 2648,
		prev: 2648
	}
];
var quotes = SEED_QUOTES.map((q) => ({ ...q }));
var timer = null;
var listeners = /* @__PURE__ */ new Set();
function tick() {
	quotes = quotes.map((q) => {
		const delta = (Math.random() - .48) * q.price * .0011;
		const price = Math.max(.5, Math.round((q.price + delta) * 100) / 100);
		return {
			...q,
			prev: q.price,
			price
		};
	});
	listeners.forEach((fn) => fn());
}
function useQuotes() {
	const [snap, setSnap] = (0, import_react.useState)(SEED_QUOTES);
	(0, import_react.useEffect)(() => {
		const hear = () => setSnap(quotes.map((q) => ({ ...q })));
		listeners.add(hear);
		if (!timer) timer = setInterval(tick, 1400);
		return () => {
			listeners.delete(hear);
			if (listeners.size === 0 && timer) {
				clearInterval(timer);
				timer = null;
			}
		};
	}, []);
	return snap;
}
function quoteBySymbol(list, symbol) {
	return list.find((q) => q.symbol === symbol) ?? list[0];
}
var TONE = {
	pearl: {
		body: "#f7f7f8",
		glass: "#b7c6d4",
		trim: "#d6d6da"
	},
	navy: {
		body: "#1d3d66",
		glass: "#9eb4c9",
		trim: "#163154"
	},
	silver: {
		body: "#c5c8ce",
		glass: "#d5e2ee",
		trim: "#a8adb6"
	},
	graphite: {
		body: "#3a3d44",
		glass: "#9aabba",
		trim: "#2a2d33"
	}
};
function VehicleArt({ kind, tone, name }) {
	const c = TONE[tone];
	const lift = kind === "suv" || kind === "truck" ? 0 : 16;
	const bed = kind === "truck";
	const low = kind === "roadster";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 640 400",
		className: "h-full w-full",
		role: "img",
		"aria-label": name,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				width: "640",
				height: "400",
				fill: "#ececee"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "320",
				cy: "318",
				rx: "230",
				ry: "16",
				fill: "#141414",
				opacity: "0.08"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: bed ? "M70 250 h150 l28-52 h150 l18 28 h150 c28 0 40 22 36 40 H78 c-18 0-28-10-8-16z" : low ? "M78 246 h120 l70-58 h160 l90 40 h70 c22 8 24 28 8 36 H96 c-22 0-30-8-18-18z" : `M86 ${246 - lift} h130 l62-64 h168 l96 48 h78 c24 6 26 30 6 38 H100 c-24 0-28-12-14-22z`,
				fill: c.body,
				transform: kind === "suv" ? "translate(0 -6)" : void 0
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: low ? "M200 196 h150 l70 28 H250 z" : bed ? "M230 200 h130 l8 22 H248 z" : `M214 ${190 - lift} h156 l78 36 H250 z`,
				fill: c.glass
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "188",
				cy: "286",
				r: "34",
				fill: "#1a1a1a"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "188",
				cy: "286",
				r: "14",
				fill: c.trim
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "468",
				cy: "286",
				r: "34",
				fill: "#1a1a1a"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "468",
				cy: "286",
				r: "14",
				fill: c.trim
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "528",
				y: kind === "suv" ? 196 : 214,
				width: "36",
				height: "12",
				rx: "3",
				fill: "#f8fafc"
			})
		]
	});
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function run(result, ok) {
	if (result) toast.error(result);
	else toast.success(ok);
}
function Card({ children, className = "", flush = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: `rounded-2xl border border-line bg-paper ${flush ? "" : "p-5"} ${className}`,
		children
	});
}
var btnKind = {
	primary: "bg-red-600 text-paper hover:bg-red-700",
	ghost: "bg-canvas text-body hover:bg-line",
	outline: "bg-paper text-body ring-1 ring-inset ring-line hover:bg-canvas",
	quiet: "bg-transparent text-red-600 hover:bg-red-50"
};
function Btn({ children, kind = "primary", type = "button", disabled, onClick, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		disabled,
		onClick,
		className: cn("inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-medium transition-colors disabled:opacity-50", btnKind[kind], className),
		children
	});
}
function TextLink({ to, children, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to,
		className: `inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 text-sm font-medium text-paper hover:bg-red-700 ${className}`,
		children
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mb-1.5 block font-medium text-body",
			children: label
		}), children]
	});
}
var fieldClass = "min-h-11 w-full rounded-xl border border-line bg-paper px-3 text-base text-ink outline-none";
function Money({ value, signed = false, hide = false, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `font-mono tabular-nums ${hide ? "text-ink" : value > 0 && signed ? "text-up" : value < 0 ? "text-red-600" : "text-ink"} ${className}`,
		children: money(value, {
			signed,
			hide
		})
	});
}
function Pill({ children, tone = "neutral" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${{
			neutral: "bg-canvas text-body",
			up: "bg-up-soft text-up",
			warn: "bg-warn-soft text-warn",
			down: "bg-down-soft text-red-600"
		}[tone]}`,
		children
	});
}
function PageIntro({ eyebrow, title, sub, children }) {
	(0, import_react.useEffect)(() => {
		document.title = `${title} · TTSAS`;
	}, [title]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [
				eyebrow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold uppercase tracking-wide text-red-600",
					children: eyebrow
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold tracking-tight text-ink sm:text-3xl",
					children: title
				}),
				sub ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 max-w-xl text-sm leading-relaxed text-muted",
					children: sub
				}) : null
			]
		}), children ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-2",
			children
		}) : null]
	});
}
function Empty({ title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-5 py-10 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-semibold text-ink",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mx-auto mt-1 max-w-sm text-sm text-muted",
			children: body
		})]
	});
}
//#endregion
export { Money as a, TextLink as c, quoteBySymbol as d, run as f, Field as i, VehicleArt as l, Card as n, PageIntro as o, useQuotes as p, Empty as r, Pill as s, Btn as t, fieldClass as u };
