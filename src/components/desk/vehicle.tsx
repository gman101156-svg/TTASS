import type { Vehicle } from "@/lib/desk/catalog";

const TONE: Record<Vehicle["tone"], { body: string; glass: string; trim: string }> = {
  pearl: { body: "#f7f7f8", glass: "#b7c6d4", trim: "#d6d6da" },
  navy: { body: "#1d3d66", glass: "#9eb4c9", trim: "#163154" },
  silver: { body: "#c5c8ce", glass: "#d5e2ee", trim: "#a8adb6" },
  graphite: { body: "#3a3d44", glass: "#9aabba", trim: "#2a2d33" },
};

export function VehicleArt({
  kind,
  tone,
  name,
}: {
  kind: Vehicle["kind"];
  tone: Vehicle["tone"];
  name: string;
}) {
  const c = TONE[tone];
  const lift = kind === "suv" || kind === "truck" ? 0 : 16;
  const bed = kind === "truck";
  const low = kind === "roadster";
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label={name}>
      <rect width="640" height="400" fill="#ececee" />
      <ellipse cx="320" cy="318" rx="230" ry="16" fill="#141414" opacity="0.08" />
      <path
        d={
          bed
            ? "M70 250 h150 l28-52 h150 l18 28 h150 c28 0 40 22 36 40 H78 c-18 0-28-10-8-16z"
            : low
              ? "M78 246 h120 l70-58 h160 l90 40 h70 c22 8 24 28 8 36 H96 c-22 0-30-8-18-18z"
              : `M86 ${246 - lift} h130 l62-64 h168 l96 48 h78 c24 6 26 30 6 38 H100 c-24 0-28-12-14-22z`
        }
        fill={c.body}
        transform={kind === "suv" ? "translate(0 -6)" : undefined}
      />
      <path
        d={
          low
            ? "M200 196 h150 l70 28 H250 z"
            : bed
              ? "M230 200 h130 l8 22 H248 z"
              : `M214 ${190 - lift} h156 l78 36 H250 z`
        }
        fill={c.glass}
      />
      <circle cx="188" cy="286" r="34" fill="#1a1a1a" />
      <circle cx="188" cy="286" r="14" fill={c.trim} />
      <circle cx="468" cy="286" r="34" fill="#1a1a1a" />
      <circle cx="468" cy="286" r="14" fill={c.trim} />
      <rect x="528" y={kind === "suv" ? 196 : 214} width="36" height="12" rx="3" fill="#f8fafc" />
    </svg>
  );
}
