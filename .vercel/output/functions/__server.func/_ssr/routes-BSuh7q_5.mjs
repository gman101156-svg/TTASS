import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Y as require_react, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as ChevronRight, D as Bot, E as Car, S as Copy, b as EyeOff, c as Sparkles, k as BadgeCheck, l as ShieldCheck, n as Wallet, r as Users, y as Eye } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as fmtDate, b as vehiclePrice, d as totals, f as useDesk, i as compact, l as cashOf, m as CARS, o as fmtWhen, p as BOTS, s as money, u as signalScore, v as TRADERS } from "./router-DJ0s6t_P.mjs";
import { a as Money, c as TextLink, l as VehicleArt, n as Card, p as useQuotes, r as Empty, s as Pill, t as Btn } from "./ui-D7CGfPVl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BSuh7q_5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Dashboard() {
	const desk = useDesk();
	const quotes = useQuotes();
	const balance = cashOf(desk);
	const stat = totals(desk);
	const signal = signalScore(desk);
	const txs = desk.txs.filter((t) => t.mode === desk.mode).slice(0, 6);
	const plans = desk.positions.filter((p) => p.mode === desk.mode);
	const [kycOpen, setKycOpen] = (0, import_react.useState)(true);
	const [walletBanner, setWalletBanner] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		document.title = "Dashboard · TTSAS";
	}, []);
	const series = (0, import_react.useMemo)(() => spark(balance), [balance]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "text-2xl font-bold tracking-tight sm:text-3xl",
					children: ["Welcome back, ", desk.name.split(" ")[0]]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "Your investment dashboard overview"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextLink, {
						to: "/deposits",
						children: "Deposit"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/withdrawals",
						className: "inline-flex min-h-11 items-center rounded-xl bg-canvas px-4 text-sm font-medium text-body hover:bg-line",
						children: "Withdraw"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2 overflow-x-auto pb-1",
				children: quotes.map((q) => {
					const ch = (q.price - q.open) / q.open * 100;
					const up = q.price >= q.prev;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/trade",
						className: "min-w-36 shrink-0 rounded-2xl border border-line bg-paper px-3 py-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-muted",
								children: q.symbol
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-sm font-semibold tabular-nums",
								children: money(q.price)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: `text-xs font-medium ${up ? "text-up" : "text-red-600"}`,
								children: [
									ch >= 0 ? "+" : "−",
									Math.abs(ch).toFixed(2),
									"%"
								]
							})
						]
					}, q.symbol);
				})
			}),
			desk.mode === "demo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "bg-ink text-paper",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg font-bold",
						children: "Demo account active"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-paper/80",
						children: [
							"Virtual balance ",
							money(desk.demo, { hide: desk.hideBalance }),
							". Practice orders stay off the live ledger."
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						kind: "outline",
						className: "bg-transparent text-paper ring-paper/30",
						onClick: () => desk.setMode("live"),
						children: "Go live"
					})]
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "overflow-hidden bg-red-600 text-paper",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg font-bold",
						children: "Start demo trading"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 max-w-xl text-sm text-paper/85",
						children: "Practice with virtual money — risk-free learning before you move size on the live ledger."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						kind: "outline",
						className: "bg-paper text-red-600 ring-0",
						onClick: () => desk.setMode("demo"),
						children: "Start demo"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 xl:grid-cols-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "flex flex-col xl:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold uppercase tracking-wide text-muted",
									children: "Account balance"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-3xl font-semibold tracking-tight",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
										value: balance,
										hide: desk.hideBalance
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-xs text-muted",
									children: ["Last updated ", fmtWhen(desk.txs[0]?.createdAt ?? desk.lastAccrual)]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": desk.hideBalance ? "Show balance" : "Hide balance",
								onClick: () => desk.toggleHide(),
								className: "grid size-11 place-items-center rounded-xl text-muted hover:bg-canvas",
								children: desk.hideBalance ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "size-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spark, { values: series }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-auto grid grid-cols-2 gap-2 pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "rounded-xl bg-canvas px-3 py-2 text-xs font-medium capitalize text-body",
								children: [desk.mode, " account"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-xl bg-canvas px-3 py-2 text-xs font-medium text-body",
								children: desk.kyc === "verified" ? "Verified" : desk.kyc === "pending" ? "In review" : "Unverified"
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-4 xl:col-span-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
							label: "Total profit",
							sub: "All time",
							value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
								value: stat.profit,
								signed: true
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
							label: "Total deposit",
							sub: "Credited in",
							value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: stat.deposit })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
							label: "Total withdrawal",
							sub: "Paid out",
							value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: stat.withdrawal })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mini, {
							label: "Bonus",
							sub: "Credited to balance",
							value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: stat.bonus })
						})
					]
				})]
			}),
			desk.kyc === "verified" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "size-5 text-up" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-semibold",
					children: "Account verified"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Your identity has been confirmed — withdrawals are open on this desk."
				})] })]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				flush: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "flex w-full items-center gap-3 p-5 text-left",
					"aria-expanded": kycOpen,
					onClick: () => setKycOpen((v) => !v),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-5 shrink-0 text-red-600" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-semibold",
								children: "Identity verification"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm text-muted",
								children: desk.kyc === "pending" ? "Your documents are being reviewed" : "Verify your identity to unlock withdrawals"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-medium text-muted",
							children: kycOpen ? "Hide" : "View"
						})
					]
				}), kycOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 px-5 pb-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "grid gap-2 text-sm sm:grid-cols-3",
							children: [
								"Submitted",
								"Review",
								"Complete"
							].map((step, i) => {
								const done = desk.kyc === "pending" ? i === 0 : false;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: `rounded-xl px-3 py-2 ${done ? "bg-up-soft text-up" : "bg-canvas text-muted"}`,
									children: step
								}, step);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-canvas p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold",
									children: "Enhanced security"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted",
									children: "Protects the account and its payouts."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-canvas p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold",
									children: "Higher limits"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted",
									children: "Unlock withdrawals and the rest of the desk."
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextLink, {
							to: "/verify",
							children: desk.kyc === "pending" ? "Review status" : "Start verification"
						})
					]
				}) : null]
			}),
			!desk.walletOn && walletBanner ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Dismiss",
					onClick: () => setWalletBanner(false),
					className: "absolute right-3 top-3 text-xs font-medium text-muted",
					children: "Dismiss"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 pr-16 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "mt-0.5 size-5 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: "Connect your wallet"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "Link a simulated wallet label so deposits and payouts have a name on file. It cannot receive real coins."
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextLink, {
						to: "/wallet",
						children: "Connect wallet"
					})]
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					flush: true,
					className: "flex flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between px-5 pt-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-semibold",
							children: "Recent activity"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/statement",
							className: "text-sm font-medium text-red-600",
							children: "View all"
						})]
					}), txs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
						title: "No activity yet",
						body: "Deposits, withdrawals, trades and payouts will appear here."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 divide-y divide-line",
						children: txs.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-3 px-5 py-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `grid size-8 shrink-0 place-items-center rounded-lg text-xs font-bold ${t.amount >= 0 ? "bg-up-soft text-up" : "bg-down-soft text-red-600"}`,
									children: t.amount >= 0 ? "+" : "−"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block truncate text-sm font-medium",
										children: t.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-xs text-muted",
										children: fmtWhen(t.createdAt)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-right",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
										value: t.amount,
										signed: true,
										className: "block text-sm font-medium"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-xs text-muted",
										children: money(t.balanceAfter, { hide: desk.hideBalance })
									})]
								})
							]
						}, t.id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-semibold",
							children: "Refer & earn"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: "Invite people you know and earn a commission on what they invest."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-canvas p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted",
									children: "Referrals"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-lg font-semibold",
									children: desk.referrals
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-canvas p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted",
									children: "Earned"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-lg font-semibold",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
										value: stat.bonus,
										hide: desk.hideBalance
									})
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-xs font-semibold uppercase tracking-wide text-muted",
							children: "Personal referral code"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								readOnly: true,
								value: desk.code,
								className: "min-h-11 flex-1 rounded-xl border border-line bg-canvas px-3 font-mono text-sm"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "inline-flex min-h-11 items-center gap-2 rounded-xl bg-canvas px-3 text-sm font-medium",
								onClick: () => {
									navigator.clipboard?.writeText(desk.code);
									toast.success("Copied to clipboard");
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" }), "Copy"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/refer",
							className: "mt-3 inline-flex text-sm font-medium text-red-600",
							children: "Learn more"
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-semibold",
						children: "Account snapshot"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-3 space-y-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								k: "Member number",
								v: desk.memberNo
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								k: "Account status",
								v: desk.mode === "demo" ? "Demo" : "Active"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								k: "Email",
								v: desk.email
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								k: "Joined",
								v: fmtDate(desk.joinedAt)
							})
						]
					})] })]
				})]
			}),
			desk.vip ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "bg-ink text-paper",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-12 place-items-center rounded-xl bg-paper/15",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold uppercase tracking-wide text-paper/70",
									children: "Active membership"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-lg font-bold",
									children: desk.vip.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-paper/70",
									children: ["Valid until ", fmtDate(desk.vip.expiresAt)]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/vip",
							className: "text-sm font-medium text-paper",
							children: "View benefits"
						})
					]
				})
			}) : null,
			plans.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-semibold",
					children: "Active plans"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/investments",
					className: "text-sm font-medium text-red-600",
					children: "View all"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
				children: plans.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: p.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: new Date(p.expiresAt) > /* @__PURE__ */ new Date() ? "up" : "warn",
							children: new Date(p.expiresAt) > /* @__PURE__ */ new Date() ? "Active" : "Matured"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid grid-cols-2 gap-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: "Invested"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
							value: p.amount,
							hide: desk.hideBalance
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: "Profit"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
							value: p.profit,
							signed: true,
							hide: desk.hideBalance
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-xs text-muted",
						children: ["Matures ", fmtDate(p.expiresAt)]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/investments/$id",
						params: { id: p.id },
						className: "mt-2 inline-flex items-center gap-1 text-sm font-medium text-red-600",
						children: ["View position ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })]
					})
				] }, p.id))
			})] }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-center gap-2 font-semibold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "size-4" }), " Trading bots"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/bots",
					className: "text-sm font-medium text-red-600",
					children: "View all"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
				children: BOTS.slice(0, 4).map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: b.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: b.style
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex items-center justify-between text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted",
							children: "Win rate"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-semibold",
							children: [b.win, "%"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-1 flex items-center justify-between text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted",
							children: "Daily yield"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-semibold",
							children: [
								b.dailyMin.toFixed(1),
								"–",
								b.dailyMax.toFixed(1),
								"%"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-xs text-muted",
						children: ["Min ", money(b.min)]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/bots",
						className: "mt-2 inline-flex text-sm font-medium text-red-600",
						children: "Invest"
					})
				] }, b.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-center gap-2 font-semibold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-4" }), " Top traders"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/copy",
					className: "text-sm font-medium text-red-600",
					children: "View all"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
				children: TRADERS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-10 place-items-center rounded-full bg-red-50 text-sm font-semibold text-red-600",
							children: t.name.split(" ").slice(0, 2).map((p) => p[0]).join("")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm font-semibold",
							children: t.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-xs text-muted",
							children: t.focus
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold",
								children: [t.win, "%"]
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted",
								children: [
									"win · ",
									compact(t.followers),
									" followers"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted",
						children: ["From ", money(t.price)]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/copy",
						className: "mt-2 inline-flex text-sm font-medium text-red-600",
						children: "Copy"
					})
				] }, t.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-center gap-2 font-semibold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Car, { className: "size-4" }), " Featured vehicles"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/cars",
					className: "text-sm font-medium text-red-600",
					children: "View all"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
				children: CARS.filter((c) => c.featured).map((car) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					flush: true,
					className: "overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative h-40",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VehicleArt, {
								kind: car.kind,
								tone: car.tone,
								name: car.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute left-2 top-2 rounded-md bg-red-600 px-2 py-0.5 text-xs font-bold text-paper",
								children: "Featured"
							}),
							car.sale ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute right-2 top-2 rounded-md bg-ink px-2 py-0.5 text-xs font-bold text-paper",
								children: "Sale"
							}) : null
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-semibold",
								children: [
									car.year,
									" ",
									car.name
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: car.transmission
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 flex items-baseline gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-lg font-semibold",
									children: money(vehiclePrice(car))
								}), car.sale ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted line-through",
									children: money(car.price)
								}) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/cars/$slug",
								params: { slug: car.slug },
								className: "mt-2 inline-flex text-sm font-medium text-red-600",
								children: "View vehicle"
							})
						]
					})]
				}, car.slug))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-semibold",
						children: "Trading signal strength"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: signal.hint
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
						tone: signal.score >= 72 ? "up" : signal.score >= 45 ? "warn" : "down",
						children: signal.label
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 h-2 overflow-hidden rounded-full bg-canvas",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `h-full rounded-full ${signal.score >= 72 ? "bg-up" : signal.score >= 45 ? "bg-warn" : "bg-red-600"}`,
						style: { width: `${signal.score}%` }
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-xs text-muted",
					children: [signal.score, " / 100 · from verification, balance, and open books"]
				})
			] })
		]
	});
}
function Mini({ label, sub, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-semibold uppercase tracking-wide text-muted",
			children: label
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-xl font-semibold",
			children: value
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xs text-muted",
			children: sub
		})
	] });
}
function Row({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-muted",
			children: k
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "truncate font-medium",
			children: v
		})]
	});
}
function Spark({ values }) {
	const w = 320;
	const h = 72;
	const min = Math.min(...values);
	const span = Math.max(...values) - min || 1;
	const pts = values.map((v, i) => {
		return `${i / (values.length - 1) * w},${h - (v - min) / span * 64 - 4}`;
	}).join(" ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: `0 0 ${w} ${h}`,
		className: "mt-3 h-16 w-full",
		"aria-hidden": true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
			fill: "none",
			stroke: "var(--color-red-600)",
			strokeWidth: "2.5",
			points: pts
		})
	});
}
function spark(balance) {
	const values = [];
	let v = balance * .78;
	for (let i = 0; i < 18; i++) {
		v = v + (balance - v) * .16 + Math.sin(i * 1.15) * balance * .012;
		values.push(v);
	}
	values[values.length - 1] = balance;
	return values;
}
var SplitComponent = Dashboard;
//#endregion
export { SplitComponent as component };
