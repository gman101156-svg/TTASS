import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  BadgeCheck,
  Bot,
  Car,
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { BOTS, CARS, TRADERS, vehiclePrice } from "@/lib/desk/catalog";
import { fmtDate, fmtWhen, money, compact } from "@/lib/desk/format";
import { useQuotes } from "@/lib/desk/market";
import { cashOf, signalScore, totals, useDesk } from "@/lib/desk/store";
import { VehicleArt } from "./vehicle";
import { Btn, Card, Empty, Money, Pill, TextLink } from "./ui";

export function Dashboard() {
  const desk = useDesk();
  const quotes = useQuotes();
  const balance = cashOf(desk);
  const stat = totals(desk);
  const signal = signalScore(desk);
  const txs = desk.txs.filter((t) => t.mode === desk.mode).slice(0, 6);
  const plans = desk.positions.filter((p) => p.mode === desk.mode);
  const [kycOpen, setKycOpen] = useState(true);
  const [walletBanner, setWalletBanner] = useState(true);

  useEffect(() => {
    document.title = "Dashboard · TTSAS";
  }, []);

  const series = useMemo(() => spark(balance), [balance]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Welcome back, {desk.name.split(" ")[0]}
          </h1>
          <p className="mt-1 text-sm text-muted">Your investment dashboard overview</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <TextLink to="/deposits">Deposit</TextLink>
          <Link
            to="/withdrawals"
            className="inline-flex min-h-11 items-center rounded-xl bg-canvas px-4 text-sm font-medium text-body hover:bg-line"
          >
            Withdraw
          </Link>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {quotes.map((q) => {
          const ch = ((q.price - q.open) / q.open) * 100;
          const up = q.price >= q.prev;
          return (
            <Link
              key={q.symbol}
              to="/trade"
              className="min-w-36 shrink-0 rounded-2xl border border-line bg-paper px-3 py-2"
            >
              <p className="text-xs font-semibold text-muted">{q.symbol}</p>
              <p className="font-mono text-sm font-semibold tabular-nums">{money(q.price)}</p>
              <p className={`text-xs font-medium ${up ? "text-up" : "text-red-600"}`}>
                {ch >= 0 ? "+" : "−"}
                {Math.abs(ch).toFixed(2)}%
              </p>
            </Link>
          );
        })}
      </div>

      {desk.mode === "demo" ? (
        <Card className="bg-ink text-paper">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-lg font-bold">Demo account active</p>
              <p className="mt-1 text-sm text-paper/80">
                Virtual balance {money(desk.demo, { hide: desk.hideBalance })}. Practice orders stay off the live ledger.
              </p>
            </div>
            <Btn kind="outline" className="bg-transparent text-paper ring-paper/30" onClick={() => desk.setMode("live")}>
              Go live
            </Btn>
          </div>
        </Card>
      ) : (
        <Card className="overflow-hidden bg-red-600 text-paper">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-lg font-bold">Start demo trading</p>
              <p className="mt-1 max-w-xl text-sm text-paper/85">
                Practice with virtual money — risk-free learning before you move size on the live ledger.
              </p>
            </div>
            <Btn kind="outline" className="bg-paper text-red-600 ring-0" onClick={() => desk.setMode("demo")}>
              Start demo
            </Btn>
          </div>
        </Card>
      )}

      <div className="grid gap-4 xl:grid-cols-5">
        <Card className="flex flex-col xl:col-span-2">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">Account balance</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight">
                <Money value={balance} hide={desk.hideBalance} />
              </p>
              <p className="mt-1 text-xs text-muted">Last updated {fmtWhen(desk.txs[0]?.createdAt ?? desk.lastAccrual)}</p>
            </div>
            <button
              type="button"
              aria-label={desk.hideBalance ? "Show balance" : "Hide balance"}
              onClick={() => desk.toggleHide()}
              className="grid size-11 place-items-center rounded-xl text-muted hover:bg-canvas"
            >
              {desk.hideBalance ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
            </button>
          </div>
          <Spark values={series} />
          <div className="mt-auto grid grid-cols-2 gap-2 pt-2">
            <span className="rounded-xl bg-canvas px-3 py-2 text-xs font-medium capitalize text-body">{desk.mode} account</span>
            <span className="rounded-xl bg-canvas px-3 py-2 text-xs font-medium text-body">
              {desk.kyc === "verified" ? "Verified" : desk.kyc === "pending" ? "In review" : "Unverified"}
            </span>
          </div>
        </Card>
        <div className="grid grid-cols-2 gap-4 xl:col-span-3">
          <Mini label="Total profit" sub="All time" value={<Money value={stat.profit} signed />} />
          <Mini label="Total deposit" sub="Credited in" value={<Money value={stat.deposit} />} />
          <Mini label="Total withdrawal" sub="Paid out" value={<Money value={stat.withdrawal} />} />
          <Mini label="Bonus" sub="Credited to balance" value={<Money value={stat.bonus} />} />
        </div>
      </div>

      {desk.kyc === "verified" ? (
        <Card className="flex items-start gap-3">
          <BadgeCheck className="size-5 text-up" />
          <div>
            <p className="font-semibold">Account verified</p>
            <p className="text-sm text-muted">Your identity has been confirmed — withdrawals are open on this desk.</p>
          </div>
        </Card>
      ) : (
        <Card flush>
          <button
            type="button"
            className="flex w-full items-center gap-3 p-5 text-left"
            aria-expanded={kycOpen}
            onClick={() => setKycOpen((v) => !v)}
          >
            <ShieldCheck className="size-5 shrink-0 text-red-600" />
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">Identity verification</span>
              <span className="block text-sm text-muted">
                {desk.kyc === "pending"
                  ? "Your documents are being reviewed"
                  : "Verify your identity to unlock withdrawals"}
              </span>
            </span>
            <span className="text-xs font-medium text-muted">{kycOpen ? "Hide" : "View"}</span>
          </button>
          {kycOpen ? (
            <div className="space-y-4 px-5 pb-5">
              <ol className="grid gap-2 text-sm sm:grid-cols-3">
                {["Submitted", "Review", "Complete"].map((step, i) => {
                  const done = desk.kyc === "pending" ? i === 0 : false;
                  return (
                    <li key={step} className={`rounded-xl px-3 py-2 ${done ? "bg-up-soft text-up" : "bg-canvas text-muted"}`}>
                      {step}
                    </li>
                  );
                })}
              </ol>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-canvas p-3">
                  <p className="text-sm font-semibold">Enhanced security</p>
                  <p className="text-xs text-muted">Protects the account and its payouts.</p>
                </div>
                <div className="rounded-xl bg-canvas p-3">
                  <p className="text-sm font-semibold">Higher limits</p>
                  <p className="text-xs text-muted">Unlock withdrawals and the rest of the desk.</p>
                </div>
              </div>
              <TextLink to="/verify">{desk.kyc === "pending" ? "Review status" : "Start verification"}</TextLink>
            </div>
          ) : null}
        </Card>
      )}

      {!desk.walletOn && walletBanner ? (
        <Card className="relative">
          <button
            type="button"
            aria-label="Dismiss"
            onClick={() => setWalletBanner(false)}
            className="absolute right-3 top-3 text-xs font-medium text-muted"
          >
            Dismiss
          </button>
          <div className="flex flex-col gap-3 pr-16 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Wallet className="mt-0.5 size-5 text-red-600" />
              <div>
                <p className="font-semibold">Connect your wallet</p>
                <p className="text-sm text-muted">
                  Link a simulated wallet label so deposits and payouts have a name on file. It cannot receive real coins.
                </p>
              </div>
            </div>
            <TextLink to="/wallet">Connect wallet</TextLink>
          </div>
        </Card>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-2">
        <Card flush className="flex flex-col">
          <div className="flex items-center justify-between px-5 pt-5">
            <h2 className="font-semibold">Recent activity</h2>
            <Link to="/statement" className="text-sm font-medium text-red-600">
              View all
            </Link>
          </div>
          {txs.length === 0 ? (
            <Empty title="No activity yet" body="Deposits, withdrawals, trades and payouts will appear here." />
          ) : (
            <ul className="mt-2 divide-y divide-line">
              {txs.map((t) => (
                <li key={t.id} className="flex items-center gap-3 px-5 py-3">
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-lg text-xs font-bold ${
                      t.amount >= 0 ? "bg-up-soft text-up" : "bg-down-soft text-red-600"
                    }`}
                  >
                    {t.amount >= 0 ? "+" : "−"}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{t.title}</span>
                    <span className="block text-xs text-muted">{fmtWhen(t.createdAt)}</span>
                  </span>
                  <span className="text-right">
                    <Money value={t.amount} signed className="block text-sm font-medium" />
                    <span className="block text-xs text-muted">{money(t.balanceAfter, { hide: desk.hideBalance })}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <div className="space-y-4">
          <Card>
            <h2 className="font-semibold">Refer & earn</h2>
            <p className="mt-1 text-sm text-muted">Invite people you know and earn a commission on what they invest.</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-canvas p-3">
                <p className="text-xs text-muted">Referrals</p>
                <p className="text-lg font-semibold">{desk.referrals}</p>
              </div>
              <div className="rounded-xl bg-canvas p-3">
                <p className="text-xs text-muted">Earned</p>
                <p className="text-lg font-semibold">
                  <Money value={stat.bonus} hide={desk.hideBalance} />
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted">Personal referral code</p>
            <div className="mt-2 flex gap-2">
              <input readOnly value={desk.code} className="min-h-11 flex-1 rounded-xl border border-line bg-canvas px-3 font-mono text-sm" />
              <button
                type="button"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-canvas px-3 text-sm font-medium"
                onClick={() => {
                  void navigator.clipboard?.writeText(desk.code);
                  toast.success("Copied to clipboard");
                }}
              >
                <Copy className="size-4" />
                Copy
              </button>
            </div>
            <Link to="/refer" className="mt-3 inline-flex text-sm font-medium text-red-600">
              Learn more
            </Link>
          </Card>
          <Card>
            <h2 className="font-semibold">Account snapshot</h2>
            <dl className="mt-3 space-y-2 text-sm">
              <Row k="Member number" v={desk.memberNo} />
              <Row k="Account status" v={desk.mode === "demo" ? "Demo" : "Active"} />
              <Row k="Email" v={desk.email} />
              <Row k="Joined" v={fmtDate(desk.joinedAt)} />
            </dl>
          </Card>
        </div>
      </div>

      {desk.vip ? (
        <Card className="bg-ink text-paper">
          <div className="flex items-center gap-4">
            <span className="grid size-12 place-items-center rounded-xl bg-paper/15">
              <Sparkles className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-paper/70">Active membership</p>
              <p className="text-lg font-bold">{desk.vip.name}</p>
              <p className="text-xs text-paper/70">Valid until {fmtDate(desk.vip.expiresAt)}</p>
            </div>
            <Link to="/vip" className="text-sm font-medium text-paper">
              View benefits
            </Link>
          </div>
        </Card>
      ) : null}

      {plans.length > 0 ? (
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-semibold">Active plans</h2>
            <Link to="/investments" className="text-sm font-medium text-red-600">
              View all
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {plans.map((p) => (
              <Card key={p.id}>
                <div className="flex items-start justify-between gap-2">
                  <p className="font-semibold">{p.name}</p>
                  <Pill tone={new Date(p.expiresAt) > new Date() ? "up" : "warn"}>
                    {new Date(p.expiresAt) > new Date() ? "Active" : "Matured"}
                  </Pill>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-xs text-muted">Invested</p>
                    <Money value={p.amount} hide={desk.hideBalance} />
                  </div>
                  <div>
                    <p className="text-xs text-muted">Profit</p>
                    <Money value={p.profit} signed hide={desk.hideBalance} />
                  </div>
                </div>
                <p className="mt-3 text-xs text-muted">Matures {fmtDate(p.expiresAt)}</p>
                <Link to="/investments/$id" params={{ id: p.id }} className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-red-600">
                  View position <ChevronRight className="size-4" />
                </Link>
              </Card>
            ))}
          </div>
        </section>
      ) : null}

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-semibold">
            <Bot className="size-4" /> Trading bots
          </h2>
          <Link to="/bots" className="text-sm font-medium text-red-600">
            View all
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BOTS.slice(0, 4).map((b) => (
            <Card key={b.id}>
              <p className="font-semibold">{b.name}</p>
              <p className="text-xs text-muted">{b.style}</p>
              <div className="mt-3 flex items-center justify-between text-sm">
                <span className="text-muted">Win rate</span>
                <span className="font-semibold">{b.win}%</span>
              </div>
              <div className="mt-1 flex items-center justify-between text-sm">
                <span className="text-muted">Daily yield</span>
                <span className="font-semibold">
                  {b.dailyMin.toFixed(1)}–{b.dailyMax.toFixed(1)}%
                </span>
              </div>
              <p className="mt-3 text-xs text-muted">Min {money(b.min)}</p>
              <Link to="/bots" className="mt-2 inline-flex text-sm font-medium text-red-600">
                Invest
              </Link>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-semibold">
            <Users className="size-4" /> Top traders
          </h2>
          <Link to="/copy" className="text-sm font-medium text-red-600">
            View all
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TRADERS.map((t) => (
            <Card key={t.id}>
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-red-50 text-sm font-semibold text-red-600">
                  {t.name
                    .split(" ")
                    .slice(0, 2)
                    .map((p) => p[0])
                    .join("")}
                </span>
                <span>
                  <span className="block text-sm font-semibold">{t.name}</span>
                  <span className="block text-xs text-muted">{t.focus}</span>
                </span>
              </div>
              <p className="mt-3 text-sm">
                <span className="font-semibold">{t.win}%</span> <span className="text-muted">win · {compact(t.followers)} followers</span>
              </p>
              <p className="mt-1 text-xs text-muted">From {money(t.price)}</p>
              <Link to="/copy" className="mt-2 inline-flex text-sm font-medium text-red-600">
                Copy
              </Link>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-semibold">
            <Car className="size-4" /> Featured vehicles
          </h2>
          <Link to="/cars" className="text-sm font-medium text-red-600">
            View all
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CARS.filter((c) => c.featured).map((car) => (
            <Card key={car.slug} flush className="overflow-hidden">
              <div className="relative h-40">
                <VehicleArt kind={car.kind} tone={car.tone} name={car.name} />
                <span className="absolute left-2 top-2 rounded-md bg-red-600 px-2 py-0.5 text-xs font-bold text-paper">
                  Featured
                </span>
                {car.sale ? (
                  <span className="absolute right-2 top-2 rounded-md bg-ink px-2 py-0.5 text-xs font-bold text-paper">Sale</span>
                ) : null}
              </div>
              <div className="p-4">
                <p className="font-semibold">
                  {car.year} {car.name}
                </p>
                <p className="text-xs text-muted">{car.transmission}</p>
                <p className="mt-2 flex items-baseline gap-2">
                  <span className="font-mono text-lg font-semibold">{money(vehiclePrice(car))}</span>
                  {car.sale ? <span className="text-xs text-muted line-through">{money(car.price)}</span> : null}
                </p>
                <Link to="/cars/$slug" params={{ slug: car.slug }} className="mt-2 inline-flex text-sm font-medium text-red-600">
                  View vehicle
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold">Trading signal strength</h2>
            <p className="text-sm text-muted">{signal.hint}</p>
          </div>
          <Pill tone={signal.score >= 72 ? "up" : signal.score >= 45 ? "warn" : "down"}>{signal.label}</Pill>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-canvas">
          <div
            className={`h-full rounded-full ${signal.score >= 72 ? "bg-up" : signal.score >= 45 ? "bg-warn" : "bg-red-600"}`}
            style={{ width: `${signal.score}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-muted">{signal.score} / 100 · from verification, balance, and open books</p>
      </Card>
    </div>
  );
}

function Mini({ label, sub, value }: { label: string; sub: string; value: React.ReactNode }) {
  return (
    <Card>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
      <p className="mt-2 text-xl font-semibold">{value}</p>
      <p className="mt-1 text-xs text-muted">{sub}</p>
    </Card>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-muted">{k}</dt>
      <dd className="truncate font-medium">{v}</dd>
    </div>
  );
}

function Spark({ values }: { values: number[] }) {
  const w = 320;
  const h = 72;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * w;
      const y = h - ((v - min) / span) * (h - 8) - 4;
      return `${x},${y}`;
    })
    .join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mt-3 h-16 w-full" aria-hidden>
      <polyline fill="none" stroke="var(--color-red-600)" strokeWidth="2.5" points={pts} />
    </svg>
  );
}

function spark(balance: number) {
  const values: number[] = [];
  let v = balance * 0.78;
  for (let i = 0; i < 18; i++) {
    v = v + (balance - v) * 0.16 + Math.sin(i * 1.15) * balance * 0.012;
    values.push(v);
  }
  values[values.length - 1] = balance;
  return values;
}
