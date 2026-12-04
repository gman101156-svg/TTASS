import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { toast } from "sonner";
import {
  BOTS,
  CARS,
  GIVEAWAYS,
  PLANS,
  TIERS,
  TRADERS,
  planById,
  vehiclePrice,
} from "@/lib/desk/catalog";
import { compact, fmtDate, fmtWhen, money, pct } from "@/lib/desk/format";
import { quoteBySymbol, useQuotes } from "@/lib/desk/market";
import { cashOf, useDesk, type TxType } from "@/lib/desk/store";
import { VehicleArt } from "./vehicle";
import { Btn, Card, Empty, Field, Money, PageIntro, Pill, fieldClass, run } from "./ui";

const FILTERS: { id: "all" | TxType; label: string }[] = [
  { id: "all", label: "All" },
  { id: "deposit", label: "Deposits" },
  { id: "withdrawal", label: "Withdrawals" },
  { id: "profit", label: "Yield" },
  { id: "trade", label: "Trades" },
  { id: "investment", label: "Plans" },
];

export function StatementPage() {
  const desk = useDesk();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const rows = desk.txs.filter((t) => t.mode === desk.mode && (filter === "all" || t.type === filter));
  return (
    <div>
      <PageIntro title="Account statement" sub="Every practice credit and debit on the active account." />
      <div className="mb-4 flex gap-2 overflow-x-auto">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-medium ${
              filter === f.id ? "bg-red-600 text-paper" : "bg-paper text-body ring-1 ring-inset ring-line"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <Card flush>
        {rows.length === 0 ? (
          <Empty title="Nothing in this filter" body="Try another type, or move money from Deposit." />
        ) : (
          <ul className="divide-y divide-line">
            {rows.map((t) => (
              <li key={t.id} className="flex items-center gap-3 px-5 py-3">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{t.title}</span>
                  <span className="block text-xs capitalize text-muted">
                    {t.type} · {fmtWhen(t.createdAt)}
                  </span>
                </span>
                <span className="text-right">
                  <Money value={t.amount} signed className="block text-sm font-medium" />
                  <span className="block text-xs text-muted">Bal {money(t.balanceAfter, { hide: desk.hideBalance })}</span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

export function InvestmentsPage() {
  const desk = useDesk();
  const rows = desk.positions.filter((p) => p.mode === desk.mode);
  return (
    <div>
      <PageIntro title="My plans" sub="Open terms on this account. Yield already paid stays if you close early.">
        <Link to="/plans" className="inline-flex min-h-11 items-center rounded-xl bg-red-600 px-4 text-sm font-medium text-paper">
          Buy a plan
        </Link>
      </PageIntro>
      {rows.length === 0 ? (
        <Card>
          <Empty title="No open plans" body="Buy a term to lock practice funds and start the scripted yield." />
        </Card>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {rows.map((p) => {
            const plan = planById(p.planId);
            const matured = new Date(p.expiresAt) <= new Date();
            return (
              <Card key={p.id}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold">{p.name}</p>
                    <p className="text-xs text-muted">{plan ? `${plan.days} days · ${pct(plan.daily)} scripted / day` : "Custom"}</p>
                  </div>
                  <Pill tone={matured ? "warn" : "up"}>{matured ? "Matured" : "Active"}</Pill>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-xs text-muted">Invested</p>
                    <Money value={p.amount} />
                  </div>
                  <div>
                    <p className="text-xs text-muted">Yield credited</p>
                    <Money value={p.profit} signed />
                  </div>
                </div>
                <p className="mt-3 text-xs text-muted">Matures {fmtDate(p.expiresAt)}</p>
                <div className="mt-4 flex gap-2">
                  <Link to="/investments/$id" params={{ id: p.id }} className="inline-flex min-h-11 items-center rounded-xl bg-canvas px-4 text-sm font-medium">
                    Details
                  </Link>
                  <Btn kind="outline" onClick={() => run(desk.closePlan(p.id), "Principal returned")}>
                    Close
                  </Btn>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function PlanDetailPage({ id }: { id: string }) {
  const desk = useDesk();
  const pos = desk.positions.find((p) => p.id === id);
  if (!pos) {
    return (
      <div>
        <PageIntro title="Plan" sub="That position is not on this desk." />
        <Link to="/investments" className="text-sm font-medium text-red-600">
          Back to plans
        </Link>
      </div>
    );
  }
  const start = new Date(pos.startedAt).getTime();
  const end = new Date(pos.expiresAt).getTime();
  const progress = Math.max(0, Math.min(100, ((Date.now() - start) / (end - start)) * 100));
  return (
    <div>
      <PageIntro eyebrow={pos.mode} title={pos.name} sub={`Opened ${fmtDate(pos.startedAt)} · matures ${fmtDate(pos.expiresAt)}`} />
      <Card>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <p className="text-xs text-muted">Principal</p>
            <p className="text-2xl font-semibold"><Money value={pos.amount} /></p>
          </div>
          <div>
            <p className="text-xs text-muted">Yield so far</p>
            <p className="text-2xl font-semibold"><Money value={pos.profit} signed /></p>
          </div>
          <div>
            <p className="text-xs text-muted">Scripted daily</p>
            <p className="text-2xl font-semibold">{pct(pos.dailyRate)}</p>
          </div>
        </div>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-canvas">
          <div className="h-full rounded-full bg-red-600" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-2 text-xs text-muted">{Math.round(progress)}% of the term has elapsed.</p>
        <div className="mt-5">
          <Btn onClick={() => run(desk.closePlan(pos.id), "Principal returned")}>Close and return principal</Btn>
        </div>
      </Card>
    </div>
  );
}

export function PlansPage() {
  const desk = useDesk();
  const [amounts, setAmounts] = useState<Record<string, string>>({});
  return (
    <div>
      <PageIntro title="Buy a plan" sub="Locks practice funds for a fixed term. The daily figure is a script, not a market return." />
      <div className="grid gap-3 lg:grid-cols-2">
        {PLANS.map((plan) => (
          <Card key={plan.id}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">{plan.name}</h2>
                <p className="mt-1 text-sm text-muted">{plan.blurb}</p>
              </div>
              <Pill>{plan.days} days</Pill>
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-2 text-sm">
              <div>
                <dt className="text-xs text-muted">Daily</dt>
                <dd className="font-semibold">{pct(plan.daily)}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Min</dt>
                <dd className="font-semibold">{money(plan.min)}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Max</dt>
                <dd className="font-semibold">{money(plan.max)}</dd>
              </div>
            </dl>
            <form
              className="mt-4 flex flex-col gap-2 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                const amount = Number(amounts[plan.id] ?? plan.min);
                run(desk.buyPlan(plan.id, amount), `${plan.name} is open`);
              }}
            >
              <input
                inputMode="decimal"
                className={fieldClass}
                placeholder={String(plan.min)}
                value={amounts[plan.id] ?? ""}
                onChange={(e) => setAmounts((s) => ({ ...s, [plan.id]: e.target.value }))}
                aria-label={`${plan.name} amount`}
              />
              <Btn type="submit">Open plan</Btn>
            </form>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function CarsPage() {
  const [q, setQ] = useState("");
  const rows = CARS.filter((c) => `${c.name} ${c.year} ${c.kind}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <PageIntro title="Car inventory" sub="Four Lumen vehicles. A reservation places a 2% refundable practice hold." />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search the garage"
        aria-label="Search vehicles"
        className={`${fieldClass} mb-4 max-w-md`}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        {rows.map((car) => (
          <Card key={car.slug} flush className="overflow-hidden">
            <div className="relative h-44">
              <VehicleArt kind={car.kind} tone={car.tone} name={car.name} />
              {car.featured ? (
                <span className="absolute left-3 top-3 rounded-md bg-red-600 px-2 py-0.5 text-xs font-bold text-paper">Featured</span>
              ) : null}
              {car.sale ? (
                <span className="absolute right-3 top-3 rounded-md bg-ink px-2 py-0.5 text-xs font-bold text-paper">Sale</span>
              ) : null}
            </div>
            <div className="p-4">
              <h2 className="font-semibold">
                {car.year} {car.name}
              </h2>
              <p className="text-sm text-muted">
                {car.transmission} · {car.range} · {car.drive}
              </p>
              <p className="mt-2 flex items-baseline gap-2">
                <span className="font-mono text-xl font-semibold">{money(vehiclePrice(car))}</span>
                {car.sale ? <span className="text-sm text-muted line-through">{money(car.price)}</span> : null}
              </p>
              <Link
                to="/cars/$slug"
                params={{ slug: car.slug }}
                className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-red-600"
              >
                View vehicle
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function CarDetailPage({ slug }: { slug: string }) {
  const car = CARS.find((c) => c.slug === slug);
  const desk = useDesk();
  if (!car) {
    return (
      <div>
        <PageIntro title="Vehicle" sub="That model is not in the garage." />
        <Link to="/cars" className="text-sm font-medium text-red-600">
          Back to inventory
        </Link>
      </div>
    );
  }
  const held = desk.reservations.some((r) => r.slug === car.slug && r.mode === desk.mode);
  const price = vehiclePrice(car);
  const hold = Math.round(price * 0.02);
  return (
    <div>
      <PageIntro eyebrow={`${car.year} · ${car.kind}`} title={car.name} sub={car.blurb} />
      <div className="grid gap-4 lg:grid-cols-5">
        <Card flush className="overflow-hidden lg:col-span-3">
          <div className="h-64">
            <VehicleArt kind={car.kind} tone={car.tone} name={car.name} />
          </div>
        </Card>
        <Card className="lg:col-span-2">
          <p className="font-mono text-3xl font-semibold">{money(price)}</p>
          {car.sale ? <p className="text-sm text-muted line-through">{money(car.price)}</p> : null}
          <dl className="mt-4 space-y-2 text-sm">
            <Spec k="Range" v={car.range} />
            <Spec k="0–60" v={car.zero} />
            <Spec k="Drive" v={car.drive} />
            <Spec k="Gearbox" v={car.transmission} />
            <Spec k="Hold" v={`${money(hold)} refundable`} />
          </dl>
          <div className="mt-5">
            {held ? (
              <Btn kind="outline" onClick={() => run(desk.release(car.slug), "Hold released")}>
                Release hold
              </Btn>
            ) : (
              <Btn onClick={() => run(desk.reserve(car), "Vehicle reserved")}>Reserve with 2% hold</Btn>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Spec({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-muted">{k}</dt>
      <dd className="font-medium">{v}</dd>
    </div>
  );
}

export function VipPage() {
  const desk = useDesk();
  return (
    <div>
      <PageIntro title="VIP cards" sub="Thirty-day desk badges. They change the signal meter. They do not change real withdrawal rights." />
      {desk.vip ? (
        <Card className="mb-4 bg-ink text-paper">
          <p className="text-xs uppercase tracking-wide text-paper/70">Active membership</p>
          <p className="text-2xl font-bold">{desk.vip.name}</p>
          <p className="text-sm text-paper/70">Valid until {fmtDate(desk.vip.expiresAt)}</p>
        </Card>
      ) : null}
      <div className="grid gap-3 lg:grid-cols-3">
        {TIERS.map((tier) => (
          <Card key={tier.id} className={desk.vip?.id === tier.id ? "ring-2 ring-red-600" : ""}>
            <h2 className="text-lg font-semibold">{tier.name}</h2>
            <p className="mt-1 font-mono text-2xl font-semibold">{money(tier.price)}</p>
            <ul className="mt-3 space-y-2 text-sm text-body">
              {tier.perks.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="mt-4">
              <Btn
                disabled={desk.vip?.id === tier.id}
                onClick={() => run(desk.buyVip(tier.id, tier.name, tier.price), `${tier.name} is active`)}
              >
                {desk.vip?.id === tier.id ? "Current card" : "Get this card"}
              </Btn>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function GiveawaysPage() {
  const desk = useDesk();
  return (
    <div>
      <PageIntro title="Giveaways" sub="Enter with practice credit. Run the demo draw to resolve it on this device." />
      <div className="grid gap-3 lg:grid-cols-3">
        {GIVEAWAYS.map((g) => {
          const entered = desk.giveaways.includes(g.id);
          const drawn = desk.drawn.includes(g.id);
          return (
            <Card key={g.id}>
              <h2 className="text-lg font-semibold">{g.name}</h2>
              <p className="mt-1 text-sm text-muted">{g.blurb}</p>
              <dl className="mt-4 space-y-1 text-sm">
                <Spec k="Ticket" v={g.cost === 0 ? "Free" : money(g.cost)} />
                <Spec k="Prize" v={money(g.prize)} />
                <Spec k="Closes" v={fmtDate(g.ends)} />
              </dl>
              <div className="mt-4 flex flex-wrap gap-2">
                <Btn
                  disabled={entered || drawn}
                  kind={entered ? "ghost" : "primary"}
                  onClick={() => run(desk.enterGiveaway(g.id, g.cost), "You're entered")}
                >
                  {entered ? "Entered" : "Enter"}
                </Btn>
                {entered ? (
                  <Btn
                    kind="outline"
                    disabled={drawn}
                    onClick={() => {
                      const result = desk.drawGiveaway(g.id, g.prize, g.odds);
                      if (result === "NO_PRIZE") toast("No prize this round");
                      else run(result, "Prize credited");
                    }}
                  >
                    {drawn ? "Drawn" : "Run demo draw"}
                  </Btn>
                ) : null}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export function TradePage() {
  const quotes = useQuotes();
  const desk = useDesk();
  const [symbol, setSymbol] = useState(quotes[0]?.symbol ?? "NVDA");
  const quote = quoteBySymbol(quotes, symbol);
  const [qty, setQty] = useState("1");
  const [path, setPath] = useState<number[]>(() => Array.from({ length: 28 }, (_, i) => quote.price * (1 + Math.sin(i / 3) * 0.004)));
  const holding = desk.holdings.find((h) => h.symbol === symbol && h.mode === desk.mode);
  const livePath = useMemo(() => {
    const next = path.slice(-27);
    next.push(quote.price);
    return next;
  }, [path, quote.price]);

  function remember() {
    setPath((prev) => [...prev.slice(-27), quote.price]);
  }

  const change = ((quote.price - quote.open) / quote.open) * 100;
  return (
    <div>
      <PageIntro title="Quick trade" sub="Market orders fill at the tape on screen. Prices wander locally and are not exchange quotes." />
      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <div className="flex flex-wrap gap-2">
            {quotes.map((q) => (
              <button
                key={q.symbol}
                type="button"
                onClick={() => {
                  setSymbol(q.symbol);
                  setPath(Array.from({ length: 28 }, (_, i) => q.price * (1 + Math.sin(i / 3) * 0.004)));
                }}
                className={`min-h-11 rounded-xl px-3 text-sm font-medium ${
                  q.symbol === symbol ? "bg-red-600 text-paper" : "bg-canvas text-body"
                }`}
              >
                {q.symbol}
              </button>
            ))}
          </div>
          <div className="mt-4 flex items-end justify-between">
            <div>
              <p className="text-sm text-muted">{quote.name}</p>
              <p className="font-mono text-3xl font-semibold tabular-nums">{money(quote.price)}</p>
            </div>
            <p className={`text-sm font-semibold ${change >= 0 ? "text-up" : "text-red-600"}`}>
              {change >= 0 ? "+" : "−"}
              {Math.abs(change).toFixed(2)}%
            </p>
          </div>
          <Tape values={livePath} />
        </Card>
        <Card className="lg:col-span-2">
          <Field label="Quantity">
            <input className={fieldClass} inputMode="decimal" value={qty} onChange={(e) => setQty(e.target.value)} />
          </Field>
          <p className="mt-3 text-sm text-muted">
            Order value <span className="font-mono text-ink">{money(Number(qty || 0) * quote.price)}</span>
          </p>
          <p className="mt-1 text-sm text-muted">
            Cash <Money value={cashOf(desk)} hide={desk.hideBalance} />
          </p>
          {holding ? (
            <p className="mt-1 text-sm text-muted">
              Held {holding.qty} @ {money(holding.entry)} · open{" "}
              <Money value={(quote.price - holding.entry) * holding.qty} signed />
            </p>
          ) : null}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Btn
              onClick={() => {
                remember();
                run(desk.buyShares(symbol, Number(qty), quote.price), `Bought ${symbol}`);
              }}
            >
              Buy
            </Btn>
            <Btn
              kind="outline"
              onClick={() => {
                remember();
                run(desk.sellShares(symbol, Number(qty), quote.price), `Sold ${symbol}`);
              }}
            >
              Sell
            </Btn>
          </div>
        </Card>
      </div>
      <Card className="mt-4" flush>
        <h2 className="px-5 pt-5 font-semibold">Open positions</h2>
        {desk.holdings.filter((h) => h.mode === desk.mode).length === 0 ? (
          <Empty title="No open trades" body="Buy a symbol to start a position on this account." />
        ) : (
          <ul className="mt-2 divide-y divide-line">
            {desk.holdings
              .filter((h) => h.mode === desk.mode)
              .map((h) => {
                const q = quoteBySymbol(quotes, h.symbol);
                return (
                  <li key={h.id} className="flex items-center justify-between gap-3 px-5 py-3 text-sm">
                    <span>
                      <span className="font-semibold">{h.symbol}</span>
                      <span className="block text-xs text-muted">
                        {h.qty} @ {money(h.entry)}
                      </span>
                    </span>
                    <Money value={(q.price - h.entry) * h.qty} signed />
                  </li>
                );
              })}
          </ul>
        )}
      </Card>
    </div>
  );
}

function Tape({ values }: { values: number[] }) {
  const w = 480;
  const h = 140;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values
    .map((v, i) => {
      const x = (i / Math.max(1, values.length - 1)) * w;
      const y = h - ((v - min) / span) * (h - 12) - 6;
      return `${x},${y}`;
    })
    .join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mt-4 h-36 w-full" aria-hidden>
      <polyline fill="none" stroke="var(--color-red-600)" strokeWidth="2.5" points={pts} />
    </svg>
  );
}

export function BotsPage() {
  const desk = useDesk();
  const [amounts, setAmounts] = useState<Record<string, string>>({});
  const mine = desk.bots.filter((b) => b.mode === desk.mode);
  return (
    <div>
      <PageIntro title="Trading bots" sub="Each bot locks a stake and credits a scripted daily yield while it runs." />
      {mine.length > 0 ? (
        <div className="mb-4 grid gap-3 md:grid-cols-2">
          {mine.map((b) => (
            <Card key={b.id}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold">{b.name}</p>
                  <p className="text-xs text-muted">Running since {fmtDate(b.startedAt)}</p>
                </div>
                <Pill tone="up">Live</Pill>
              </div>
              <div className="mt-3 grid grid-cols-2 text-sm">
                <div>
                  <p className="text-xs text-muted">Stake</p>
                  <Money value={b.amount} />
                </div>
                <div>
                  <p className="text-xs text-muted">Yield</p>
                  <Money value={b.profit} signed />
                </div>
              </div>
              <div className="mt-3">
                <Btn kind="outline" onClick={() => run(desk.stopBot(b.id), "Stake returned")}>
                  Stop and return stake
                </Btn>
              </div>
            </Card>
          ))}
        </div>
      ) : null}
      <div className="grid gap-3 lg:grid-cols-2">
        {BOTS.map((b) => (
          <Card key={b.id}>
            <h2 className="text-lg font-semibold">{b.name}</h2>
            <p className="text-sm text-muted">{b.blurb}</p>
            <dl className="mt-3 grid grid-cols-3 gap-2 text-sm">
              <div>
                <dt className="text-xs text-muted">Win rate</dt>
                <dd className="font-semibold">{b.win}%</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Daily</dt>
                <dd className="font-semibold">
                  {b.dailyMin.toFixed(1)}–{b.dailyMax.toFixed(1)}%
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Min</dt>
                <dd className="font-semibold">{money(b.min)}</dd>
              </div>
            </dl>
            <form
              className="mt-4 flex flex-col gap-2 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                run(desk.startBot(b.id, Number(amounts[b.id] ?? b.min)), `${b.name} is running`);
              }}
            >
              <input
                className={fieldClass}
                inputMode="decimal"
                placeholder={String(b.min)}
                aria-label={`${b.name} stake`}
                value={amounts[b.id] ?? ""}
                onChange={(e) => setAmounts((s) => ({ ...s, [b.id]: e.target.value }))}
              />
              <Btn type="submit">Start</Btn>
            </form>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function CopyPage() {
  const desk = useDesk();
  const [stakes, setStakes] = useState<Record<string, string>>({});
  const mine = desk.copies.filter((c) => c.mode === desk.mode);
  return (
    <div>
      <PageIntro title="Copy trading" sub="Stake follows a desk profile. The yield is scripted from their published win rate." />
      {mine.length > 0 ? (
        <div className="mb-4 grid gap-3 md:grid-cols-2">
          {mine.map((c) => (
            <Card key={c.id}>
              <p className="font-semibold">Copying {c.name}</p>
              <p className="mt-2 text-sm">
                Stake <Money value={c.stake} /> · yield <Money value={c.profit} signed />
              </p>
              <div className="mt-3">
                <Btn kind="outline" onClick={() => run(desk.stopCopy(c.id), "Stake returned")}>
                  Stop copy
                </Btn>
              </div>
            </Card>
          ))}
        </div>
      ) : null}
      <div className="grid gap-3 lg:grid-cols-2">
        {TRADERS.map((t) => (
          <Card key={t.id}>
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-full bg-red-50 font-semibold text-red-600">
                {t.name
                  .split(" ")
                  .slice(0, 2)
                  .map((p) => p[0])
                  .join("")}
              </span>
              <div>
                <h2 className="font-semibold">{t.name}</h2>
                <p className="text-sm text-muted">{t.focus}</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1 text-warn">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className={`size-3.5 ${i < Math.round(t.rating) ? "fill-current" : "text-line-strong"}`} />
              ))}
              <span className="ml-1 text-xs text-muted">
                {t.rating} · {t.win}% win · {compact(t.followers)} followers
              </span>
            </div>
            <form
              className="mt-4 flex flex-col gap-2 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                run(desk.copyTrader(t.id, Number(stakes[t.id] ?? t.price)), `Copying ${t.name}`);
              }}
            >
              <input
                className={fieldClass}
                inputMode="decimal"
                placeholder={`From ${t.price}`}
                aria-label={`Stake for ${t.name}`}
                value={stakes[t.id] ?? ""}
                onChange={(e) => setStakes((s) => ({ ...s, [t.id]: e.target.value }))}
              />
              <Btn type="submit">Copy</Btn>
            </form>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function DepositsPage() {
  const desk = useDesk();
  const [amount, setAmount] = useState("500");
  const [method, setMethod] = useState("Card");
  const rows = desk.txs.filter((t) => t.mode === desk.mode && t.type === "deposit");
  return (
    <div>
      <PageIntro title="Deposits" sub="Credits the active practice account immediately. No card is charged." />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              run(desk.deposit(Number(amount)), `${method} deposit posted`);
            }}
          >
            <Field label="Amount">
              <input className={fieldClass} inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
            </Field>
            <Field label="Method">
              <select className={fieldClass} value={method} onChange={(e) => setMethod(e.target.value)}>
                <option>Card</option>
                <option>Bank transfer</option>
                <option>Crypto label</option>
              </select>
            </Field>
            <p className="text-xs text-muted">
              Available {money(cashOf(desk), { hide: desk.hideBalance })} on the {desk.mode} account.
            </p>
            <Btn type="submit" className="w-full">
              Credit account
            </Btn>
          </form>
        </Card>
        <Card flush>
          <h2 className="px-5 pt-5 font-semibold">Deposit history</h2>
          {rows.length === 0 ? (
            <Empty title="No deposits yet" body="Your first credit will show up here." />
          ) : (
            <ul className="mt-2 divide-y divide-line">
              {rows.map((t) => (
                <li key={t.id} className="flex items-center justify-between px-5 py-3 text-sm">
                  <span>
                    <span className="block font-medium">{t.title}</span>
                    <span className="text-xs text-muted">{fmtWhen(t.createdAt)}</span>
                  </span>
                  <Money value={t.amount} signed />
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}

export function WithdrawalsPage() {
  const desk = useDesk();
  const [amount, setAmount] = useState("100");
  const rows = desk.txs.filter((t) => t.mode === desk.mode && t.type === "withdrawal");
  return (
    <div>
      <PageIntro title="Withdrawals" sub="Debits the practice ledger after identity is confirmed. Nothing is paid out to a bank." />
      {desk.kyc !== "verified" ? (
        <Card className="mb-4">
          <p className="font-semibold">Verification required</p>
          <p className="mt-1 text-sm text-muted">Unlock withdrawals by confirming identity on this desk.</p>
          <Link to="/verify" className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-red-600">
            Start verification
          </Link>
        </Card>
      ) : null}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              run(desk.withdraw(Number(amount)), "Withdrawal posted");
            }}
          >
            <Field label="Amount">
              <input className={fieldClass} inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
            </Field>
            <Field label="Payout memo">
              <input className={fieldClass} defaultValue="Practice payout" readOnly />
            </Field>
            <Btn type="submit" className="w-full" disabled={desk.kyc !== "verified"}>
              Request withdrawal
            </Btn>
          </form>
        </Card>
        <Card flush>
          <h2 className="px-5 pt-5 font-semibold">Withdrawal history</h2>
          {rows.length === 0 ? (
            <Empty title="No withdrawals yet" body="Completed requests will list here." />
          ) : (
            <ul className="mt-2 divide-y divide-line">
              {rows.map((t) => (
                <li key={t.id} className="flex items-center justify-between px-5 py-3 text-sm">
                  <span className="text-muted">{fmtWhen(t.createdAt)}</span>
                  <Money value={t.amount} signed />
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}

export function WalletPage() {
  const desk = useDesk();
  return (
    <div>
      <PageIntro title="Connect wallet" sub="A label for the practice desk. The address below is not a deposit address." />
      <Card>
        {desk.walletOn ? (
          <div>
            <Pill tone="up">Linked</Pill>
            <p className="mt-3 font-mono text-sm">demo-wallet · {desk.code.toLowerCase()} · simulated</p>
            <p className="mt-2 max-w-lg text-sm text-muted">
              Do not send coins anywhere. This string only marks the account as linked inside TTSAS.
            </p>
            <div className="mt-4">
              <Btn kind="outline" onClick={() => desk.disconnectWallet()}>
                Remove label
              </Btn>
            </div>
          </div>
        ) : (
          <div>
            <p className="font-semibold">No wallet on file</p>
            <p className="mt-1 max-w-lg text-sm text-muted">
              Linking writes a simulated label onto this device so the dashboard can stop asking.
            </p>
            <div className="mt-4">
              <Btn onClick={() => desk.connectWallet()}>Link simulated wallet</Btn>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}

export function AccountPage() {
  const desk = useDesk();
  const [name, setName] = useState(desk.name);
  const [email, setEmail] = useState(desk.email);
  return (
    <div>
      <PageIntro title="Profile" sub="Member details for this practice desk." />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              run(desk.saveProfile(name, email), "Profile saved");
            }}
          >
            <Field label="Name">
              <input className={fieldClass} value={name} onChange={(e) => setName(e.target.value)} />
            </Field>
            <Field label="Email">
              <input className={fieldClass} value={email} onChange={(e) => setEmail(e.target.value)} />
            </Field>
            <Btn type="submit">Save</Btn>
          </form>
        </Card>
        <Card>
          <dl className="space-y-2 text-sm">
            <Spec k="Member number" v={desk.memberNo} />
            <Spec k="Status" v={desk.kyc} />
            <Spec k="Joined" v={fmtDate(desk.joinedAt)} />
            <Spec k="Mode" v={desk.mode} />
            <Spec k="Reservations" v={String(desk.reservations.filter((r) => r.mode === desk.mode).length)} />
          </dl>
          <div className="mt-4">
            <Btn kind="outline" onClick={() => desk.reset()}>
              Reset practice data
            </Btn>
          </div>
        </Card>
      </div>
    </div>
  );
}

export function VerifyPage() {
  const desk = useDesk();
  const [full, setFull] = useState(desk.name);
  const [idNo, setIdNo] = useState("");
  return (
    <div>
      <PageIntro title="Verify identity" sub="The check stays in the browser. Completing it only unlocks practice withdrawals." />
      {desk.kyc === "verified" ? (
        <Card>
          <Pill tone="up">Verified</Pill>
          <p className="mt-3 font-semibold">Identity confirmed</p>
          <p className="text-sm text-muted">Withdrawals are open on both the live and demo ledgers.</p>
        </Card>
      ) : (
        <Card>
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (full.trim().length < 2 || idNo.trim().length < 4) {
                run("Enter your name and an ID reference.", "");
                return;
              }
              run(desk.submitKyc(), "Submitted for review");
            }}
          >
            <Field label="Full name">
              <input className={fieldClass} value={full} onChange={(e) => setFull(e.target.value)} />
            </Field>
            <Field label="ID type">
              <select className={fieldClass} defaultValue="Passport">
                <option>Passport</option>
                <option>National ID</option>
                <option>Driver licence</option>
              </select>
            </Field>
            <Field label="ID reference">
              <input className={fieldClass} value={idNo} onChange={(e) => setIdNo(e.target.value)} placeholder="Any reference" />
            </Field>
            {desk.kyc === "pending" ? (
              <p className="text-sm text-muted">Submission is in review. Finish the demo check when you are ready.</p>
            ) : (
              <Btn type="submit">Submit for review</Btn>
            )}
          </form>
          {desk.kyc === "pending" ? (
            <div className="mt-3">
              <Btn onClick={() => desk.approveKyc()}>Complete demo review</Btn>
            </div>
          ) : null}
        </Card>
      )}
    </div>
  );
}

export function ReferPage() {
  const desk = useDesk();
  return (
    <div>
      <PageIntro title="Refer & earn" sub="Share the code. A simulated signup credits $25 to the active account." />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Your code</p>
          <p className="mt-2 font-mono text-3xl font-semibold">{desk.code}</p>
          <p className="mt-2 text-sm text-muted">{desk.referrals} people counted on this desk.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Btn
              kind="outline"
              onClick={() => {
                void navigator.clipboard?.writeText(desk.code);
                run(null, "Code copied");
              }}
            >
              Copy code
            </Btn>
            <Btn onClick={() => desk.simulateReferral()}>Simulate a signup</Btn>
          </div>
        </Card>
        <Card>
          <h2 className="font-semibold">How it works</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-body">
            <li>Share {desk.code} with someone who opens a desk.</li>
            <li>When their first plan is funded, a bonus posts to you.</li>
            <li>On this demo, the signup button plays that step immediately.</li>
          </ol>
        </Card>
      </div>
    </div>
  );
}

export function SupportPage() {
  const desk = useDesk();
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  return (
    <div>
      <PageIntro title="Support" sub="Notes stay on this device. Use the corner chat for a short answer." />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              const err = desk.addTicket(subject, body);
              run(err, "Note saved");
              if (!err) {
                setSubject("");
                setBody("");
              }
            }}
          >
            <Field label="Subject">
              <input className={fieldClass} value={subject} onChange={(e) => setSubject(e.target.value)} />
            </Field>
            <Field label="Message">
              <textarea className={`${fieldClass} min-h-28 py-3`} value={body} onChange={(e) => setBody(e.target.value)} />
            </Field>
            <Btn type="submit">Save note</Btn>
          </form>
        </Card>
        <Card flush>
          <h2 className="px-5 pt-5 font-semibold">Your notes</h2>
          {desk.tickets.length === 0 ? (
            <Empty title="No notes yet" body="A saved note and its reply will show here." />
          ) : (
            <ul className="mt-2 divide-y divide-line">
              {desk.tickets.map((t) => (
                <li key={t.id} className="px-5 py-3">
                  <p className="text-sm font-semibold">{t.subject}</p>
                  <p className="text-sm text-body">{t.body}</p>
                  <p className="mt-2 text-sm text-muted">{t.reply}</p>
                  <p className="mt-1 text-xs text-faint">{fmtWhen(t.createdAt)}</p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}

export function NotificationsPage() {
  const desk = useDesk();
  return (
    <div>
      <PageIntro title="Notifications" sub="Desk events on this device.">
        <Btn kind="outline" onClick={() => desk.markAllRead()}>
          Mark all read
        </Btn>
      </PageIntro>
      <Card flush>
        {desk.notes.length === 0 ? (
          <Empty title="No notifications yet" body="Deposits, plans and verification updates land here." />
        ) : (
          <ul className="divide-y divide-line">
            {desk.notes.map((n) => (
              <li key={n.id}>
                <button type="button" onClick={() => desk.markRead(n.id)} className="flex w-full gap-3 px-5 py-4 text-left">
                  <span className={`mt-1 size-2 shrink-0 rounded-full ${n.read ? "bg-line-strong" : "bg-red-600"}`} />
                  <span>
                    <span className="block text-sm font-semibold">{n.title}</span>
                    <span className="block text-sm text-muted">{n.body}</span>
                    <span className="mt-1 block text-xs text-faint">{fmtWhen(n.createdAt)}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
