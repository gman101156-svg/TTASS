export function money(n: number, opts?: { signed?: boolean; hide?: boolean }) {
  if (opts?.hide) return "••••••";
  const abs = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Math.abs(n));
  if (opts?.signed) {
    if (n > 0) return `+${abs}`;
    if (n < 0) return `−${abs}`;
    return abs;
  }
  return n < 0 ? `−${abs}` : abs;
}

export function compact(n: number) {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(n);
}

export function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function fmtWhen(iso: string) {
  return new Date(iso).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function pct(n: number, digits = 1) {
  return `${(n * 100).toFixed(digits)}%`;
}
