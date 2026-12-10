import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, S as useRouter, Y as require_react, _ as Outlet, b as createRootRoute, f as Scripts, g as createRouter, m as useRouterState, p as HeadContent, v as lazyRouteComponent, x as Link, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as ArrowUpFromLine, E as Car, O as Bell, T as ChartLine, _ as Gift, a as TriangleAlert, d as Plus, f as MessageCircle, g as LayoutDashboard, h as LifeBuoy, i as User, j as ArrowDownToLine, m as LogOut, n as Wallet, o as TrendingUp, p as Menu, t as X, u as Send, v as FileText, w as ChevronDown, x as CreditCard } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BFm6zFKi.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var PLANS = [
	{
		id: "starter",
		name: "Starter",
		blurb: "A short practice term for a first allocation.",
		days: 7,
		daily: .009,
		min: 100,
		max: 2e3
	},
	{
		id: "growth",
		name: "Growth",
		blurb: "Two-week term. The opening desk already holds one of these.",
		days: 14,
		daily: .012,
		min: 500,
		max: 1e4
	},
	{
		id: "prime",
		name: "Prime",
		blurb: "A month-long scripted book for larger practice balances.",
		days: 30,
		daily: .015,
		min: 2e3,
		max: 5e4
	},
	{
		id: "horizon",
		name: "Horizon",
		blurb: "The longest term on the desk, with a steadier scripted yield.",
		days: 60,
		daily: .011,
		min: 5e3,
		max: 1e5
	}
];
var BOTS = [
	{
		id: "pulse",
		name: "Pulse Grid",
		style: "Grid",
		win: 71,
		dailyMin: .8,
		dailyMax: 1.4,
		min: 200,
		blurb: "Buys weakness and sells strength inside a fixed band."
	},
	{
		id: "harbor",
		name: "Harbor Trend",
		style: "Trend",
		win: 66,
		dailyMin: 1.1,
		dailyMax: 1.9,
		min: 500,
		blurb: "Stays with the tape when the session trend is clean."
	},
	{
		id: "night",
		name: "Night Range",
		style: "Range",
		win: 78,
		dailyMin: .6,
		dailyMax: 1.1,
		min: 150,
		blurb: "Quiet overnight book. Smaller scripted yield, higher hit rate."
	},
	{
		id: "apex",
		name: "Apex Break",
		style: "Breakout",
		win: 64,
		dailyMin: 1.4,
		dailyMax: 2.4,
		min: 1e3,
		blurb: "Takes the first push out of a range. Wider swings."
	}
];
var TRADERS = [
	{
		id: "amara",
		name: "Amara Cole",
		win: 74,
		followers: 12840,
		rating: 4.8,
		price: 250,
		focus: "Large-cap momentum"
	},
	{
		id: "leo",
		name: "Leo Park",
		win: 69,
		followers: 8420,
		rating: 4.6,
		price: 180,
		focus: "Index futures"
	},
	{
		id: "nia",
		name: "Nia Okonkwo",
		win: 81,
		followers: 22100,
		rating: 4.9,
		price: 420,
		focus: "Metals and FX"
	},
	{
		id: "chris",
		name: "Chris Adeyemi",
		win: 63,
		followers: 3104,
		rating: 4.4,
		price: 120,
		focus: "Crypto majors"
	}
];
var CARS = [
	{
		slug: "lumen-s",
		name: "Lumen S",
		year: 2026,
		transmission: "Automatic",
		range: "320 mi",
		zero: "4.9s",
		drive: "Dual motor",
		tone: "pearl",
		kind: "sedan",
		price: 42900,
		sale: 39400,
		featured: true,
		blurb: "The everyday sedan. Low nose, quiet cabin, and a long electric range."
	},
	{
		slug: "lumen-x",
		name: "Lumen X",
		year: 2026,
		transmission: "Automatic",
		range: "300 mi",
		zero: "5.4s",
		drive: "Dual motor",
		tone: "navy",
		kind: "suv",
		price: 54200,
		featured: true,
		blurb: "A tall crossover with a flat floor and a rear cargo well."
	},
	{
		slug: "lumen-r",
		name: "Lumen R",
		year: 2025,
		transmission: "Automatic",
		range: "280 mi",
		zero: "3.6s",
		drive: "Tri motor",
		tone: "silver",
		kind: "roadster",
		price: 68e3,
		blurb: "Two seats, a short wheelbase, and the quickest Lumen in the garage."
	},
	{
		slug: "lumen-h",
		name: "Lumen H",
		year: 2026,
		transmission: "Automatic",
		range: "260 mi",
		zero: "4.8s",
		drive: "Dual motor",
		tone: "graphite",
		kind: "truck",
		price: 61500,
		sale: 57900,
		featured: true,
		blurb: "A covered-bed utility with a lockable frunk and a tow-ready rear."
	}
];
var GIVEAWAYS = [
	{
		id: "friday",
		name: "Friday desk draw",
		cost: 0,
		prize: 150,
		ends: "2026-12-11T18:00:00.000Z",
		blurb: "Free entry. A small practice bonus if the demo draw lands.",
		odds: .55
	},
	{
		id: "sprint",
		name: "Member sprint",
		cost: 20,
		prize: 400,
		ends: "2026-12-18T18:00:00.000Z",
		blurb: "A paid practice ticket. The prize credits your active account.",
		odds: .28
	},
	{
		id: "garage",
		name: "Garage key",
		cost: 75,
		prize: 1500,
		ends: "2026-12-28T18:00:00.000Z",
		blurb: "The month-end garage draw. Still only desk credit — not a vehicle.",
		odds: .12
	}
];
var TIERS = [
	{
		id: "pulse",
		name: "Pulse",
		price: 49,
		perks: [
			"Desk badge for 30 days",
			"Referral bonus bumped in the demo",
			"Signal meter starts higher"
		]
	},
	{
		id: "current",
		name: "Current",
		price: 149,
		perks: [
			"Everything in Pulse",
			"Priority line in support notes",
			"A stronger scripted signal"
		]
	},
	{
		id: "apex",
		name: "Apex",
		price: 399,
		perks: [
			"Everything in Current",
			"Featured mark on your account card",
			"Highest demo signal band"
		]
	}
];
function vehiclePrice(car) {
	return car.sale ?? car.price;
}
function planById(id) {
	return PLANS.find((p) => p.id === id);
}
function uid() {
	return Math.random().toString(36).slice(2, 10);
}
function round2(n) {
	return Math.round(n * 100) / 100;
}
function cashOf(s) {
	return s.mode === "live" ? s.live : s.demo;
}
function seed() {
	const steps = [
		{
			type: "deposit",
			title: "Deposit",
			amount: 14e3,
			at: "2026-11-20T09:00:00.000Z"
		},
		{
			type: "bonus",
			title: "Welcome bonus",
			amount: 250,
			at: "2026-11-28T10:00:00.000Z"
		},
		{
			type: "investment",
			title: "Growth plan",
			amount: -2e3,
			at: "2026-11-29T09:00:00.000Z"
		},
		{
			type: "profit",
			title: "Scripted yield",
			amount: 640,
			at: "2026-12-01T08:00:00.000Z"
		},
		{
			type: "trade",
			title: "Buy NVDA",
			amount: -1420,
			at: "2026-12-02T13:10:00.000Z"
		},
		{
			type: "withdrawal",
			title: "Withdrawal",
			amount: -800,
			at: "2026-12-02T16:40:00.000Z"
		},
		{
			type: "referral",
			title: "Referral bonus",
			amount: 180,
			at: "2026-12-03T11:20:00.000Z"
		},
		{
			type: "deposit",
			title: "Deposit",
			amount: 1990,
			at: "2026-12-04T09:10:00.000Z"
		}
	];
	let bal = 0;
	const liveTxs = steps.map((step) => {
		bal = round2(bal + step.amount);
		return {
			id: uid(),
			type: step.type,
			title: step.title,
			amount: step.amount,
			pnl: step.pnl,
			balanceAfter: bal,
			createdAt: step.at,
			mode: "live"
		};
	});
	return {
		name: "Jordan Hale",
		email: "jordan.hale@demo.ttsas",
		memberNo: "TS-10428",
		joinedAt: "2026-08-12T09:00:00.000Z",
		kyc: "unverified",
		mode: "live",
		hideBalance: false,
		live: bal,
		demo: 1e5,
		referrals: 3,
		code: "JH10428",
		vip: null,
		walletOn: false,
		positions: [{
			id: "pos-growth",
			planId: "growth",
			name: "Growth",
			amount: 2e3,
			dailyRate: .012,
			profit: 86.4,
			startedAt: "2026-11-29T09:00:00.000Z",
			expiresAt: "2026-12-13T09:00:00.000Z",
			mode: "live"
		}],
		bots: [],
		copies: [],
		holdings: [{
			id: "hold-nvda",
			symbol: "NVDA",
			qty: 10,
			entry: 142,
			mode: "live"
		}],
		reservations: [],
		giveaways: [],
		drawn: [],
		tickets: [],
		notes: [{
			id: "n1",
			title: "Deposit posted",
			body: "A practice deposit of $1,990.00 is on the live ledger.",
			createdAt: "2026-12-04T09:10:00.000Z",
			read: false
		}, {
			id: "n2",
			title: "Identity still open",
			body: "Verify the account to unlock withdrawals on this desk.",
			createdAt: "2026-12-03T09:00:00.000Z",
			read: false
		}],
		txs: [{
			id: "demo-fund",
			type: "deposit",
			title: "Demo funding",
			amount: 1e5,
			balanceAfter: 1e5,
			createdAt: "2026-11-20T09:00:00.000Z",
			mode: "demo"
		}, ...liveTxs.reverse()],
		lastAccrual: "2026-12-04T12:00:00.000Z"
	};
}
function note(title, body) {
	return {
		id: uid(),
		title,
		body,
		createdAt: (/* @__PURE__ */ new Date()).toISOString(),
		read: false
	};
}
function append(s, delta, tx, patch, extra) {
	const next = round2(cashOf(s) + delta);
	const createdAt = (/* @__PURE__ */ new Date()).toISOString();
	const row = {
		id: uid(),
		type: tx.type,
		title: tx.title,
		amount: round2(delta),
		pnl: tx.pnl,
		balanceAfter: next,
		createdAt,
		mode: s.mode
	};
	const balPatch = s.mode === "live" ? { live: next } : { demo: next };
	const notes = extra ? [note(extra.title, extra.body), ...s.notes].slice(0, 40) : s.notes;
	return {
		...s,
		...patch,
		...balPatch,
		notes,
		txs: [row, ...s.txs].slice(0, 300)
	};
}
function sameMode(row, mode) {
	return row.mode === mode;
}
function totals(s) {
	const rows = s.txs.filter((t) => t.mode === s.mode);
	let deposit = 0;
	let withdrawal = 0;
	let profit = 0;
	let bonus = 0;
	for (const t of rows) {
		if (t.type === "deposit") deposit += t.amount;
		if (t.type === "withdrawal") withdrawal += Math.abs(t.amount);
		if (t.type === "profit") profit += t.amount;
		if (t.pnl) profit += t.pnl;
		if (t.type === "bonus" || t.type === "referral") bonus += t.amount;
	}
	return {
		deposit: round2(deposit),
		withdrawal: round2(withdrawal),
		profit: round2(profit),
		bonus: round2(bonus)
	};
}
function signalScore(s) {
	let score = 22;
	if (s.kyc === "verified") score += 18;
	if (s.kyc === "pending") score += 6;
	if (cashOf(s) > 1e3) score += 14;
	if (s.positions.some((p) => sameMode(p, s.mode))) score += 16;
	if (s.bots.some((b) => sameMode(b, s.mode)) || s.copies.some((c) => sameMode(c, s.mode))) score += 12;
	if (s.holdings.some((h) => sameMode(h, s.mode))) score += 8;
	if (s.vip?.id === "pulse") score += 4;
	if (s.vip?.id === "current") score += 8;
	if (s.vip?.id === "apex") score += 12;
	score = Math.max(8, Math.min(96, score));
	if (score < 45) return {
		score,
		label: "Weak Signal",
		hint: "Trade conservatively while your account signal is low."
	};
	if (score < 72) return {
		score,
		label: "Moderate Signal",
		hint: "Conditions are workable — keep position sizes measured."
	};
	return {
		score,
		label: "Strong Signal",
		hint: "Conditions on your account are favourable right now."
	};
}
var DATA_KEYS = [
	"name",
	"email",
	"memberNo",
	"joinedAt",
	"kyc",
	"mode",
	"hideBalance",
	"live",
	"demo",
	"referrals",
	"code",
	"vip",
	"walletOn",
	"positions",
	"bots",
	"copies",
	"holdings",
	"reservations",
	"giveaways",
	"drawn",
	"tickets",
	"notes",
	"txs",
	"lastAccrual"
];
var useDesk = create()(persist((set, get) => ({
	...seed(),
	accrue: () => {
		const s = get();
		const now = Date.now();
		const elapsed = Math.min(now - new Date(s.lastAccrual).getTime(), 1728e5);
		if (elapsed < 6e4) return;
		const days = elapsed / 864e5;
		const positions = s.positions.map((p) => ({ ...p }));
		const bots = s.bots.map((b) => ({ ...b }));
		const copies = s.copies.map((c) => ({ ...c }));
		const buckets = {
			live: 0,
			demo: 0
		};
		for (const p of positions) {
			if (new Date(p.expiresAt).getTime() <= now) continue;
			const gain = round2(p.amount * p.dailyRate * days);
			if (gain <= 0) continue;
			p.profit = round2(p.profit + gain);
			buckets[p.mode] = round2(buckets[p.mode] + gain);
		}
		for (const b of bots) {
			const gain = round2(b.amount * b.dailyRate * days);
			if (gain <= 0) continue;
			b.profit = round2(b.profit + gain);
			buckets[b.mode] = round2(buckets[b.mode] + gain);
		}
		for (const c of copies) {
			const gain = round2(c.stake * c.dailyRate * days);
			if (gain <= 0) continue;
			c.profit = round2(c.profit + gain);
			buckets[c.mode] = round2(buckets[c.mode] + gain);
		}
		let live = s.live;
		let demo = s.demo;
		const extra = [];
		["live", "demo"].forEach((mode) => {
			const gain = buckets[mode];
			if (gain <= 0) return;
			if (mode === "live") live = round2(live + gain);
			else demo = round2(demo + gain);
			extra.push({
				id: uid(),
				type: "profit",
				title: "Scripted yield",
				amount: gain,
				balanceAfter: mode === "live" ? live : demo,
				createdAt: (/* @__PURE__ */ new Date()).toISOString(),
				mode
			});
		});
		set({
			positions,
			bots,
			copies,
			live,
			demo,
			lastAccrual: (/* @__PURE__ */ new Date()).toISOString(),
			txs: [...extra, ...s.txs].slice(0, 300)
		});
	},
	toggleHide: () => set((s) => ({ hideBalance: !s.hideBalance })),
	setMode: (mode) => set({ mode }),
	deposit: (amount) => {
		if (!Number.isFinite(amount) || amount < 50) return "Enter at least $50.";
		if (amount > 25e4) return "Demo deposits are capped at $250,000.";
		set((s) => append(s, amount, {
			type: "deposit",
			title: "Deposit"
		}, {}, {
			title: "Deposit posted",
			body: "Practice funds were added to the active account. Nothing was charged."
		}));
		return null;
	},
	withdraw: (amount) => {
		const s = get();
		if (s.kyc !== "verified") return "Verify your identity before withdrawing.";
		if (!Number.isFinite(amount) || amount < 20) return "Enter at least $20.";
		if (amount > cashOf(s)) return "That is more than the active balance.";
		set((st) => append(st, -amount, {
			type: "withdrawal",
			title: "Withdrawal"
		}, {}, {
			title: "Withdrawal posted",
			body: "The practice ledger was debited. No real payout was sent."
		}));
		return null;
	},
	buyPlan: (planId, amount) => {
		const plan = PLANS.find((p) => p.id === planId);
		if (!plan) return "Unknown plan.";
		if (!Number.isFinite(amount) || amount < plan.min || amount > plan.max) return `Use an amount between $${plan.min.toLocaleString()} and $${plan.max.toLocaleString()}.`;
		const s = get();
		if (cashOf(s) < amount) return "Not enough balance on this account.";
		const start = /* @__PURE__ */ new Date();
		const pos = {
			id: uid(),
			planId: plan.id,
			name: plan.name,
			amount: round2(amount),
			dailyRate: plan.daily,
			profit: 0,
			startedAt: start.toISOString(),
			expiresAt: new Date(start.getTime() + plan.days * 864e5).toISOString(),
			mode: s.mode
		};
		set((st) => append(st, -amount, {
			type: "investment",
			title: `${plan.name} plan`
		}, { positions: [pos, ...st.positions] }, {
			title: "Plan opened",
			body: `${plan.name} is active on the ${st.mode} account.`
		}));
		return null;
	},
	closePlan: (id) => {
		const s = get();
		const pos = s.positions.find((p) => p.id === id);
		if (!pos) return "That plan is already closed.";
		if (pos.mode !== s.mode) return `Switch to the ${pos.mode} account to close it.`;
		set((st) => append(st, pos.amount, {
			type: "investment",
			title: `Closed ${pos.name}`
		}, { positions: st.positions.filter((p) => p.id !== id) }, {
			title: "Plan closed",
			body: "Principal returned to the active balance. Yield already credited stays."
		}));
		return null;
	},
	startBot: (botId, amount) => {
		const bot = BOTS.find((b) => b.id === botId);
		if (!bot) return "Unknown bot.";
		if (!Number.isFinite(amount) || amount < bot.min) return `Minimum for ${bot.name} is $${bot.min}.`;
		const s = get();
		if (cashOf(s) < amount) return "Not enough balance on this account.";
		if (s.bots.some((b) => b.botId === botId && b.mode === s.mode)) return "That bot is already running here.";
		const slot = {
			id: uid(),
			botId,
			name: bot.name,
			amount: round2(amount),
			profit: 0,
			dailyRate: (bot.dailyMin + bot.dailyMax) / 200,
			startedAt: (/* @__PURE__ */ new Date()).toISOString(),
			mode: s.mode
		};
		set((st) => append(st, -amount, {
			type: "investment",
			title: `${bot.name}`
		}, { bots: [slot, ...st.bots] }));
		return null;
	},
	stopBot: (id) => {
		const s = get();
		const slot = s.bots.find((b) => b.id === id);
		if (!slot) return "That bot is not running.";
		if (slot.mode !== s.mode) return `Switch to the ${slot.mode} account to stop it.`;
		set((st) => append(st, slot.amount, {
			type: "investment",
			title: `Stopped ${slot.name}`
		}, { bots: st.bots.filter((b) => b.id !== id) }));
		return null;
	},
	copyTrader: (traderId, stake) => {
		const trader = TRADERS.find((t) => t.id === traderId);
		if (!trader) return "Unknown trader.";
		if (!Number.isFinite(stake) || stake < trader.price) return `Minimum stake is $${trader.price}.`;
		const s = get();
		if (cashOf(s) < stake) return "Not enough balance on this account.";
		if (s.copies.some((c) => c.traderId === traderId && c.mode === s.mode)) return "You are already copying this trader.";
		const slot = {
			id: uid(),
			traderId,
			name: trader.name,
			stake: round2(stake),
			profit: 0,
			dailyRate: trader.win / 100 * .008,
			startedAt: (/* @__PURE__ */ new Date()).toISOString(),
			mode: s.mode
		};
		set((st) => append(st, -stake, {
			type: "investment",
			title: `Copy ${trader.name}`
		}, { copies: [slot, ...st.copies] }));
		return null;
	},
	stopCopy: (id) => {
		const s = get();
		const slot = s.copies.find((c) => c.id === id);
		if (!slot) return "That copy is already closed.";
		if (slot.mode !== s.mode) return `Switch to the ${slot.mode} account to stop it.`;
		set((st) => append(st, slot.stake, {
			type: "investment",
			title: `Stopped copy ${slot.name}`
		}, { copies: st.copies.filter((c) => c.id !== id) }));
		return null;
	},
	buyShares: (symbol, qty, price) => {
		if (!Number.isFinite(qty) || qty <= 0) return "Enter a quantity.";
		if (!Number.isFinite(price) || price <= 0) return "Price is unavailable.";
		const cost = round2(qty * price);
		const s = get();
		if (cashOf(s) < cost) return "Not enough balance for that order.";
		const prev = s.holdings.find((h) => h.symbol === symbol && h.mode === s.mode);
		const holdings = prev ? s.holdings.map((h) => h.id === prev.id ? {
			...h,
			qty: round2(h.qty + qty),
			entry: round2((h.entry * h.qty + price * qty) / (h.qty + qty))
		} : h) : [{
			id: uid(),
			symbol,
			qty: round2(qty),
			entry: price,
			mode: s.mode
		}, ...s.holdings];
		set((st) => append(st, -cost, {
			type: "trade",
			title: `Buy ${symbol}`
		}, { holdings }));
		return null;
	},
	sellShares: (symbol, qty, price) => {
		if (!Number.isFinite(qty) || qty <= 0) return "Enter a quantity.";
		const s = get();
		const prev = s.holdings.find((h) => h.symbol === symbol && h.mode === s.mode);
		if (!prev || prev.qty + 1e-9 < qty) return "You do not hold enough of that symbol.";
		const proceeds = round2(qty * price);
		const pnl = round2((price - prev.entry) * qty);
		const left = round2(prev.qty - qty);
		const holdings = left <= 1e-4 ? s.holdings.filter((h) => h.id !== prev.id) : s.holdings.map((h) => h.id === prev.id ? {
			...h,
			qty: left
		} : h);
		set((st) => append(st, proceeds, {
			type: "trade",
			title: `Sell ${symbol}`,
			pnl
		}, { holdings }));
		return null;
	},
	reserve: (car) => {
		const s = get();
		if (s.reservations.some((r) => r.slug === car.slug && r.mode === s.mode)) return "You already hold this vehicle.";
		const hold = round2(vehiclePrice(car) * .02);
		if (cashOf(s) < hold) return "Not enough balance for the 2% hold.";
		const row = {
			id: uid(),
			slug: car.slug,
			name: car.name,
			hold,
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			mode: s.mode
		};
		set((st) => append(st, -hold, {
			type: "hold",
			title: `Hold · ${car.name}`
		}, { reservations: [row, ...st.reservations] }, {
			title: "Vehicle reserved",
			body: `${car.name} has a refundable practice hold.`
		}));
		return null;
	},
	release: (slug) => {
		const s = get();
		const row = s.reservations.find((r) => r.slug === slug && r.mode === s.mode);
		if (!row) return "No hold on this account.";
		set((st) => append(st, row.hold, {
			type: "hold",
			title: `Released · ${row.name}`
		}, { reservations: st.reservations.filter((r) => r.id !== row.id) }));
		return null;
	},
	enterGiveaway: (id, cost) => {
		const s = get();
		if (s.giveaways.includes(id)) return "You are already entered.";
		if (s.drawn.includes(id)) return "That draw has already been run.";
		if (cost > 0 && cashOf(s) < cost) return "Not enough balance for the ticket.";
		if (cost > 0) set((st) => append(st, -cost, {
			type: "fee",
			title: "Giveaway ticket"
		}, { giveaways: [...st.giveaways, id] }));
		else set((st) => ({ giveaways: [...st.giveaways, id] }));
		return null;
	},
	drawGiveaway: (id, prize, odds) => {
		const s = get();
		if (!s.giveaways.includes(id)) return "Enter the draw first.";
		if (s.drawn.includes(id)) return "You already ran this demo draw.";
		if (!(Math.random() < odds)) {
			set((st) => ({
				drawn: [...st.drawn, id],
				notes: [note("Draw result", "No prize this time. The ticket stays on your history."), ...st.notes]
			}));
			return "NO_PRIZE";
		}
		set((st) => append(st, prize, {
			type: "bonus",
			title: "Giveaway prize"
		}, { drawn: [...st.drawn, id] }, {
			title: "Draw won",
			body: "Practice credit was added to the active account."
		}));
		return null;
	},
	buyVip: (id, name, price) => {
		const s = get();
		if (s.vip?.id === id) return "That membership is already active.";
		if (cashOf(s) < price) return "Not enough balance for this card.";
		const expires = new Date(Date.now() + 2592e6).toISOString();
		set((st) => append(st, -price, {
			type: "fee",
			title: `${name} membership`
		}, { vip: {
			id,
			name,
			expiresAt: expires
		} }, {
			title: "Membership active",
			body: `${name} runs for 30 days on this desk.`
		}));
		return null;
	},
	connectWallet: () => set((s) => ({
		walletOn: true,
		notes: [note("Wallet linked", "A simulated wallet label is on file. It cannot receive real coins."), ...s.notes]
	})),
	disconnectWallet: () => set({ walletOn: false }),
	saveProfile: (name, email) => {
		if (name.trim().length < 2) return "Enter your name.";
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && !email.trim().endsWith("@demo.ttsas")) return "Enter an email address.";
		set({
			name: name.trim(),
			email: email.trim()
		});
		return null;
	},
	submitKyc: () => {
		if (get().kyc === "verified") return "This account is already verified.";
		set((st) => ({
			kyc: "pending",
			notes: [note("Verification submitted", "A reviewer would normally take this from here. You can complete the demo review now."), ...st.notes]
		}));
		return null;
	},
	approveKyc: () => set((s) => ({
		kyc: "verified",
		notes: [note("Identity confirmed", "Withdrawals are unlocked on this practice desk."), ...s.notes]
	})),
	addTicket: (subject, body) => {
		if (subject.trim().length < 3) return "Add a subject.";
		if (body.trim().length < 8) return "Add a few more words so the note is useful.";
		const createdAt = (/* @__PURE__ */ new Date()).toISOString();
		const reply = "Saved on this device. A live desk would route this to a person — nothing left the browser.";
		const ticket = {
			id: uid(),
			subject: subject.trim(),
			body: body.trim(),
			status: "answered",
			createdAt,
			reply
		};
		set((s) => ({
			tickets: [ticket, ...s.tickets],
			notes: [note("Support reply", reply), ...s.notes]
		}));
		return null;
	},
	simulateReferral: () => {
		set((s) => append(s, 25, {
			type: "referral",
			title: "Referral bonus"
		}, { referrals: s.referrals + 1 }, {
			title: "New referral",
			body: "A practice signup credited $25 to the active account."
		}));
	},
	markAllRead: () => set((s) => ({ notes: s.notes.map((n) => ({
		...n,
		read: true
	})) })),
	markRead: (id) => set((s) => ({ notes: s.notes.map((n) => n.id === id ? {
		...n,
		read: true
	} : n) })),
	reset: () => set(seed())
}), {
	name: "ttsas-desk-v1",
	skipHydration: true,
	partialize: (s) => {
		const out = {};
		for (const key of DATA_KEYS) out[key] = s[key];
		return out;
	}
}));
function money(n, opts) {
	if (opts?.hide) return "••••••";
	const abs = new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD"
	}).format(Math.abs(n));
	if (opts?.signed) {
		if (n > 0) return `+${abs}`;
		if (n < 0) return `−${abs}`;
		return abs;
	}
	return n < 0 ? `−${abs}` : abs;
}
function compact(n) {
	return new Intl.NumberFormat("en-US", {
		notation: "compact",
		maximumFractionDigits: 1
	}).format(n);
}
function fmtDate(iso) {
	return new Date(iso).toLocaleDateString("en-GB", {
		day: "2-digit",
		month: "short",
		year: "numeric"
	});
}
function fmtWhen(iso) {
	return new Date(iso).toLocaleString("en-GB", {
		day: "2-digit",
		month: "short",
		hour: "2-digit",
		minute: "2-digit"
	});
}
function pct(n, digits = 1) {
	return `${(n * 100).toFixed(digits)}%`;
}
var NAV = [
	{
		label: "Dashboard",
		icon: LayoutDashboard,
		to: "/"
	},
	{
		label: "Account Statement",
		icon: FileText,
		to: "/statement"
	},
	{
		label: "Investments",
		icon: TrendingUp,
		children: [{
			label: "My Plans",
			to: "/investments"
		}, {
			label: "Buy a Plan",
			to: "/plans"
		}]
	},
	{
		label: "Car Inventory",
		icon: Car,
		to: "/cars"
	},
	{
		label: "VIP Cards",
		icon: CreditCard,
		to: "/vip"
	},
	{
		label: "Giveaways",
		icon: Gift,
		to: "/giveaways"
	},
	{
		label: "Trading",
		icon: ChartLine,
		children: [
			{
				label: "Quick Trade",
				to: "/trade"
			},
			{
				label: "Trading Bots",
				to: "/bots"
			},
			{
				label: "Copy Trading",
				to: "/copy"
			}
		]
	},
	{
		label: "Wallet & Finance",
		icon: Wallet,
		children: [
			{
				label: "Deposits",
				to: "/deposits"
			},
			{
				label: "Withdrawals",
				to: "/withdrawals"
			},
			{
				label: "Connect Wallet",
				to: "/wallet"
			}
		]
	},
	{
		label: "Account",
		icon: User,
		children: [
			{
				label: "Profile",
				to: "/account"
			},
			{
				label: "Verify Identity",
				to: "/verify"
			},
			{
				label: "Refer & Earn",
				to: "/refer"
			}
		]
	},
	{
		label: "Support",
		icon: LifeBuoy,
		to: "/support"
	}
];
function onPath(path, to) {
	if (to === "/") return path === "/";
	return path === to || path.startsWith(`${to}/`);
}
function replyTo(text) {
	const t = text.toLowerCase();
	if (t.includes("deposit")) return "Deposits here are practice credit. Use Deposit — nothing is charged.";
	if (t.includes("withdraw")) return "Verify identity first. Withdrawals only move the practice ledger.";
	if (t.includes("plan") || t.includes("invest")) return "Buy a Plan locks practice funds for a term. Yield is scripted, not a market return.";
	if (t.includes("car") || t.includes("vehicle") || t.includes("lumen")) return "The garage lists four Lumen vehicles. Reserving places a 2% refundable hold.";
	if (t.includes("vip")) return "VIP cards are 30-day desk badges paid from the practice balance.";
	return "I can walk through deposits, plans, the garage, or verification. Nothing you type leaves this browser.";
}
function DeskShell({ children }) {
	const path = useRouterState({ select: (s) => s.location.pathname });
	const desk = useDesk();
	const unread = desk.notes.filter((n) => !n.read).length;
	const balance = cashOf(desk);
	const [nav, setNav] = (0, import_react.useState)(false);
	const [acct, setAcct] = (0, import_react.useState)(false);
	const [bell, setBell] = (0, import_react.useState)(false);
	const [sheet, setSheet] = (0, import_react.useState)(false);
	const [chat, setChat] = (0, import_react.useState)(false);
	const [confirm, setConfirm] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [thread, setThread] = (0, import_react.useState)([{
		from: "desk",
		text: "Send a message and we will answer from the practice desk."
	}]);
	(0, import_react.useEffect)(() => {
		Promise.resolve(useDesk.persist.rehydrate()).finally(() => {
			useDesk.getState().accrue();
		});
	}, []);
	(0, import_react.useEffect)(() => {
		setNav(false);
		setAcct(false);
		setBell(false);
		setSheet(false);
	}, [path]);
	(0, import_react.useEffect)(() => {
		function onKey(e) {
			if (e.key === "Escape") {
				setNav(false);
				setSheet(false);
				setChat(false);
				setAcct(false);
				setBell(false);
				setConfirm(false);
			}
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	function sendChat() {
		const text = draft.trim();
		if (!text) return;
		setThread((t) => [
			...t,
			{
				from: "me",
				text
			},
			{
				from: "desk",
				text: replyTo(text)
			}
		]);
		setDraft("");
	}
	const sidebar = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border-b border-line p-4 md:hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold uppercase tracking-wide text-muted",
					children: "Account balance"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 font-mono text-lg font-semibold tabular-nums",
					children: money(balance, { hide: desk.hideBalance })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModeSwitch, {})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			className: "flex-1 space-y-1 overflow-y-auto p-3 pb-28",
			"aria-label": "Main navigation",
			children: [NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavBlock, {
				item,
				path
			}, item.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setConfirm(true),
				className: "mt-3 flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm text-red-600 hover:bg-red-50",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), "Sign out"]
			})]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-canvas text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
				theme: "light",
				position: "top-center"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex h-16 items-center gap-2 px-3 md:h-20 md:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "inline-flex size-11 items-center justify-center rounded-xl hover:bg-canvas md:hidden",
							"aria-label": "Open menu",
							onClick: () => setNav(true),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "flex min-w-0 items-center gap-2",
							"aria-label": "Home",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-8 shrink-0 place-items-center rounded-lg bg-red-600 text-paper",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-paper" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate text-base font-bold tracking-tight",
								children: "TTSAS"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto hidden min-w-0 text-center md:block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-muted",
								children: "Account balance"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-sm font-semibold tabular-nums",
								children: [money(balance, { hide: desk.hideBalance }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-2 text-xs font-sans font-medium uppercase text-muted",
									children: desk.mode
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ml-auto flex items-center gap-1 sm:gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mr-1 font-mono text-sm font-semibold tabular-nums md:hidden",
									children: money(balance, { hide: desk.hideBalance })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/trade",
									className: "hidden min-h-11 items-center rounded-xl bg-red-600 px-4 text-sm font-medium text-paper hover:bg-red-700 sm:inline-flex",
									children: "Quick Trade"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "relative inline-flex size-11 items-center justify-center rounded-xl hover:bg-canvas",
										"aria-label": "Notifications",
										"aria-expanded": bell,
										onClick: () => {
											setBell((v) => !v);
											setAcct(false);
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-5" }), unread > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute right-2 top-2 grid min-w-4 place-items-center rounded-full bg-red-600 px-1 text-xs font-bold text-paper",
											children: unread > 9 ? "9" : unread
										}) : null]
									}), bell ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute right-0 z-50 mt-2 w-80 rounded-2xl border border-line bg-paper p-2 shadow-lg",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between px-2 py-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-semibold",
													children: "Notifications"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													className: "text-xs font-medium text-red-600",
													onClick: () => desk.markAllRead(),
													children: "Mark all read"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "max-h-80 overflow-y-auto",
												children: desk.notes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "px-2 py-8 text-center text-sm text-muted",
													children: "No notifications yet"
												}) : desk.notes.slice(0, 6).map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => desk.markRead(n.id),
													className: "block w-full rounded-xl px-2 py-2 text-left hover:bg-canvas",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-sm font-medium",
														children: n.title
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-muted",
														children: n.body
													})]
												}, n.id))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/notifications",
												className: "block px-2 py-2 text-center text-sm font-medium text-red-600",
												children: "View all notifications"
											})
										]
									}) : null]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative hidden sm:block",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "flex min-h-11 items-center gap-2 rounded-xl px-2 hover:bg-canvas",
										"aria-label": "Account menu",
										"aria-expanded": acct,
										onClick: () => {
											setAcct((v) => !v);
											setBell(false);
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "grid size-8 place-items-center rounded-full bg-red-50 text-sm font-semibold text-red-600",
											children: desk.name.slice(0, 1)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "hidden text-left lg:block",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block max-w-36 truncate text-sm font-medium leading-tight",
												children: desk.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-xs text-muted",
												children: "Trading account"
											})]
										})]
									}), acct ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute right-0 z-50 mt-2 w-56 rounded-2xl border border-line bg-paper p-2 shadow-lg",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/account",
												className: "block rounded-xl px-3 py-2 text-sm hover:bg-canvas",
												children: "Profile"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/statement",
												className: "block rounded-xl px-3 py-2 text-sm hover:bg-canvas",
												children: "Account statement"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/verify",
												className: "block rounded-xl px-3 py-2 text-sm hover:bg-canvas",
												children: "Verify identity"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setConfirm(true),
												className: "block w-full rounded-xl px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50",
												children: "Sign out"
											})
										]
									}) : null]
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:pl-72",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
						className: "fixed bottom-0 left-0 top-16 z-40 hidden w-72 overflow-hidden border-r border-line bg-paper md:top-20 md:block",
						children: sidebar
					}),
					nav ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "fixed inset-0 z-50 md:hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "absolute inset-0 bg-ink/40",
							"aria-label": "Close menu",
							onClick: () => setNav(false)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
							className: "absolute bottom-0 left-0 top-0 w-72 overflow-hidden bg-paper",
							children: sidebar
						})]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
						className: "mx-auto min-w-0 max-w-7xl px-4 py-5 pb-40 md:px-6 md:pb-10",
						children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mx-auto mt-10 max-w-3xl text-center text-xs leading-relaxed text-faint",
							children: "Practice ledger stored on this device. Yields, trades, holds and payouts are simulated. TTSAS is not a broker and is not affiliated with Tesla."
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "fixed inset-x-0 bottom-0 z-30 flex items-end justify-between border-t border-line bg-paper/95 px-4 pb-3 pt-2 backdrop-blur md:hidden",
				"aria-label": "Quick navigation",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dock, {
						to: "/",
						label: "Home",
						icon: LayoutDashboard,
						on: path === "/"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dock, {
						to: "/deposits",
						label: "Deposit",
						icon: ArrowDownToLine,
						on: path === "/deposits"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative w-14",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Quick actions",
							onClick: () => setSheet(true),
							className: "absolute -top-6 left-1/2 grid size-14 -translate-x-1/2 place-items-center rounded-full border-4 border-paper bg-red-600 text-paper shadow-lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-6" })
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dock, {
						to: "/account",
						label: "Profile",
						icon: User,
						on: path === "/account"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dock, {
						to: "/support",
						label: "Support",
						icon: LifeBuoy,
						on: path === "/support"
					})
				]
			}),
			sheet ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-50 md:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "absolute inset-0 bg-ink/40",
					"aria-label": "Close quick actions",
					onClick: () => setSheet(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-x-4 bottom-24 rounded-2xl border border-line bg-paper p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-semibold",
							children: "Quick actions"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 px-2 text-sm text-muted",
							onClick: () => setSheet(false),
							children: "Close"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quick, {
								to: "/trade",
								label: "Trade",
								icon: ChartLine
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quick, {
								to: "/deposits",
								label: "Deposit",
								icon: ArrowDownToLine
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quick, {
								to: "/withdrawals",
								label: "Withdraw",
								icon: ArrowUpFromLine
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quick, {
								to: "/plans",
								label: "Buy a plan",
								icon: TrendingUp
							})
						]
					})]
				})]
			}) : null,
			confirm ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-50 grid place-items-center px-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "absolute inset-0 bg-ink/40",
					"aria-label": "Cancel sign out",
					onClick: () => setConfirm(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-full max-w-sm rounded-2xl border border-line bg-paper p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-semibold",
							children: "Sign out of this desk?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: "There is no separate login. Signing out resets the practice ledger on this device back to the opening balances."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 flex-1 rounded-xl bg-canvas text-sm font-medium",
								onClick: () => setConfirm(false),
								children: "Stay"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 flex-1 rounded-xl bg-red-600 text-sm font-medium text-paper",
								onClick: () => {
									desk.reset();
									setConfirm(false);
								},
								children: "Reset desk"
							})]
						})
					]
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed bottom-24 right-3 z-40 md:bottom-6 md:right-6",
				children: [chat ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex max-h-96 w-80 max-w-full flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between bg-red-600 px-4 py-3 text-paper",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold",
								children: "Support"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Close chat",
								onClick: () => setChat(false),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex max-h-72 flex-col gap-2 overflow-y-auto px-3 py-3",
							children: thread.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm ${m.from === "me" ? "ml-auto bg-red-600 text-paper" : "bg-canvas text-ink"}`,
								children: m.text
							}, i))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "flex items-end gap-2 border-t border-line p-2",
							onSubmit: (e) => {
								e.preventDefault();
								sendChat();
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "sr-only",
									htmlFor: "chat-draft",
									children: "Message"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "chat-draft",
									value: draft,
									onChange: (e) => setDraft(e.target.value),
									placeholder: "Type a message…",
									className: "min-h-11 flex-1 rounded-xl border border-line px-3 text-base"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									"aria-label": "Send",
									className: "grid size-11 place-items-center rounded-xl bg-red-600 text-paper",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" })
								})
							]
						})
					]
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setChat((v) => !v),
					className: "ml-auto grid size-14 place-items-center rounded-full bg-red-600 text-paper shadow-lg",
					"aria-label": chat ? "Close chat" : "Open chat",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-6" })
				})]
			})
		]
	});
}
function ModeSwitch() {
	const mode = useDesk((s) => s.mode);
	const setMode = useDesk((s) => s.setMode);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-3 grid grid-cols-2 rounded-xl bg-canvas p-1",
		children: ["live", "demo"].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => setMode(m),
			className: `min-h-10 rounded-lg text-sm font-medium capitalize ${mode === m ? "bg-paper text-ink" : "text-muted"}`,
			children: m
		}, m))
	});
}
function NavBlock({ item, path }) {
	const childOn = item.children?.some((c) => onPath(path, c.to)) ?? false;
	const [open, setOpen] = (0, import_react.useState)(childOn);
	(0, import_react.useEffect)(() => {
		if (childOn) setOpen(true);
	}, [childOn]);
	const Icon = item.icon;
	if (item.to) {
		const on = onPath(path, item.to);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: item.to,
			className: `flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm ${on ? "bg-red-50 font-medium text-red-600" : "text-body hover:bg-red-50"}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 shrink-0" }), item.label]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => setOpen((v) => !v),
		className: `flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm ${childOn ? "font-medium text-red-600" : "text-body hover:bg-red-50"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 shrink-0" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "flex-1 text-left",
				children: item.label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `size-4 transition-transform ${open ? "rotate-180" : ""}` })
		]
	}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "ml-4 flex flex-col gap-0.5 border-l-2 border-line pl-3",
		children: item.children?.map((c) => {
			const on = onPath(path, c.to);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: c.to,
				className: `flex min-h-10 items-center rounded-lg px-2 text-sm ${on ? "font-medium text-red-600" : "text-muted hover:text-ink"}`,
				children: c.label
			}, c.to);
		})
	}) : null] });
}
function Dock({ to, label, icon: Icon, on }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		className: `flex min-h-11 flex-col items-center gap-0.5 text-xs font-medium ${on ? "text-red-600" : "text-muted"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `grid place-items-center rounded-xl p-2 ${on ? "bg-red-50" : ""}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" })
		}), label]
	});
}
function Quick({ to, label, icon: Icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		className: "flex min-h-20 flex-col items-start justify-between rounded-2xl bg-canvas p-3 text-sm font-medium",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5 text-red-600" }), label]
	});
}
var styles_default = "/assets/styles-BmKF9n9V.css";
var Route$20 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "TTSAS" },
			{
				name: "description",
				content: "TTSAS member desk for a simulated trading account, investment plans, and vehicle garage."
			},
			{
				name: "theme-color",
				content: "#c9142f"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;600&family=Inter:wght@400;500;600;700&display=swap"
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$19 = () => import("./routes-CZwYx4gP.mjs");
var Route$19 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$19, "component") });
var $$splitComponentImporter$18 = () => import("./account-BBxfBM9B.mjs");
var Route$18 = createFileRoute("/account")({ component: lazyRouteComponent($$splitComponentImporter$18, "component") });
var $$splitComponentImporter$17 = () => import("./bots-Chnnpo9p.mjs");
var Route$17 = createFileRoute("/bots")({ component: lazyRouteComponent($$splitComponentImporter$17, "component") });
var $$splitComponentImporter$16 = () => import("./cars-O7jE_Avw.mjs");
var Route$16 = createFileRoute("/cars")({ component: lazyRouteComponent($$splitComponentImporter$16, "component") });
var $$splitComponentImporter$15 = () => import("./copy-CS-AuRp8.mjs");
var Route$15 = createFileRoute("/copy")({ component: lazyRouteComponent($$splitComponentImporter$15, "component") });
var $$splitComponentImporter$14 = () => import("./deposits-Dk23dki0.mjs");
var Route$14 = createFileRoute("/deposits")({ component: lazyRouteComponent($$splitComponentImporter$14, "component") });
var $$splitComponentImporter$13 = () => import("./giveaways-M-sUDsf9.mjs");
var Route$13 = createFileRoute("/giveaways")({ component: lazyRouteComponent($$splitComponentImporter$13, "component") });
var $$splitComponentImporter$12 = () => import("./investments-BwAqAjZv.mjs");
var Route$12 = createFileRoute("/investments")({ component: lazyRouteComponent($$splitComponentImporter$12, "component") });
var $$splitComponentImporter$11 = () => import("./notifications-D-donAT2.mjs");
var Route$11 = createFileRoute("/notifications")({ component: lazyRouteComponent($$splitComponentImporter$11, "component") });
var $$splitComponentImporter$10 = () => import("./plans-BQ3DwsBw.mjs");
var Route$10 = createFileRoute("/plans")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var $$splitComponentImporter$9 = () => import("./refer-BvTcRFsU.mjs");
var Route$9 = createFileRoute("/refer")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./statement-BW29ZOM8.mjs");
var Route$8 = createFileRoute("/statement")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./support-D5xqjNsi.mjs");
var Route$7 = createFileRoute("/support")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("./trade-DECX6ty_.mjs");
var Route$6 = createFileRoute("/trade")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("./verify-ChYl23gp.mjs");
var Route$5 = createFileRoute("/verify")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./vip-CZeRD8Dl.mjs");
var Route$4 = createFileRoute("/vip")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./wallet-CfhEAHcn.mjs");
var Route$3 = createFileRoute("/wallet")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./withdrawals-C0rzFCCf.mjs");
var Route$2 = createFileRoute("/withdrawals")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./cars._slug-C1HhJJ-A.mjs");
var Route$1 = createFileRoute("/cars/$slug")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./investments._id-CRD_IYht.mjs");
var Route = createFileRoute("/investments/$id")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var IndexRoute = Route$19.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$20
});
var AccountRoute = Route$18.update({
	id: "/account",
	path: "/account",
	getParentRoute: () => Route$20
});
var BotsRoute = Route$17.update({
	id: "/bots",
	path: "/bots",
	getParentRoute: () => Route$20
});
var CarsRoute = Route$16.update({
	id: "/cars",
	path: "/cars",
	getParentRoute: () => Route$20
});
var CopyRoute = Route$15.update({
	id: "/copy",
	path: "/copy",
	getParentRoute: () => Route$20
});
var DepositsRoute = Route$14.update({
	id: "/deposits",
	path: "/deposits",
	getParentRoute: () => Route$20
});
var GiveawaysRoute = Route$13.update({
	id: "/giveaways",
	path: "/giveaways",
	getParentRoute: () => Route$20
});
var InvestmentsRoute = Route$12.update({
	id: "/investments",
	path: "/investments",
	getParentRoute: () => Route$20
});
var NotificationsRoute = Route$11.update({
	id: "/notifications",
	path: "/notifications",
	getParentRoute: () => Route$20
});
var PlansRoute = Route$10.update({
	id: "/plans",
	path: "/plans",
	getParentRoute: () => Route$20
});
var ReferRoute = Route$9.update({
	id: "/refer",
	path: "/refer",
	getParentRoute: () => Route$20
});
var StatementRoute = Route$8.update({
	id: "/statement",
	path: "/statement",
	getParentRoute: () => Route$20
});
var SupportRoute = Route$7.update({
	id: "/support",
	path: "/support",
	getParentRoute: () => Route$20
});
var TradeRoute = Route$6.update({
	id: "/trade",
	path: "/trade",
	getParentRoute: () => Route$20
});
var VerifyRoute = Route$5.update({
	id: "/verify",
	path: "/verify",
	getParentRoute: () => Route$20
});
var VipRoute = Route$4.update({
	id: "/vip",
	path: "/vip",
	getParentRoute: () => Route$20
});
var WalletRoute = Route$3.update({
	id: "/wallet",
	path: "/wallet",
	getParentRoute: () => Route$20
});
var WithdrawalsRoute = Route$2.update({
	id: "/withdrawals",
	path: "/withdrawals",
	getParentRoute: () => Route$20
});
var CarsSlugRoute = Route$1.update({
	id: "/$slug",
	path: "/$slug",
	getParentRoute: () => CarsRoute
});
var InvestmentsIdRoute = Route.update({
	id: "/$id",
	path: "/$id",
	getParentRoute: () => InvestmentsRoute
});
var CarsRouteChildren = { CarsSlugRoute };
var CarsRouteWithChildren = CarsRoute._addFileChildren(CarsRouteChildren);
var InvestmentsRouteChildren = { InvestmentsIdRoute };
var rootRouteChildren = {
	IndexRoute,
	AccountRoute,
	BotsRoute,
	CarsRoute: CarsRouteWithChildren,
	CopyRoute,
	DepositsRoute,
	GiveawaysRoute,
	InvestmentsRoute: InvestmentsRoute._addFileChildren(InvestmentsRouteChildren),
	NotificationsRoute,
	PlansRoute,
	ReferRoute,
	StatementRoute,
	SupportRoute,
	TradeRoute,
	VerifyRoute,
	VipRoute,
	WalletRoute,
	WithdrawalsRoute
};
var routeTree = Route$20._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { TIERS as _, fmtDate as a, vehiclePrice as b, pct as c, totals as d, useDesk as f, PLANS as g, GIVEAWAYS as h, compact as i, cashOf as l, CARS as m, Route as n, fmtWhen as o, BOTS as p, Route$1 as r, money as s, router_exports as t, signalScore as u, TRADERS as v, planById as y };
