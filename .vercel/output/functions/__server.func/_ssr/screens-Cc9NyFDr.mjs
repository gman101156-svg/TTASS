import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Y as require_react, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as Star } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { _ as TIERS, a as fmtDate, b as vehiclePrice, c as pct, f as useDesk, g as PLANS, h as GIVEAWAYS, i as compact, l as cashOf, m as CARS, o as fmtWhen, p as BOTS, s as money, v as TRADERS, y as planById } from "./router-BFm6zFKi.mjs";
import { a as Money, d as quoteBySymbol, f as run, i as Field, l as VehicleArt, n as Card, o as PageIntro, p as useQuotes, r as Empty, s as Pill, t as Btn, u as fieldClass } from "./ui-C-MwioEV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/screens-Cc9NyFDr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FILTERS = [
	{
		id: "all",
		label: "All"
	},
	{
		id: "deposit",
		label: "Deposits"
	},
	{
		id: "withdrawal",
		label: "Withdrawals"
	},
	{
		id: "profit",
		label: "Yield"
	},
	{
		id: "trade",
		label: "Trades"
	},
	{
		id: "investment",
		label: "Plans"
	}
];
function StatementPage() {
	const desk = useDesk();
	const [filter, setFilter] = (0, import_react.useState)("all");
	const rows = desk.txs.filter((t) => t.mode === desk.mode && (filter === "all" || t.type === filter));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			title: "Account statement",
			sub: "Every practice credit and debit on the active account."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-4 flex gap-2 overflow-x-auto",
			children: FILTERS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setFilter(f.id),
				className: `min-h-11 shrink-0 rounded-full px-4 text-sm font-medium ${filter === f.id ? "bg-red-600 text-paper" : "bg-paper text-body ring-1 ring-inset ring-line"}`,
				children: f.label
			}, f.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			flush: true,
			children: rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
				title: "Nothing in this filter",
				body: "Try another type, or move money from Deposit."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-line",
				children: rows.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center gap-3 px-5 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block truncate text-sm font-medium",
							children: t.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "block text-xs capitalize text-muted",
							children: [
								t.type,
								" · ",
								fmtWhen(t.createdAt)
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-right",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
							value: t.amount,
							signed: true,
							className: "block text-sm font-medium"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "block text-xs text-muted",
							children: ["Bal ", money(t.balanceAfter, { hide: desk.hideBalance })]
						})]
					})]
				}, t.id))
			})
		})
	] });
}
function InvestmentsPage() {
	const desk = useDesk();
	const rows = desk.positions.filter((p) => p.mode === desk.mode);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		title: "My plans",
		sub: "Open terms on this account. Yield already paid stays if you close early.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/plans",
			className: "inline-flex min-h-11 items-center rounded-xl bg-red-600 px-4 text-sm font-medium text-paper",
			children: "Buy a plan"
		})
	}), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
		title: "No open plans",
		body: "Buy a term to lock practice funds and start the scripted yield."
	}) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-3 md:grid-cols-2",
		children: rows.map((p) => {
			const plan = planById(p.planId);
			const matured = new Date(p.expiresAt) <= /* @__PURE__ */ new Date();
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: p.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: plan ? `${plan.days} days · ${pct(plan.daily)} scripted / day` : "Custom"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
						tone: matured ? "warn" : "up",
						children: matured ? "Matured" : "Active"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid grid-cols-2 gap-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: "Invested"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: p.amount })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: "Yield credited"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
						value: p.profit,
						signed: true
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-xs text-muted",
					children: ["Matures ", fmtDate(p.expiresAt)]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/investments/$id",
						params: { id: p.id },
						className: "inline-flex min-h-11 items-center rounded-xl bg-canvas px-4 text-sm font-medium",
						children: "Details"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						kind: "outline",
						onClick: () => run(desk.closePlan(p.id), "Principal returned"),
						children: "Close"
					})]
				})
			] }, p.id);
		})
	})] });
}
function PlanDetailPage({ id }) {
	const desk = useDesk();
	const pos = desk.positions.find((p) => p.id === id);
	if (!pos) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		title: "Plan",
		sub: "That position is not on this desk."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/investments",
		className: "text-sm font-medium text-red-600",
		children: "Back to plans"
	})] });
	const start = new Date(pos.startedAt).getTime();
	const end = new Date(pos.expiresAt).getTime();
	const progress = Math.max(0, Math.min(100, (Date.now() - start) / (end - start) * 100));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		eyebrow: pos.mode,
		title: pos.name,
		sub: `Opened ${fmtDate(pos.startedAt)} · matures ${fmtDate(pos.expiresAt)}`
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "Principal"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-2xl font-semibold",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: pos.amount })
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "Yield so far"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-2xl font-semibold",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
						value: pos.profit,
						signed: true
					})
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "Scripted daily"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-2xl font-semibold",
					children: pct(pos.dailyRate)
				})] })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-5 h-2 overflow-hidden rounded-full bg-canvas",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-full rounded-full bg-red-600",
				style: { width: `${progress}%` }
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 text-xs text-muted",
			children: [Math.round(progress), "% of the term has elapsed."]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				onClick: () => run(desk.closePlan(pos.id), "Principal returned"),
				children: "Close and return principal"
			})
		})
	] })] });
}
function PlansPage() {
	const desk = useDesk();
	const [amounts, setAmounts] = (0, import_react.useState)({});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		title: "Buy a plan",
		sub: "Locks practice funds for a fixed term. The daily figure is a script, not a market return."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-3 lg:grid-cols-2",
		children: PLANS.map((plan) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold",
					children: plan.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: plan.blurb
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, { children: [plan.days, " days"] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-4 grid grid-cols-3 gap-2 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted",
						children: "Daily"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "font-semibold",
						children: pct(plan.daily)
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted",
						children: "Min"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "font-semibold",
						children: money(plan.min)
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted",
						children: "Max"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "font-semibold",
						children: money(plan.max)
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-4 flex flex-col gap-2 sm:flex-row",
				onSubmit: (e) => {
					e.preventDefault();
					const amount = Number(amounts[plan.id] ?? plan.min);
					run(desk.buyPlan(plan.id, amount), `${plan.name} is open`);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					inputMode: "decimal",
					className: fieldClass,
					placeholder: String(plan.min),
					value: amounts[plan.id] ?? "",
					onChange: (e) => setAmounts((s) => ({
						...s,
						[plan.id]: e.target.value
					})),
					"aria-label": `${plan.name} amount`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					type: "submit",
					children: "Open plan"
				})]
			})
		] }, plan.id))
	})] });
}
function CarsPage() {
	const [q, setQ] = (0, import_react.useState)("");
	const rows = CARS.filter((c) => `${c.name} ${c.year} ${c.kind}`.toLowerCase().includes(q.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			title: "Car inventory",
			sub: "Four Lumen vehicles. A reservation places a 2% refundable practice hold."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			value: q,
			onChange: (e) => setQ(e.target.value),
			placeholder: "Search the garage",
			"aria-label": "Search vehicles",
			className: `${fieldClass} mb-4 max-w-md`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3 sm:grid-cols-2",
			children: rows.map((car) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				flush: true,
				className: "overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative h-44",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VehicleArt, {
							kind: car.kind,
							tone: car.tone,
							name: car.name
						}),
						car.featured ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute left-3 top-3 rounded-md bg-red-600 px-2 py-0.5 text-xs font-bold text-paper",
							children: "Featured"
						}) : null,
						car.sale ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute right-3 top-3 rounded-md bg-ink px-2 py-0.5 text-xs font-bold text-paper",
							children: "Sale"
						}) : null
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-semibold",
							children: [
								car.year,
								" ",
								car.name
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [
								car.transmission,
								" · ",
								car.range,
								" · ",
								car.drive
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 flex items-baseline gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xl font-semibold",
								children: money(vehiclePrice(car))
							}), car.sale ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted line-through",
								children: money(car.price)
							}) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/cars/$slug",
							params: { slug: car.slug },
							className: "mt-3 inline-flex min-h-11 items-center text-sm font-medium text-red-600",
							children: "View vehicle"
						})
					]
				})]
			}, car.slug))
		})
	] });
}
function CarDetailPage({ slug }) {
	const car = CARS.find((c) => c.slug === slug);
	const desk = useDesk();
	if (!car) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		title: "Vehicle",
		sub: "That model is not in the garage."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/cars",
		className: "text-sm font-medium text-red-600",
		children: "Back to inventory"
	})] });
	const held = desk.reservations.some((r) => r.slug === car.slug && r.mode === desk.mode);
	const price = vehiclePrice(car);
	const hold = Math.round(price * .02);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		eyebrow: `${car.year} · ${car.kind}`,
		title: car.name,
		sub: car.blurb
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			flush: true,
			className: "overflow-hidden lg:col-span-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-64",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VehicleArt, {
					kind: car.kind,
					tone: car.tone,
					name: car.name
				})
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "lg:col-span-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-3xl font-semibold",
					children: money(price)
				}),
				car.sale ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted line-through",
					children: money(car.price)
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-4 space-y-2 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spec, {
							k: "Range",
							v: car.range
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spec, {
							k: "0–60",
							v: car.zero
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spec, {
							k: "Drive",
							v: car.drive
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spec, {
							k: "Gearbox",
							v: car.transmission
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spec, {
							k: "Hold",
							v: `${money(hold)} refundable`
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5",
					children: held ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						kind: "outline",
						onClick: () => run(desk.release(car.slug), "Hold released"),
						children: "Release hold"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						onClick: () => run(desk.reserve(car), "Vehicle reserved"),
						children: "Reserve with 2% hold"
					})
				})
			]
		})]
	})] });
}
function Spec({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-muted",
			children: k
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "font-medium",
			children: v
		})]
	});
}
function VipPage() {
	const desk = useDesk();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			title: "VIP cards",
			sub: "Thirty-day desk badges. They change the signal meter. They do not change real withdrawal rights."
		}),
		desk.vip ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mb-4 bg-ink text-paper",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-wide text-paper/70",
					children: "Active membership"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-2xl font-bold",
					children: desk.vip.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-paper/70",
					children: ["Valid until ", fmtDate(desk.vip.expiresAt)]
				})
			]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3 lg:grid-cols-3",
			children: TIERS.map((tier) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: desk.vip?.id === tier.id ? "ring-2 ring-red-600" : "",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold",
						children: tier.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-mono text-2xl font-semibold",
						children: money(tier.price)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 space-y-2 text-sm text-body",
						children: tier.perks.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: p }, p))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							disabled: desk.vip?.id === tier.id,
							onClick: () => run(desk.buyVip(tier.id, tier.name, tier.price), `${tier.name} is active`),
							children: desk.vip?.id === tier.id ? "Current card" : "Get this card"
						})
					})
				]
			}, tier.id))
		})
	] });
}
function GiveawaysPage() {
	const desk = useDesk();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		title: "Giveaways",
		sub: "Enter with practice credit. Run the demo draw to resolve it on this device."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-3 lg:grid-cols-3",
		children: GIVEAWAYS.map((g) => {
			const entered = desk.giveaways.includes(g.id);
			const drawn = desk.drawn.includes(g.id);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold",
					children: g.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: g.blurb
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-4 space-y-1 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spec, {
							k: "Ticket",
							v: g.cost === 0 ? "Free" : money(g.cost)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spec, {
							k: "Prize",
							v: money(g.prize)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spec, {
							k: "Closes",
							v: fmtDate(g.ends)
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						disabled: entered || drawn,
						kind: entered ? "ghost" : "primary",
						onClick: () => run(desk.enterGiveaway(g.id, g.cost), "You're entered"),
						children: entered ? "Entered" : "Enter"
					}), entered ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						kind: "outline",
						disabled: drawn,
						onClick: () => {
							const result = desk.drawGiveaway(g.id, g.prize, g.odds);
							if (result === "NO_PRIZE") toast("No prize this round");
							else run(result, "Prize credited");
						},
						children: drawn ? "Drawn" : "Run demo draw"
					}) : null]
				})
			] }, g.id);
		})
	})] });
}
function TradePage() {
	const quotes = useQuotes();
	const desk = useDesk();
	const [symbol, setSymbol] = (0, import_react.useState)(quotes[0]?.symbol ?? "NVDA");
	const quote = quoteBySymbol(quotes, symbol);
	const [qty, setQty] = (0, import_react.useState)("1");
	const [path, setPath] = (0, import_react.useState)(() => Array.from({ length: 28 }, (_, i) => quote.price * (1 + Math.sin(i / 3) * .004)));
	const holding = desk.holdings.find((h) => h.symbol === symbol && h.mode === desk.mode);
	const livePath = (0, import_react.useMemo)(() => {
		const next = path.slice(-27);
		next.push(quote.price);
		return next;
	}, [path, quote.price]);
	function remember() {
		setPath((prev) => [...prev.slice(-27), quote.price]);
	}
	const change = (quote.price - quote.open) / quote.open * 100;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			title: "Quick trade",
			sub: "Market orders fill at the tape on screen. Prices wander locally and are not exchange quotes."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "lg:col-span-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: quotes.map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setSymbol(q.symbol);
								setPath(Array.from({ length: 28 }, (_, i) => q.price * (1 + Math.sin(i / 3) * .004)));
							},
							className: `min-h-11 rounded-xl px-3 text-sm font-medium ${q.symbol === symbol ? "bg-red-600 text-paper" : "bg-canvas text-body"}`,
							children: q.symbol
						}, q.symbol))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex items-end justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: quote.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-3xl font-semibold tabular-nums",
							children: money(quote.price)
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: `text-sm font-semibold ${change >= 0 ? "text-up" : "text-red-600"}`,
							children: [
								change >= 0 ? "+" : "−",
								Math.abs(change).toFixed(2),
								"%"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tape, { values: livePath })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "lg:col-span-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Quantity",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							inputMode: "decimal",
							value: qty,
							onChange: (e) => setQty(e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm text-muted",
						children: ["Order value ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-ink",
							children: money(Number(qty || 0) * quote.price)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted",
						children: ["Cash ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
							value: cashOf(desk),
							hide: desk.hideBalance
						})]
					}),
					holding ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted",
						children: [
							"Held ",
							holding.qty,
							" @ ",
							money(holding.entry),
							" · open",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
								value: (quote.price - holding.entry) * holding.qty,
								signed: true
							})
						]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							onClick: () => {
								remember();
								run(desk.buyShares(symbol, Number(qty), quote.price), `Bought ${symbol}`);
							},
							children: "Buy"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							kind: "outline",
							onClick: () => {
								remember();
								run(desk.sellShares(symbol, Number(qty), quote.price), `Sold ${symbol}`);
							},
							children: "Sell"
						})]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-4",
			flush: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "px-5 pt-5 font-semibold",
				children: "Open positions"
			}), desk.holdings.filter((h) => h.mode === desk.mode).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
				title: "No open trades",
				body: "Buy a symbol to start a position on this account."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 divide-y divide-line",
				children: desk.holdings.filter((h) => h.mode === desk.mode).map((h) => {
					const q = quoteBySymbol(quotes, h.symbol);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between gap-3 px-5 py-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold",
							children: h.symbol
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "block text-xs text-muted",
							children: [
								h.qty,
								" @ ",
								money(h.entry)
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
							value: (q.price - h.entry) * h.qty,
							signed: true
						})]
					}, h.id);
				})
			})]
		})
	] });
}
function Tape({ values }) {
	const w = 480;
	const h = 140;
	const min = Math.min(...values);
	const span = Math.max(...values) - min || 1;
	const pts = values.map((v, i) => {
		return `${i / Math.max(1, values.length - 1) * w},${h - (v - min) / span * 128 - 6}`;
	}).join(" ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: `0 0 ${w} ${h}`,
		className: "mt-4 h-36 w-full",
		"aria-hidden": true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
			fill: "none",
			stroke: "var(--color-red-600)",
			strokeWidth: "2.5",
			points: pts
		})
	});
}
function BotsPage() {
	const desk = useDesk();
	const [amounts, setAmounts] = (0, import_react.useState)({});
	const mine = desk.bots.filter((b) => b.mode === desk.mode);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			title: "Trading bots",
			sub: "Each bot locks a stake and credits a scripted daily yield while it runs."
		}),
		mine.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-4 grid gap-3 md:grid-cols-2",
			children: mine.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: b.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted",
						children: ["Running since ", fmtDate(b.startedAt)]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
						tone: "up",
						children: "Live"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid grid-cols-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: "Stake"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: b.amount })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: "Yield"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
						value: b.profit,
						signed: true
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						kind: "outline",
						onClick: () => run(desk.stopBot(b.id), "Stake returned"),
						children: "Stop and return stake"
					})
				})
			] }, b.id))
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3 lg:grid-cols-2",
			children: BOTS.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold",
					children: b.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: b.blurb
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-3 grid grid-cols-3 gap-2 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs text-muted",
							children: "Win rate"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							className: "font-semibold",
							children: [b.win, "%"]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs text-muted",
							children: "Daily"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							className: "font-semibold",
							children: [
								b.dailyMin.toFixed(1),
								"–",
								b.dailyMax.toFixed(1),
								"%"
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs text-muted",
							children: "Min"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "font-semibold",
							children: money(b.min)
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-4 flex flex-col gap-2 sm:flex-row",
					onSubmit: (e) => {
						e.preventDefault();
						run(desk.startBot(b.id, Number(amounts[b.id] ?? b.min)), `${b.name} is running`);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						inputMode: "decimal",
						placeholder: String(b.min),
						"aria-label": `${b.name} stake`,
						value: amounts[b.id] ?? "",
						onChange: (e) => setAmounts((s) => ({
							...s,
							[b.id]: e.target.value
						}))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						type: "submit",
						children: "Start"
					})]
				})
			] }, b.id))
		})
	] });
}
function CopyPage() {
	const desk = useDesk();
	const [stakes, setStakes] = (0, import_react.useState)({});
	const mine = desk.copies.filter((c) => c.mode === desk.mode);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			title: "Copy trading",
			sub: "Stake follows a desk profile. The yield is scripted from their published win rate."
		}),
		mine.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-4 grid gap-3 md:grid-cols-2",
			children: mine.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-semibold",
					children: ["Copying ", c.name]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm",
					children: [
						"Stake ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: c.stake }),
						" · yield ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
							value: c.profit,
							signed: true
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						kind: "outline",
						onClick: () => run(desk.stopCopy(c.id), "Stake returned"),
						children: "Stop copy"
					})
				})
			] }, c.id))
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3 lg:grid-cols-2",
			children: TRADERS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-12 place-items-center rounded-full bg-red-50 font-semibold text-red-600",
						children: t.name.split(" ").slice(0, 2).map((p) => p[0]).join("")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-semibold",
						children: t.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: t.focus
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex items-center gap-1 text-warn",
					children: [Array.from({ length: 5 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: `size-3.5 ${i < Math.round(t.rating) ? "fill-current" : "text-line-strong"}` }, i)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-1 text-xs text-muted",
						children: [
							t.rating,
							" · ",
							t.win,
							"% win · ",
							compact(t.followers),
							" followers"
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-4 flex flex-col gap-2 sm:flex-row",
					onSubmit: (e) => {
						e.preventDefault();
						run(desk.copyTrader(t.id, Number(stakes[t.id] ?? t.price)), `Copying ${t.name}`);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						inputMode: "decimal",
						placeholder: `From ${t.price}`,
						"aria-label": `Stake for ${t.name}`,
						value: stakes[t.id] ?? "",
						onChange: (e) => setStakes((s) => ({
							...s,
							[t.id]: e.target.value
						}))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						type: "submit",
						children: "Copy"
					})]
				})
			] }, t.id))
		})
	] });
}
function DepositsPage() {
	const desk = useDesk();
	const [amount, setAmount] = (0, import_react.useState)("500");
	const [method, setMethod] = (0, import_react.useState)("Card");
	const rows = desk.txs.filter((t) => t.mode === desk.mode && t.type === "deposit");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		title: "Deposits",
		sub: "Credits the active practice account immediately. No card is charged."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "space-y-3",
			onSubmit: (e) => {
				e.preventDefault();
				run(desk.deposit(Number(amount)), `${method} deposit posted`);
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Amount",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						inputMode: "decimal",
						value: amount,
						onChange: (e) => setAmount(e.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Method",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: fieldClass,
						value: method,
						onChange: (e) => setMethod(e.target.value),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Card" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Bank transfer" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Crypto label" })
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted",
					children: [
						"Available ",
						money(cashOf(desk), { hide: desk.hideBalance }),
						" on the ",
						desk.mode,
						" account."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					type: "submit",
					className: "w-full",
					children: "Credit account"
				})
			]
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			flush: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "px-5 pt-5 font-semibold",
				children: "Deposit history"
			}), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
				title: "No deposits yet",
				body: "Your first credit will show up here."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 divide-y divide-line",
				children: rows.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center justify-between px-5 py-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-medium",
						children: t.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted",
						children: fmtWhen(t.createdAt)
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
						value: t.amount,
						signed: true
					})]
				}, t.id))
			})]
		})]
	})] });
}
function WithdrawalsPage() {
	const desk = useDesk();
	const [amount, setAmount] = (0, import_react.useState)("100");
	const rows = desk.txs.filter((t) => t.mode === desk.mode && t.type === "withdrawal");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			title: "Withdrawals",
			sub: "Debits the practice ledger after identity is confirmed. Nothing is paid out to a bank."
		}),
		desk.kyc !== "verified" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mb-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-semibold",
					children: "Verification required"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "Unlock withdrawals by confirming identity on this desk."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/verify",
					className: "mt-3 inline-flex min-h-11 items-center text-sm font-medium text-red-600",
					children: "Start verification"
				})
			]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-3",
				onSubmit: (e) => {
					e.preventDefault();
					run(desk.withdraw(Number(amount)), "Withdrawal posted");
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Amount",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							inputMode: "decimal",
							value: amount,
							onChange: (e) => setAmount(e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Payout memo",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							defaultValue: "Practice payout",
							readOnly: true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						type: "submit",
						className: "w-full",
						disabled: desk.kyc !== "verified",
						children: "Request withdrawal"
					})
				]
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				flush: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "px-5 pt-5 font-semibold",
					children: "Withdrawal history"
				}), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
					title: "No withdrawals yet",
					body: "Completed requests will list here."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 divide-y divide-line",
					children: rows.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between px-5 py-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted",
							children: fmtWhen(t.createdAt)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
							value: t.amount,
							signed: true
						})]
					}, t.id))
				})]
			})]
		})
	] });
}
function WalletPage() {
	const desk = useDesk();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		title: "Connect wallet",
		sub: "A label for the practice desk. The address below is not a deposit address."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: desk.walletOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
			tone: "up",
			children: "Linked"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-3 font-mono text-sm",
			children: [
				"demo-wallet · ",
				desk.code.toLowerCase(),
				" · simulated"
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 max-w-lg text-sm text-muted",
			children: "Do not send coins anywhere. This string only marks the account as linked inside TTSAS."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				kind: "outline",
				onClick: () => desk.disconnectWallet(),
				children: "Remove label"
			})
		})
	] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-semibold",
			children: "No wallet on file"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 max-w-lg text-sm text-muted",
			children: "Linking writes a simulated label onto this device so the dashboard can stop asking."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				onClick: () => desk.connectWallet(),
				children: "Link simulated wallet"
			})
		})
	] }) })] });
}
function AccountPage() {
	const desk = useDesk();
	const [name, setName] = (0, import_react.useState)(desk.name);
	const [email, setEmail] = (0, import_react.useState)(desk.email);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		title: "Profile",
		sub: "Member details for this practice desk."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "space-y-3",
			onSubmit: (e) => {
				e.preventDefault();
				run(desk.saveProfile(name, email), "Profile saved");
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Name",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: name,
						onChange: (e) => setName(e.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Email",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: email,
						onChange: (e) => setEmail(e.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					type: "submit",
					children: "Save"
				})
			]
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
			className: "space-y-2 text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spec, {
					k: "Member number",
					v: desk.memberNo
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spec, {
					k: "Status",
					v: desk.kyc
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spec, {
					k: "Joined",
					v: fmtDate(desk.joinedAt)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spec, {
					k: "Mode",
					v: desk.mode
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spec, {
					k: "Reservations",
					v: String(desk.reservations.filter((r) => r.mode === desk.mode).length)
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				kind: "outline",
				onClick: () => desk.reset(),
				children: "Reset practice data"
			})
		})] })]
	})] });
}
function VerifyPage() {
	const desk = useDesk();
	const [full, setFull] = (0, import_react.useState)(desk.name);
	const [idNo, setIdNo] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		title: "Verify identity",
		sub: "The check stays in the browser. Completing it only unlocks practice withdrawals."
	}), desk.kyc === "verified" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
			tone: "up",
			children: "Verified"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 font-semibold",
			children: "Identity confirmed"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "Withdrawals are open on both the live and demo ledgers."
		})
	] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "space-y-3",
		onSubmit: (e) => {
			e.preventDefault();
			if (full.trim().length < 2 || idNo.trim().length < 4) {
				run("Enter your name and an ID reference.", "");
				return;
			}
			run(desk.submitKyc(), "Submitted for review");
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Full name",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: fieldClass,
					value: full,
					onChange: (e) => setFull(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "ID type",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					className: fieldClass,
					defaultValue: "Passport",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Passport" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "National ID" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Driver licence" })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "ID reference",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: fieldClass,
					value: idNo,
					onChange: (e) => setIdNo(e.target.value),
					placeholder: "Any reference"
				})
			}),
			desk.kyc === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Submission is in review. Finish the demo check when you are ready."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				type: "submit",
				children: "Submit for review"
			})
		]
	}), desk.kyc === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-3",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
			onClick: () => desk.approveKyc(),
			children: "Complete demo review"
		})
	}) : null] })] });
}
function ReferPage() {
	const desk = useDesk();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		title: "Refer & earn",
		sub: "Share the code. A simulated signup credits $25 to the active account."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold uppercase tracking-wide text-muted",
				children: "Your code"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 font-mono text-3xl font-semibold",
				children: desk.code
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm text-muted",
				children: [desk.referrals, " people counted on this desk."]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					kind: "outline",
					onClick: () => {
						navigator.clipboard?.writeText(desk.code);
						run(null, "Code copied");
					},
					children: "Copy code"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					onClick: () => desk.simulateReferral(),
					children: "Simulate a signup"
				})]
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-semibold",
			children: "How it works"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
			className: "mt-3 list-decimal space-y-2 pl-5 text-sm text-body",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					"Share ",
					desk.code,
					" with someone who opens a desk."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "When their first plan is funded, a bonus posts to you." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "On this demo, the signup button plays that step immediately." })
			]
		})] })]
	})] });
}
function SupportPage() {
	const desk = useDesk();
	const [subject, setSubject] = (0, import_react.useState)("");
	const [body, setBody] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		title: "Support",
		sub: "Notes stay on this device. Use the corner chat for a short answer."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "space-y-3",
			onSubmit: (e) => {
				e.preventDefault();
				const err = desk.addTicket(subject, body);
				run(err, "Note saved");
				if (!err) {
					setSubject("");
					setBody("");
				}
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Subject",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: subject,
						onChange: (e) => setSubject(e.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Message",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: `${fieldClass} min-h-28 py-3`,
						value: body,
						onChange: (e) => setBody(e.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					type: "submit",
					children: "Save note"
				})
			]
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			flush: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "px-5 pt-5 font-semibold",
				children: "Your notes"
			}), desk.tickets.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
				title: "No notes yet",
				body: "A saved note and its reply will show here."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 divide-y divide-line",
				children: desk.tickets.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "px-5 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold",
							children: t.subject
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-body",
							children: t.body
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: t.reply
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-faint",
							children: fmtWhen(t.createdAt)
						})
					]
				}, t.id))
			})]
		})]
	})] });
}
function NotificationsPage() {
	const desk = useDesk();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		title: "Notifications",
		sub: "Desk events on this device.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
			kind: "outline",
			onClick: () => desk.markAllRead(),
			children: "Mark all read"
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		flush: true,
		children: desk.notes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "No notifications yet",
			body: "Deposits, plans and verification updates land here."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y divide-line",
			children: desk.notes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => desk.markRead(n.id),
				className: "flex w-full gap-3 px-5 py-4 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `mt-1 size-2 shrink-0 rounded-full ${n.read ? "bg-line-strong" : "bg-red-600"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-sm font-semibold",
						children: n.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-sm text-muted",
						children: n.body
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-xs text-faint",
						children: fmtWhen(n.createdAt)
					})
				] })]
			}) }, n.id))
		})
	})] });
}
//#endregion
export { VipPage as _, CopyPage as a, InvestmentsPage as c, PlansPage as d, ReferPage as f, VerifyPage as g, TradePage as h, CarsPage as i, NotificationsPage as l, SupportPage as m, BotsPage as n, DepositsPage as o, StatementPage as p, CarDetailPage as r, GiveawaysPage as s, AccountPage as t, PlanDetailPage as u, WalletPage as v, WithdrawalsPage as y };
