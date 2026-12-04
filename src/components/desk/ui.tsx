import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useEffect, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { money } from "@/lib/desk/format";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function run(result: string | null, ok: string) {
  if (result) toast.error(result);
  else toast.success(ok);
}

export function Card({
  children,
  className = "",
  flush = false,
}: {
  children: ReactNode;
  className?: string;
  flush?: boolean;
}) {
  return (
    <section className={`rounded-2xl border border-line bg-paper ${flush ? "" : "p-5"} ${className}`}>
      {children}
    </section>
  );
}

const btnKind = {
  primary: "bg-red-600 text-paper hover:bg-red-700",
  ghost: "bg-canvas text-body hover:bg-line",
  outline: "bg-paper text-body ring-1 ring-inset ring-line hover:bg-canvas",
  quiet: "bg-transparent text-red-600 hover:bg-red-50",
} as const;

export function Btn({
  children,
  kind = "primary",
  type = "button",
  disabled,
  onClick,
  className = "",
}: {
  children: ReactNode;
  kind?: keyof typeof btnKind;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-medium transition-colors disabled:opacity-50",
        btnKind[kind],
        className,
      )}
    >
      {children}
    </button>
  );
}

export function TextLink({
  to,
  children,
  className = "",
}: {
  to: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      to={to as never}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 text-sm font-medium text-paper hover:bg-red-700 ${className}`}
    >
      {children}
    </Link>
  );
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1.5 block font-medium text-body">{label}</span>
      {children}
    </label>
  );
}

export const fieldClass =
  "min-h-11 w-full rounded-xl border border-line bg-paper px-3 text-base text-ink outline-none";

export function Money({
  value,
  signed = false,
  hide = false,
  className = "",
}: {
  value: number;
  signed?: boolean;
  hide?: boolean;
  className?: string;
}) {
  const tone = hide ? "text-ink" : value > 0 && signed ? "text-up" : value < 0 ? "text-red-600" : "text-ink";
  return <span className={`font-mono tabular-nums ${tone} ${className}`}>{money(value, { signed, hide })}</span>;
}

export function Pill({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "up" | "warn" | "down" }) {
  const map = {
    neutral: "bg-canvas text-body",
    up: "bg-up-soft text-up",
    warn: "bg-warn-soft text-warn",
    down: "bg-down-soft text-red-600",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${map[tone]}`}>
      {children}
    </span>
  );
}

export function PageIntro({
  eyebrow,
  title,
  sub,
  children,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  children?: ReactNode;
}) {
  useEffect(() => {
    document.title = `${title} · TTSAS`;
  }, [title]);
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {eyebrow ? <p className="text-xs font-semibold uppercase tracking-wide text-red-600">{eyebrow}</p> : null}
        <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title}</h1>
        {sub ? <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">{sub}</p> : null}
      </div>
      {children ? <div className="flex flex-wrap gap-2">{children}</div> : null}
    </div>
  );
}

export function Empty({ title, body }: { title: string; body: string }) {
  return (
    <div className="px-5 py-10 text-center">
      <p className="font-semibold text-ink">{title}</p>
      <p className="mx-auto mt-1 max-w-sm text-sm text-muted">{body}</p>
    </div>
  );
}

export function Stat({ label, value, sub }: { label: string; value: ReactNode; sub: string }) {
  return (
    <Card>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
      <p className="mt-2 text-xl font-semibold text-ink">{value}</p>
      <p className="mt-1 text-xs text-muted">{sub}</p>
    </Card>
  );
}
