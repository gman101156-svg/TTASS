import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  Bell,
  Car,
  ChevronDown,
  CreditCard,
  FileText,
  Gift,
  LayoutDashboard,
  LifeBuoy,
  LineChart,
  LogOut,
  Menu,
  MessageCircle,
  Plus,
  Send,
  TrendingUp,
  User,
  Wallet,
  X,
} from "lucide-react";
import { Toaster } from "sonner";
import { cashOf, useDesk } from "@/lib/desk/store";
import { money } from "@/lib/desk/format";

type Item = { label: string; to: string; icon?: typeof User };

const NAV: { label: string; icon: typeof User; to?: string; children?: Item[] }[] = [
  { label: "Dashboard", icon: LayoutDashboard, to: "/" },
  { label: "Account Statement", icon: FileText, to: "/statement" },
  {
    label: "Investments",
    icon: TrendingUp,
    children: [
      { label: "My Plans", to: "/investments" },
      { label: "Buy a Plan", to: "/plans" },
    ],
  },
  { label: "Car Inventory", icon: Car, to: "/cars" },
  { label: "VIP Cards", icon: CreditCard, to: "/vip" },
  { label: "Giveaways", icon: Gift, to: "/giveaways" },
  {
    label: "Trading",
    icon: LineChart,
    children: [
      { label: "Quick Trade", to: "/trade" },
      { label: "Trading Bots", to: "/bots" },
      { label: "Copy Trading", to: "/copy" },
    ],
  },
  {
    label: "Wallet & Finance",
    icon: Wallet,
    children: [
      { label: "Deposits", to: "/deposits" },
      { label: "Withdrawals", to: "/withdrawals" },
      { label: "Connect Wallet", to: "/wallet" },
    ],
  },
  {
    label: "Account",
    icon: User,
    children: [
      { label: "Profile", to: "/account" },
      { label: "Verify Identity", to: "/verify" },
      { label: "Refer & Earn", to: "/refer" },
    ],
  },
  { label: "Support", icon: LifeBuoy, to: "/support" },
];

function onPath(path: string, to: string) {
  if (to === "/") return path === "/";
  return path === to || path.startsWith(`${to}/`);
}

function replyTo(text: string) {
  const t = text.toLowerCase();
  if (t.includes("deposit")) return "Deposits here are practice credit. Use Deposit — nothing is charged.";
  if (t.includes("withdraw")) return "Verify identity first. Withdrawals only move the practice ledger.";
  if (t.includes("plan") || t.includes("invest")) return "Buy a Plan locks practice funds for a term. Yield is scripted, not a market return.";
  if (t.includes("car") || t.includes("vehicle") || t.includes("lumen")) {
    return "The garage lists four Lumen vehicles. Reserving places a 2% refundable hold.";
  }
  if (t.includes("vip")) return "VIP cards are 30-day desk badges paid from the practice balance.";
  return "I can walk through deposits, plans, the garage, or verification. Nothing you type leaves this browser.";
}

export function DeskShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const desk = useDesk();
  const unread = desk.notes.filter((n) => !n.read).length;
  const balance = cashOf(desk);
  const [nav, setNav] = useState(false);
  const [acct, setAcct] = useState(false);
  const [bell, setBell] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [chat, setChat] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [draft, setDraft] = useState("");
  const [thread, setThread] = useState<{ from: "me" | "desk"; text: string }[]>([
    { from: "desk", text: "Send a message and we will answer from the practice desk." },
  ]);

  useEffect(() => {
    void Promise.resolve(useDesk.persist.rehydrate()).finally(() => {
      useDesk.getState().accrue();
    });
  }, []);

  useEffect(() => {
    setNav(false);
    setAcct(false);
    setBell(false);
    setSheet(false);
  }, [path]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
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
    setThread((t) => [...t, { from: "me", text }, { from: "desk", text: replyTo(text) }]);
    setDraft("");
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="border-b border-line p-4 md:hidden">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Account balance</p>
        <p className="mt-1 font-mono text-lg font-semibold tabular-nums">
          {money(balance, { hide: desk.hideBalance })}
        </p>
        <ModeSwitch />
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-3 pb-28" aria-label="Main navigation">
        {NAV.map((item) => (
          <NavBlock key={item.label} item={item} path={path} />
        ))}
        <button
          type="button"
          onClick={() => setConfirm(true)}
          className="mt-3 flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm text-red-600 hover:bg-red-50"
        >
          <LogOut className="size-4" />
          Sign out
        </button>
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Toaster theme="light" position="top-center" />
      <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
        <div className="flex h-16 items-center gap-2 px-3 md:h-20 md:px-6">
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-xl hover:bg-canvas md:hidden"
            aria-label="Open menu"
            onClick={() => setNav(true)}
          >
            <Menu className="size-5" />
          </button>
          <Link to="/" className="flex min-w-0 items-center gap-2" aria-label="Home">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-red-600 text-paper">
              <span className="size-2 rounded-full bg-paper" />
            </span>
            <span className="truncate text-base font-bold tracking-tight">TTSAS</span>
          </Link>
          <div className="mx-auto hidden min-w-0 text-center md:block">
            <p className="text-xs font-medium text-muted">Account balance</p>
            <p className="font-mono text-sm font-semibold tabular-nums">
              {money(balance, { hide: desk.hideBalance })}
              <span className="ml-2 text-xs font-sans font-medium uppercase text-muted">{desk.mode}</span>
            </p>
          </div>
          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <p className="mr-1 font-mono text-sm font-semibold tabular-nums md:hidden">
              {money(balance, { hide: desk.hideBalance })}
            </p>
            <Link
              to="/trade"
              className="hidden min-h-11 items-center rounded-xl bg-red-600 px-4 text-sm font-medium text-paper hover:bg-red-700 sm:inline-flex"
            >
              Quick Trade
            </Link>
            <div className="relative">
              <button
                type="button"
                className="relative inline-flex size-11 items-center justify-center rounded-xl hover:bg-canvas"
                aria-label="Notifications"
                aria-expanded={bell}
                onClick={() => {
                  setBell((v) => !v);
                  setAcct(false);
                }}
              >
                <Bell className="size-5" />
                {unread > 0 ? (
                  <span className="absolute right-2 top-2 grid min-w-4 place-items-center rounded-full bg-red-600 px-1 text-xs font-bold text-paper">
                    {unread > 9 ? "9" : unread}
                  </span>
                ) : null}
              </button>
              {bell ? (
                <div className="absolute right-0 z-50 mt-2 w-80 rounded-2xl border border-line bg-paper p-2 shadow-lg">
                  <div className="flex items-center justify-between px-2 py-1">
                    <p className="text-sm font-semibold">Notifications</p>
                    <button type="button" className="text-xs font-medium text-red-600" onClick={() => desk.markAllRead()}>
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {desk.notes.length === 0 ? (
                      <p className="px-2 py-8 text-center text-sm text-muted">No notifications yet</p>
                    ) : (
                      desk.notes.slice(0, 6).map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => desk.markRead(n.id)}
                          className="block w-full rounded-xl px-2 py-2 text-left hover:bg-canvas"
                        >
                          <p className="text-sm font-medium">{n.title}</p>
                          <p className="text-xs text-muted">{n.body}</p>
                        </button>
                      ))
                    )}
                  </div>
                  <Link to="/notifications" className="block px-2 py-2 text-center text-sm font-medium text-red-600">
                    View all notifications
                  </Link>
                </div>
              ) : null}
            </div>
            <div className="relative hidden sm:block">
              <button
                type="button"
                className="flex min-h-11 items-center gap-2 rounded-xl px-2 hover:bg-canvas"
                aria-label="Account menu"
                aria-expanded={acct}
                onClick={() => {
                  setAcct((v) => !v);
                  setBell(false);
                }}
              >
                <span className="grid size-8 place-items-center rounded-full bg-red-50 text-sm font-semibold text-red-600">
                  {desk.name.slice(0, 1)}
                </span>
                <span className="hidden text-left lg:block">
                  <span className="block max-w-36 truncate text-sm font-medium leading-tight">{desk.name}</span>
                  <span className="block text-xs text-muted">Trading account</span>
                </span>
              </button>
              {acct ? (
                <div className="absolute right-0 z-50 mt-2 w-56 rounded-2xl border border-line bg-paper p-2 shadow-lg">
                  <Link to="/account" className="block rounded-xl px-3 py-2 text-sm hover:bg-canvas">
                    Profile
                  </Link>
                  <Link to="/statement" className="block rounded-xl px-3 py-2 text-sm hover:bg-canvas">
                    Account statement
                  </Link>
                  <Link to="/verify" className="block rounded-xl px-3 py-2 text-sm hover:bg-canvas">
                    Verify identity
                  </Link>
                  <button
                    type="button"
                    onClick={() => setConfirm(true)}
                    className="block w-full rounded-xl px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                  >
                    Sign out
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </header>

      <div className="md:pl-72">
        <aside className="fixed bottom-0 left-0 top-16 z-40 hidden w-72 overflow-hidden border-r border-line bg-paper md:top-20 md:block">
          {sidebar}
        </aside>
        {nav ? (
          <div className="fixed inset-0 z-50 md:hidden">
            <button className="absolute inset-0 bg-ink/40" aria-label="Close menu" onClick={() => setNav(false)} />
            <aside className="absolute bottom-0 left-0 top-0 w-72 overflow-hidden bg-paper">{sidebar}</aside>
          </div>
        ) : null}
        <main className="mx-auto min-w-0 max-w-7xl px-4 py-5 pb-40 md:px-6 md:pb-10">
          {children}
          <p className="mx-auto mt-10 max-w-3xl text-center text-xs leading-relaxed text-faint">
            Practice ledger stored on this device. Yields, trades, holds and payouts are simulated. TTSAS is not a
            broker and is not affiliated with Tesla.
          </p>
        </main>
      </div>

      <nav
        className="fixed inset-x-0 bottom-0 z-30 flex items-end justify-between border-t border-line bg-paper/95 px-4 pb-3 pt-2 backdrop-blur md:hidden"
        aria-label="Quick navigation"
      >
        <Dock to="/" label="Home" icon={LayoutDashboard} on={path === "/"} />
        <Dock to="/deposits" label="Deposit" icon={ArrowDownToLine} on={path === "/deposits"} />
        <div className="relative w-14">
          <button
            type="button"
            aria-label="Quick actions"
            onClick={() => setSheet(true)}
            className="absolute -top-6 left-1/2 grid size-14 -translate-x-1/2 place-items-center rounded-full border-4 border-paper bg-red-600 text-paper shadow-lg"
          >
            <Plus className="size-6" />
          </button>
        </div>
        <Dock to="/account" label="Profile" icon={User} on={path === "/account"} />
        <Dock to="/support" label="Support" icon={LifeBuoy} on={path === "/support"} />
      </nav>

      {sheet ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <button className="absolute inset-0 bg-ink/40" aria-label="Close quick actions" onClick={() => setSheet(false)} />
          <div className="absolute inset-x-4 bottom-24 rounded-2xl border border-line bg-paper p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-semibold">Quick actions</h2>
              <button type="button" className="min-h-11 px-2 text-sm text-muted" onClick={() => setSheet(false)}>
                Close
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Quick to="/trade" label="Trade" icon={LineChart} />
              <Quick to="/deposits" label="Deposit" icon={ArrowDownToLine} />
              <Quick to="/withdrawals" label="Withdraw" icon={ArrowUpFromLine} />
              <Quick to="/plans" label="Buy a plan" icon={TrendingUp} />
            </div>
          </div>
        </div>
      ) : null}

      {confirm ? (
        <div className="fixed inset-0 z-50 grid place-items-center px-4">
          <button className="absolute inset-0 bg-ink/40" aria-label="Cancel sign out" onClick={() => setConfirm(false)} />
          <div className="relative w-full max-w-sm rounded-2xl border border-line bg-paper p-5">
            <h2 className="text-lg font-semibold">Sign out of this desk?</h2>
            <p className="mt-2 text-sm text-muted">
              There is no separate login. Signing out resets the practice ledger on this device back to the opening
              balances.
            </p>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                className="min-h-11 flex-1 rounded-xl bg-canvas text-sm font-medium"
                onClick={() => setConfirm(false)}
              >
                Stay
              </button>
              <button
                type="button"
                className="min-h-11 flex-1 rounded-xl bg-red-600 text-sm font-medium text-paper"
                onClick={() => {
                  desk.reset();
                  setConfirm(false);
                }}
              >
                Reset desk
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <div className="fixed bottom-24 right-3 z-40 md:bottom-6 md:right-6">
        {chat ? (
          <div className="mb-3 flex max-h-96 w-80 max-w-full flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-xl">
            <div className="flex items-center justify-between bg-red-600 px-4 py-3 text-paper">
              <p className="text-sm font-semibold">Support</p>
              <button type="button" aria-label="Close chat" onClick={() => setChat(false)}>
                <X className="size-4" />
              </button>
            </div>
            <div className="flex max-h-72 flex-col gap-2 overflow-y-auto px-3 py-3">
              {thread.map((m, i) => (
                <p
                  key={i}
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm ${
                    m.from === "me" ? "ml-auto bg-red-600 text-paper" : "bg-canvas text-ink"
                  }`}
                >
                  {m.text}
                </p>
              ))}
            </div>
            <form
              className="flex items-end gap-2 border-t border-line p-2"
              onSubmit={(e) => {
                e.preventDefault();
                sendChat();
              }}
            >
              <label className="sr-only" htmlFor="chat-draft">
                Message
              </label>
              <input
                id="chat-draft"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Type a message…"
                className="min-h-11 flex-1 rounded-xl border border-line px-3 text-base"
              />
              <button type="submit" aria-label="Send" className="grid size-11 place-items-center rounded-xl bg-red-600 text-paper">
                <Send className="size-4" />
              </button>
            </form>
          </div>
        ) : null}
        <button
          type="button"
          onClick={() => setChat((v) => !v)}
          className="ml-auto grid size-14 place-items-center rounded-full bg-red-600 text-paper shadow-lg"
          aria-label={chat ? "Close chat" : "Open chat"}
        >
          <MessageCircle className="size-6" />
        </button>
      </div>
    </div>
  );
}

function ModeSwitch() {
  const mode = useDesk((s) => s.mode);
  const setMode = useDesk((s) => s.setMode);
  return (
    <div className="mt-3 grid grid-cols-2 rounded-xl bg-canvas p-1">
      {(["live", "demo"] as const).map((m) => (
        <button
          key={m}
          type="button"
          onClick={() => setMode(m)}
          className={`min-h-10 rounded-lg text-sm font-medium capitalize ${mode === m ? "bg-paper text-ink" : "text-muted"}`}
        >
          {m}
        </button>
      ))}
    </div>
  );
}

function NavBlock({
  item,
  path,
}: {
  item: { label: string; icon: typeof User; to?: string; children?: Item[] };
  path: string;
}) {
  const childOn = item.children?.some((c) => onPath(path, c.to)) ?? false;
  const [open, setOpen] = useState(childOn);
  useEffect(() => {
    if (childOn) setOpen(true);
  }, [childOn]);
  const Icon = item.icon;
  if (item.to) {
    const on = onPath(path, item.to);
    return (
      <Link
        to={item.to as never}
        className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm ${on ? "bg-red-50 font-medium text-red-600" : "text-body hover:bg-red-50"}`}
      >
        <Icon className="size-4 shrink-0" />
        {item.label}
      </Link>
    );
  }
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm ${childOn ? "font-medium text-red-600" : "text-body hover:bg-red-50"}`}
      >
        <Icon className="size-4 shrink-0" />
        <span className="flex-1 text-left">{item.label}</span>
        <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open ? (
        <div className="ml-4 flex flex-col gap-0.5 border-l-2 border-line pl-3">
          {item.children?.map((c) => {
            const on = onPath(path, c.to);
            return (
              <Link
                key={c.to}
                to={c.to as never}
                className={`flex min-h-10 items-center rounded-lg px-2 text-sm ${on ? "font-medium text-red-600" : "text-muted hover:text-ink"}`}
              >
                {c.label}
              </Link>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

function Dock({ to, label, icon: Icon, on }: { to: string; label: string; icon: typeof User; on: boolean }) {
  return (
    <Link to={to as never} className={`flex min-h-11 flex-col items-center gap-0.5 text-xs font-medium ${on ? "text-red-600" : "text-muted"}`}>
      <span className={`grid place-items-center rounded-xl p-2 ${on ? "bg-red-50" : ""}`}>
        <Icon className="size-5" />
      </span>
      {label}
    </Link>
  );
}

function Quick({ to, label, icon: Icon }: { to: string; label: string; icon: typeof User }) {
  return (
    <Link to={to as never} className="flex min-h-20 flex-col items-start justify-between rounded-2xl bg-canvas p-3 text-sm font-medium">
      <Icon className="size-5 text-red-600" />
      {label}
    </Link>
  );
}
