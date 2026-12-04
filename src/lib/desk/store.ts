import { create } from "zustand";
import { persist } from "zustand/middleware";
import { BOTS, PLANS, TRADERS, vehiclePrice, type Vehicle } from "./catalog";

export type Mode = "live" | "demo";
export type Kyc = "unverified" | "pending" | "verified";
export type TxType =
  | "deposit"
  | "withdrawal"
  | "profit"
  | "bonus"
  | "trade"
  | "investment"
  | "referral"
  | "fee"
  | "hold";

export type Tx = {
  id: string;
  type: TxType;
  title: string;
  amount: number;
  pnl?: number;
  balanceAfter: number;
  createdAt: string;
  mode: Mode;
};

export type Position = {
  id: string;
  planId: string;
  name: string;
  amount: number;
  dailyRate: number;
  profit: number;
  startedAt: string;
  expiresAt: string;
  mode: Mode;
};

export type BotSlot = {
  id: string;
  botId: string;
  name: string;
  amount: number;
  profit: number;
  dailyRate: number;
  startedAt: string;
  mode: Mode;
};

export type CopySlot = {
  id: string;
  traderId: string;
  name: string;
  stake: number;
  profit: number;
  dailyRate: number;
  startedAt: string;
  mode: Mode;
};

export type Holding = {
  id: string;
  symbol: string;
  qty: number;
  entry: number;
  mode: Mode;
};

export type Reservation = {
  id: string;
  slug: string;
  name: string;
  hold: number;
  createdAt: string;
  mode: Mode;
};

export type Ticket = {
  id: string;
  subject: string;
  body: string;
  status: "open" | "answered";
  createdAt: string;
  reply: string;
};

export type Note = {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
};

export type DeskState = {
  name: string;
  email: string;
  memberNo: string;
  joinedAt: string;
  kyc: Kyc;
  mode: Mode;
  hideBalance: boolean;
  live: number;
  demo: number;
  referrals: number;
  code: string;
  vip: { id: string; name: string; expiresAt: string } | null;
  walletOn: boolean;
  positions: Position[];
  bots: BotSlot[];
  copies: CopySlot[];
  holdings: Holding[];
  reservations: Reservation[];
  giveaways: string[];
  drawn: string[];
  tickets: Ticket[];
  notes: Note[];
  txs: Tx[];
  lastAccrual: string;
};

type DeskStore = DeskState & {
  accrue: () => void;
  toggleHide: () => void;
  setMode: (mode: Mode) => void;
  deposit: (amount: number) => string | null;
  withdraw: (amount: number) => string | null;
  buyPlan: (planId: string, amount: number) => string | null;
  closePlan: (id: string) => string | null;
  startBot: (botId: string, amount: number) => string | null;
  stopBot: (id: string) => string | null;
  copyTrader: (traderId: string, stake: number) => string | null;
  stopCopy: (id: string) => string | null;
  buyShares: (symbol: string, qty: number, price: number) => string | null;
  sellShares: (symbol: string, qty: number, price: number) => string | null;
  reserve: (car: Vehicle) => string | null;
  release: (slug: string) => string | null;
  enterGiveaway: (id: string, cost: number) => string | null;
  drawGiveaway: (id: string, prize: number, odds: number) => string | null;
  buyVip: (id: string, name: string, price: number) => string | null;
  connectWallet: () => void;
  disconnectWallet: () => void;
  saveProfile: (name: string, email: string) => string | null;
  submitKyc: () => string | null;
  approveKyc: () => void;
  addTicket: (subject: string, body: string) => string | null;
  simulateReferral: () => void;
  markAllRead: () => void;
  markRead: (id: string) => void;
  reset: () => void;
};

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function round2(n: number) {
  return Math.round(n * 100) / 100;
}

export function cashOf(s: Pick<DeskState, "mode" | "live" | "demo">) {
  return s.mode === "live" ? s.live : s.demo;
}

function seed(): DeskState {
  const steps: { type: TxType; title: string; amount: number; at: string; pnl?: number }[] = [
    { type: "deposit", title: "Deposit", amount: 14000, at: "2026-11-20T09:00:00.000Z" },
    { type: "bonus", title: "Welcome bonus", amount: 250, at: "2026-11-28T10:00:00.000Z" },
    { type: "investment", title: "Growth plan", amount: -2000, at: "2026-11-29T09:00:00.000Z" },
    { type: "profit", title: "Scripted yield", amount: 640, at: "2026-12-01T08:00:00.000Z" },
    { type: "trade", title: "Buy NVDA", amount: -1420, at: "2026-12-02T13:10:00.000Z" },
    { type: "withdrawal", title: "Withdrawal", amount: -800, at: "2026-12-02T16:40:00.000Z" },
    { type: "referral", title: "Referral bonus", amount: 180, at: "2026-12-03T11:20:00.000Z" },
    { type: "deposit", title: "Deposit", amount: 1990, at: "2026-12-04T09:10:00.000Z" },
  ];
  let bal = 0;
  const liveTxs: Tx[] = steps.map((step) => {
    bal = round2(bal + step.amount);
    return {
      id: uid(),
      type: step.type,
      title: step.title,
      amount: step.amount,
      pnl: step.pnl,
      balanceAfter: bal,
      createdAt: step.at,
      mode: "live",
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
    demo: 100000,
    referrals: 3,
    code: "JH10428",
    vip: null,
    walletOn: false,
    positions: [
      {
        id: "pos-growth",
        planId: "growth",
        name: "Growth",
        amount: 2000,
        dailyRate: 0.012,
        profit: 86.4,
        startedAt: "2026-11-29T09:00:00.000Z",
        expiresAt: "2026-12-13T09:00:00.000Z",
        mode: "live",
      },
    ],
    bots: [],
    copies: [],
    holdings: [{ id: "hold-nvda", symbol: "NVDA", qty: 10, entry: 142, mode: "live" }],
    reservations: [],
    giveaways: [],
    drawn: [],
    tickets: [],
    notes: [
      {
        id: "n1",
        title: "Deposit posted",
        body: "A practice deposit of $1,990.00 is on the live ledger.",
        createdAt: "2026-12-04T09:10:00.000Z",
        read: false,
      },
      {
        id: "n2",
        title: "Identity still open",
        body: "Verify the account to unlock withdrawals on this desk.",
        createdAt: "2026-12-03T09:00:00.000Z",
        read: false,
      },
    ],
    txs: [
      {
        id: "demo-fund",
        type: "deposit",
        title: "Demo funding",
        amount: 100000,
        balanceAfter: 100000,
        createdAt: "2026-11-20T09:00:00.000Z",
        mode: "demo",
      },
      ...liveTxs.reverse(),
    ],
    lastAccrual: "2026-12-04T12:00:00.000Z",
  };
}

function note(title: string, body: string): Note {
  return { id: uid(), title, body, createdAt: new Date().toISOString(), read: false };
}

function append(
  s: DeskStore,
  delta: number,
  tx: { type: TxType; title: string; pnl?: number },
  patch: Partial<DeskState>,
  extra?: { title: string; body: string },
): DeskStore {
  const next = round2(cashOf(s) + delta);
  const createdAt = new Date().toISOString();
  const row: Tx = {
    id: uid(),
    type: tx.type,
    title: tx.title,
    amount: round2(delta),
    pnl: tx.pnl,
    balanceAfter: next,
    createdAt,
    mode: s.mode,
  };
  const balPatch = s.mode === "live" ? { live: next } : { demo: next };
  const notes = extra ? [note(extra.title, extra.body), ...s.notes].slice(0, 40) : s.notes;
  return {
    ...s,
    ...patch,
    ...balPatch,
    notes,
    txs: [row, ...s.txs].slice(0, 300),
  };
}

function sameMode<T extends { mode: Mode }>(row: T, mode: Mode) {
  return row.mode === mode;
}

export function totals(s: DeskState) {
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
    bonus: round2(bonus),
  };
}

export function signalScore(s: DeskState) {
  let score = 22;
  if (s.kyc === "verified") score += 18;
  if (s.kyc === "pending") score += 6;
  if (cashOf(s) > 1000) score += 14;
  if (s.positions.some((p) => sameMode(p, s.mode))) score += 16;
  if (s.bots.some((b) => sameMode(b, s.mode)) || s.copies.some((c) => sameMode(c, s.mode))) score += 12;
  if (s.holdings.some((h) => sameMode(h, s.mode))) score += 8;
  if (s.vip?.id === "pulse") score += 4;
  if (s.vip?.id === "current") score += 8;
  if (s.vip?.id === "apex") score += 12;
  score = Math.max(8, Math.min(96, score));
  if (score < 45) {
    return {
      score,
      label: "Weak Signal",
      hint: "Trade conservatively while your account signal is low.",
    };
  }
  if (score < 72) {
    return {
      score,
      label: "Moderate Signal",
      hint: "Conditions are workable — keep position sizes measured.",
    };
  }
  return {
    score,
    label: "Strong Signal",
    hint: "Conditions on your account are favourable right now.",
  };
}

const DATA_KEYS: (keyof DeskState)[] = [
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
  "lastAccrual",
];

export const useDesk = create<DeskStore>()(
  persist(
    (set, get) => ({
      ...seed(),
      accrue: () => {
        const s = get();
        const now = Date.now();
        const elapsed = Math.min(now - new Date(s.lastAccrual).getTime(), 48 * 3600 * 1000);
        if (elapsed < 60_000) return;
        const days = elapsed / 86400000;
        const positions = s.positions.map((p) => ({ ...p }));
        const bots = s.bots.map((b) => ({ ...b }));
        const copies = s.copies.map((c) => ({ ...c }));
        const buckets: Record<Mode, number> = { live: 0, demo: 0 };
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
        const extra: Tx[] = [];
        (["live", "demo"] as const).forEach((mode) => {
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
            createdAt: new Date().toISOString(),
            mode,
          });
        });
        set({
          positions,
          bots,
          copies,
          live,
          demo,
          lastAccrual: new Date().toISOString(),
          txs: [...extra, ...s.txs].slice(0, 300),
        });
      },
      toggleHide: () => set((s) => ({ hideBalance: !s.hideBalance })),
      setMode: (mode) => set({ mode }),
      deposit: (amount) => {
        if (!Number.isFinite(amount) || amount < 50) return "Enter at least $50.";
        if (amount > 250000) return "Demo deposits are capped at $250,000.";
        set((s) =>
          append(
            s,
            amount,
            { type: "deposit", title: "Deposit" },
            {},
            { title: "Deposit posted", body: "Practice funds were added to the active account. Nothing was charged." },
          ),
        );
        return null;
      },
      withdraw: (amount) => {
        const s = get();
        if (s.kyc !== "verified") return "Verify your identity before withdrawing.";
        if (!Number.isFinite(amount) || amount < 20) return "Enter at least $20.";
        if (amount > cashOf(s)) return "That is more than the active balance.";
        set((st) =>
          append(
            st,
            -amount,
            { type: "withdrawal", title: "Withdrawal" },
            {},
            {
              title: "Withdrawal posted",
              body: "The practice ledger was debited. No real payout was sent.",
            },
          ),
        );
        return null;
      },
      buyPlan: (planId, amount) => {
        const plan = PLANS.find((p) => p.id === planId);
        if (!plan) return "Unknown plan.";
        if (!Number.isFinite(amount) || amount < plan.min || amount > plan.max) {
          return `Use an amount between $${plan.min.toLocaleString()} and $${plan.max.toLocaleString()}.`;
        }
        const s = get();
        if (cashOf(s) < amount) return "Not enough balance on this account.";
        const start = new Date();
        const pos: Position = {
          id: uid(),
          planId: plan.id,
          name: plan.name,
          amount: round2(amount),
          dailyRate: plan.daily,
          profit: 0,
          startedAt: start.toISOString(),
          expiresAt: new Date(start.getTime() + plan.days * 86400000).toISOString(),
          mode: s.mode,
        };
        set((st) =>
          append(
            st,
            -amount,
            { type: "investment", title: `${plan.name} plan` },
            { positions: [pos, ...st.positions] },
            { title: "Plan opened", body: `${plan.name} is active on the ${st.mode} account.` },
          ),
        );
        return null;
      },
      closePlan: (id) => {
        const s = get();
        const pos = s.positions.find((p) => p.id === id);
        if (!pos) return "That plan is already closed.";
        if (pos.mode !== s.mode) return `Switch to the ${pos.mode} account to close it.`;
        set((st) =>
          append(
            st,
            pos.amount,
            { type: "investment", title: `Closed ${pos.name}` },
            { positions: st.positions.filter((p) => p.id !== id) },
            { title: "Plan closed", body: "Principal returned to the active balance. Yield already credited stays." },
          ),
        );
        return null;
      },
      startBot: (botId, amount) => {
        const bot = BOTS.find((b) => b.id === botId);
        if (!bot) return "Unknown bot.";
        if (!Number.isFinite(amount) || amount < bot.min) return `Minimum for ${bot.name} is $${bot.min}.`;
        const s = get();
        if (cashOf(s) < amount) return "Not enough balance on this account.";
        if (s.bots.some((b) => b.botId === botId && b.mode === s.mode)) return "That bot is already running here.";
        const slot: BotSlot = {
          id: uid(),
          botId,
          name: bot.name,
          amount: round2(amount),
          profit: 0,
          dailyRate: (bot.dailyMin + bot.dailyMax) / 200,
          startedAt: new Date().toISOString(),
          mode: s.mode,
        };
        set((st) =>
          append(st, -amount, { type: "investment", title: `${bot.name}` }, { bots: [slot, ...st.bots] }),
        );
        return null;
      },
      stopBot: (id) => {
        const s = get();
        const slot = s.bots.find((b) => b.id === id);
        if (!slot) return "That bot is not running.";
        if (slot.mode !== s.mode) return `Switch to the ${slot.mode} account to stop it.`;
        set((st) =>
          append(st, slot.amount, { type: "investment", title: `Stopped ${slot.name}` }, {
            bots: st.bots.filter((b) => b.id !== id),
          }),
        );
        return null;
      },
      copyTrader: (traderId, stake) => {
        const trader = TRADERS.find((t) => t.id === traderId);
        if (!trader) return "Unknown trader.";
        if (!Number.isFinite(stake) || stake < trader.price) return `Minimum stake is $${trader.price}.`;
        const s = get();
        if (cashOf(s) < stake) return "Not enough balance on this account.";
        if (s.copies.some((c) => c.traderId === traderId && c.mode === s.mode)) {
          return "You are already copying this trader.";
        }
        const slot: CopySlot = {
          id: uid(),
          traderId,
          name: trader.name,
          stake: round2(stake),
          profit: 0,
          dailyRate: (trader.win / 100) * 0.008,
          startedAt: new Date().toISOString(),
          mode: s.mode,
        };
        set((st) =>
          append(st, -stake, { type: "investment", title: `Copy ${trader.name}` }, { copies: [slot, ...st.copies] }),
        );
        return null;
      },
      stopCopy: (id) => {
        const s = get();
        const slot = s.copies.find((c) => c.id === id);
        if (!slot) return "That copy is already closed.";
        if (slot.mode !== s.mode) return `Switch to the ${slot.mode} account to stop it.`;
        set((st) =>
          append(st, slot.stake, { type: "investment", title: `Stopped copy ${slot.name}` }, {
            copies: st.copies.filter((c) => c.id !== id),
          }),
        );
        return null;
      },
      buyShares: (symbol, qty, price) => {
        if (!Number.isFinite(qty) || qty <= 0) return "Enter a quantity.";
        if (!Number.isFinite(price) || price <= 0) return "Price is unavailable.";
        const cost = round2(qty * price);
        const s = get();
        if (cashOf(s) < cost) return "Not enough balance for that order.";
        const prev = s.holdings.find((h) => h.symbol === symbol && h.mode === s.mode);
        const holdings = prev
          ? s.holdings.map((h) =>
              h.id === prev.id
                ? {
                    ...h,
                    qty: round2(h.qty + qty),
                    entry: round2((h.entry * h.qty + price * qty) / (h.qty + qty)),
                  }
                : h,
            )
          : [{ id: uid(), symbol, qty: round2(qty), entry: price, mode: s.mode }, ...s.holdings];
        set((st) =>
          append(st, -cost, { type: "trade", title: `Buy ${symbol}` }, { holdings }),
        );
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
        const holdings =
          left <= 0.0001
            ? s.holdings.filter((h) => h.id !== prev.id)
            : s.holdings.map((h) => (h.id === prev.id ? { ...h, qty: left } : h));
        set((st) =>
          append(st, proceeds, { type: "trade", title: `Sell ${symbol}`, pnl }, { holdings }),
        );
        return null;
      },
      reserve: (car) => {
        const s = get();
        if (s.reservations.some((r) => r.slug === car.slug && r.mode === s.mode)) {
          return "You already hold this vehicle.";
        }
        const hold = round2(vehiclePrice(car) * 0.02);
        if (cashOf(s) < hold) return "Not enough balance for the 2% hold.";
        const row: Reservation = {
          id: uid(),
          slug: car.slug,
          name: car.name,
          hold,
          createdAt: new Date().toISOString(),
          mode: s.mode,
        };
        set((st) =>
          append(
            st,
            -hold,
            { type: "hold", title: `Hold · ${car.name}` },
            { reservations: [row, ...st.reservations] },
            { title: "Vehicle reserved", body: `${car.name} has a refundable practice hold.` },
          ),
        );
        return null;
      },
      release: (slug) => {
        const s = get();
        const row = s.reservations.find((r) => r.slug === slug && r.mode === s.mode);
        if (!row) return "No hold on this account.";
        set((st) =>
          append(st, row.hold, { type: "hold", title: `Released · ${row.name}` }, {
            reservations: st.reservations.filter((r) => r.id !== row.id),
          }),
        );
        return null;
      },
      enterGiveaway: (id, cost) => {
        const s = get();
        if (s.giveaways.includes(id)) return "You are already entered.";
        if (s.drawn.includes(id)) return "That draw has already been run.";
        if (cost > 0 && cashOf(s) < cost) return "Not enough balance for the ticket.";
        if (cost > 0) {
          set((st) =>
            append(st, -cost, { type: "fee", title: "Giveaway ticket" }, { giveaways: [...st.giveaways, id] }),
          );
        } else {
          set((st) => ({ giveaways: [...st.giveaways, id] }));
        }
        return null;
      },
      drawGiveaway: (id, prize, odds) => {
        const s = get();
        if (!s.giveaways.includes(id)) return "Enter the draw first.";
        if (s.drawn.includes(id)) return "You already ran this demo draw.";
        const win = Math.random() < odds;
        if (!win) {
          set((st) => ({
            drawn: [...st.drawn, id],
            notes: [note("Draw result", "No prize this time. The ticket stays on your history."), ...st.notes],
          }));
          return "NO_PRIZE";
        }
        set((st) =>
          append(
            st,
            prize,
            { type: "bonus", title: "Giveaway prize" },
            { drawn: [...st.drawn, id] },
            { title: "Draw won", body: "Practice credit was added to the active account." },
          ),
        );
        return null;
      },
      buyVip: (id, name, price) => {
        const s = get();
        if (s.vip?.id === id) return "That membership is already active.";
        if (cashOf(s) < price) return "Not enough balance for this card.";
        const expires = new Date(Date.now() + 30 * 86400000).toISOString();
        set((st) =>
          append(
            st,
            -price,
            { type: "fee", title: `${name} membership` },
            { vip: { id, name, expiresAt: expires } },
            { title: "Membership active", body: `${name} runs for 30 days on this desk.` },
          ),
        );
        return null;
      },
      connectWallet: () =>
        set((s) => ({
          walletOn: true,
          notes: [note("Wallet linked", "A simulated wallet label is on file. It cannot receive real coins."), ...s.notes],
        })),
      disconnectWallet: () => set({ walletOn: false }),
      saveProfile: (name, email) => {
        if (name.trim().length < 2) return "Enter your name.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && !email.trim().endsWith("@demo.ttsas")) {
          return "Enter an email address.";
        }
        set({ name: name.trim(), email: email.trim() });
        return null;
      },
      submitKyc: () => {
        const s = get();
        if (s.kyc === "verified") return "This account is already verified.";
        set((st) => ({
          kyc: "pending",
          notes: [note("Verification submitted", "A reviewer would normally take this from here. You can complete the demo review now."), ...st.notes],
        }));
        return null;
      },
      approveKyc: () =>
        set((s) => ({
          kyc: "verified",
          notes: [note("Identity confirmed", "Withdrawals are unlocked on this practice desk."), ...s.notes],
        })),
      addTicket: (subject, body) => {
        if (subject.trim().length < 3) return "Add a subject.";
        if (body.trim().length < 8) return "Add a few more words so the note is useful.";
        const createdAt = new Date().toISOString();
        const reply =
          "Saved on this device. A live desk would route this to a person — nothing left the browser.";
        const ticket: Ticket = {
          id: uid(),
          subject: subject.trim(),
          body: body.trim(),
          status: "answered",
          createdAt,
          reply,
        };
        set((s) => ({
          tickets: [ticket, ...s.tickets],
          notes: [note("Support reply", reply), ...s.notes],
        }));
        return null;
      },
      simulateReferral: () => {
        set((s) =>
          append(
            s,
            25,
            { type: "referral", title: "Referral bonus" },
            { referrals: s.referrals + 1 },
            { title: "New referral", body: "A practice signup credited $25 to the active account." },
          ),
        );
      },
      markAllRead: () => set((s) => ({ notes: s.notes.map((n) => ({ ...n, read: true })) })),
      markRead: (id) =>
        set((s) => ({ notes: s.notes.map((n) => (n.id === id ? { ...n, read: true } : n)) })),
      reset: () => set(seed()),
    }),
    {
      name: "ttsas-desk-v1",
      skipHydration: true,
      partialize: (s) => {
        const out: Partial<DeskStore> = {};
        for (const key of DATA_KEYS) out[key] = s[key] as never;
        return out as DeskStore;
      },
    },
  ),
);
