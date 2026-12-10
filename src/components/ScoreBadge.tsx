import { verdict } from "@/lib/format";

type Size = "sm" | "md" | "lg";

const dims: Record<Size, { box: number; stroke: number; num: string; showLabel: boolean }> = {
  sm: { box: 46, stroke: 3, num: "text-[1.05rem]", showLabel: false },
  md: { box: 64, stroke: 3.5, num: "text-[1.5rem]", showLabel: false },
  lg: { box: 112, stroke: 5, num: "text-[2.6rem]", showLabel: true },
};

/**
 * Skor rozeti — 100 üzerinden puan.
 * Kare zemin + puan oranında çizilen halka. Halka 90+ puanda tam vurgu rengiyle,
 * altında ise yarı tonla çizilir; böylece tek vurgu rengi korunur ama kademe hissedilir.
 */
export default function ScoreBadge({
  score,
  size = "md",
  className = "",
}: {
  score: number;
  size?: Size;
  className?: string;
}) {
  const { box, stroke, num, showLabel } = dims[size];
  const s = Math.max(0, Math.min(100, Math.round(score)));
  const r = (box - stroke) / 2 - (size === "lg" ? 6 : 4);
  const c = 2 * Math.PI * r;
  const label = verdict(s);
  const strong = s >= 80;

  return (
    <div
      className={`inline-flex items-center gap-4 ${className}`}
      role="img"
      aria-label={`Puan: 100 üzerinden ${s} — ${label}`}
    >
      <div
        className="relative grid shrink-0 place-items-center bg-surface text-ink shadow-[0_1px_0_var(--line)] ring-1 ring-line"
        style={{ width: box, height: box }}
      >
        <svg width={box} height={box} viewBox={`0 0 ${box} ${box}`} className="absolute inset-0 -rotate-90" aria-hidden>
          <circle cx={box / 2} cy={box / 2} r={r} fill="none" stroke="var(--line)" strokeWidth={stroke} />
          <circle
            cx={box / 2}
            cy={box / 2}
            r={r}
            fill="none"
            stroke="var(--accent)"
            strokeOpacity={strong ? 1 : 0.55}
            strokeWidth={stroke}
            strokeLinecap="butt"
            strokeDasharray={c}
            className="score-arc"
            style={{ ["--arc-from" as string]: c, ["--arc-to" as string]: c * (1 - s / 100), strokeDashoffset: c * (1 - s / 100) }}
          />
        </svg>
        <span className={`relative font-display font-bold tabular-nums leading-none tracking-tight ${num}`}>
          {s}
        </span>
        {size !== "sm" && (
          <span className="absolute bottom-[14%] font-mono text-[0.55rem] leading-none text-muted">/100</span>
        )}
      </div>
      {showLabel && (
        <div className="leading-tight">
          <div className="kicker text-muted">Komador Puanı</div>
          <div className="mt-1 font-display text-h2 font-bold">{label}</div>
        </div>
      )}
    </div>
  );
}
