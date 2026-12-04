import { useEffect, useState } from "react";

export type Quote = {
  symbol: string;
  name: string;
  price: number;
  open: number;
  prev: number;
};

export const SEED_QUOTES: Quote[] = [
  { symbol: "NVDA", name: "Nvidia", price: 142.2, open: 142.2, prev: 142.2 },
  { symbol: "AAPL", name: "Apple", price: 228.15, open: 228.15, prev: 228.15 },
  { symbol: "MSFT", name: "Microsoft", price: 428.4, open: 428.4, prev: 428.4 },
  { symbol: "BTC", name: "Bitcoin", price: 96420, open: 96420, prev: 96420 },
  { symbol: "ETH", name: "Ether", price: 3624, open: 3624, prev: 3624 },
  { symbol: "XAU", name: "Gold", price: 2648, open: 2648, prev: 2648 },
];

let quotes: Quote[] = SEED_QUOTES.map((q) => ({ ...q }));
let timer: ReturnType<typeof setInterval> | null = null;
const listeners = new Set<() => void>();

function tick() {
  quotes = quotes.map((q) => {
    const delta = (Math.random() - 0.48) * q.price * 0.0011;
    const price = Math.max(0.5, Math.round((q.price + delta) * 100) / 100);
    return { ...q, prev: q.price, price };
  });
  listeners.forEach((fn) => fn());
}

export function useQuotes() {
  const [snap, setSnap] = useState<Quote[]>(SEED_QUOTES);
  useEffect(() => {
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

export function quoteBySymbol(list: Quote[], symbol: string) {
  return list.find((q) => q.symbol === symbol) ?? list[0];
}
