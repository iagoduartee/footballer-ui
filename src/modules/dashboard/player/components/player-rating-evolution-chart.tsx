import { useMemo } from "react";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Star, Target, TrendingDown, TrendingUp, Trophy } from "lucide-react";
import {
  buildPlayerRatingChartPoints,
  type PlayerRatingChartPoint,
} from "@/shared/utils/build-player-rating-chart-points";
import type { Match } from "@/shared/types";

type PlayerRatingEvolutionChartProps = {
  readonly matches: readonly Match[];
};

function RatingChartTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: PlayerRatingChartPoint }>;
}) {
  if (!active || !payload?.length) {
    return null;
  }

  const point = payload[0].payload;

  return (
    <div className="rounded-lg border border-border bg-popover/95 px-3 py-2 text-xs shadow-xl backdrop-blur">
      <div className="flex items-center gap-2 text-foreground">
        <span className="font-semibold">vs {point.opponent}</span>
        <span
          className={
            point.result === "W"
              ? "text-emerald-400"
              : point.result === "D"
                ? "text-muted-foreground"
                : "text-rose-400"
          }
        >
          {point.result}
        </span>
      </div>
      <div className="mt-1 flex items-center gap-2">
        <span className="font-display text-lg font-bold text-primary">
          {point.rating.toFixed(1)}
        </span>
        <span className="text-[10px] text-muted-foreground">
          Média {point.average.toFixed(1)}
        </span>
      </div>
      <div className="mt-1 flex items-center gap-3 text-[11px] text-muted-foreground">
        {point.goals > 0 ? (
          <span className="inline-flex items-center gap-1">
            <Target className="h-3 w-3 text-primary" />
            {point.goals}
          </span>
        ) : null}
        {point.assists > 0 ? (
          <span className="inline-flex items-center gap-1">
            <Trophy className="h-3 w-3 text-sky-400" />
            {point.assists}
          </span>
        ) : null}
        {point.isMvp ? (
          <span className="inline-flex items-center gap-1 text-amber-300">
            <Star className="h-3 w-3 fill-amber-300" />
            MVP
          </span>
        ) : null}
      </div>
    </div>
  );
}

function GoalMarkerBadge({ cx = 0, cy = 0 }: { cx?: number; cy?: number }) {
  return (
    <g transform={`translate(${cx - 6}, ${cy - 6})`}>
      <circle
        cx="6"
        cy="6"
        r="7"
        fill="oklch(0.22 0.014 160)"
        stroke="oklch(0.78 0.18 145)"
        strokeWidth="1"
      />
      <text
        x="6"
        y="9"
        textAnchor="middle"
        fontSize="9"
        fill="oklch(0.78 0.18 145)"
        fontWeight="700"
      >
        ⚽
      </text>
    </g>
  );
}

export function PlayerRatingEvolutionChart({ matches }: PlayerRatingEvolutionChartProps) {
  const chartPoints = useMemo(() => buildPlayerRatingChartPoints(matches), [matches]);
  const best = chartPoints.find((point) => point.isBest);
  const worst = chartPoints.find((point) => point.isWorst);

  if (chartPoints.length === 0) {
    return (
      <section className="rounded-2xl border border-border bg-card p-5">
        <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Evolucao de Performance
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Sem notas registradas nas partidas recentes.
        </p>
      </section>
    );
  }

  return (
    <section className="relative min-w-0 overflow-hidden rounded-2xl border border-border bg-card p-4 sm:p-5">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, color-mix(in oklab, var(--primary) 50%, transparent), transparent)",
        }}
      />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Evolucao de Performance
            </h2>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Notas por partida com média móvel de 3 jogos
          </p>
        </div>
        <div className="hidden flex-wrap gap-2 text-[11px] sm:flex">
          {best ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 font-semibold text-amber-300">
              <TrendingUp className="h-3 w-3" /> Melhor {best.rating.toFixed(1)} · {best.short}
            </span>
          ) : null}
          {worst ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-rose-400/30 bg-rose-400/10 px-2.5 py-1 font-semibold text-rose-300">
              <TrendingDown className="h-3 w-3" /> Pior {worst.rating.toFixed(1)} · {worst.short}
            </span>
          ) : null}
        </div>
      </div>

      <div className="mt-4 h-[220px] w-full min-w-0 sm:h-[260px]">
        <ResponsiveContainer>
          <ComposedChart data={chartPoints} margin={{ top: 16, right: 8, bottom: 0, left: 4 }}>
            <defs>
              <linearGradient id="ratingFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.78 0.18 145)" stopOpacity={0.45} />
                <stop offset="100%" stopColor="oklch(0.4 0.1 145)" stopOpacity={0} />
              </linearGradient>
              <filter id="ratingGlow" height="200%">
                <feGaussianBlur stdDeviation="3" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="oklch(0.3 0.012 160)"
              vertical={false}
            />
            <XAxis
              dataKey="short"
              tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              domain={[5, 10]}
              ticks={[5, 6, 7, 8, 9, 10]}
              allowDecimals={false}
              tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
              tickLine={false}
              axisLine={false}
              width={36}
            />
            <Tooltip
              content={<RatingChartTooltip />}
              cursor={{ stroke: "oklch(0.68 0.17 145)", strokeOpacity: 0.3 }}
            />
            <Area
              type="monotone"
              dataKey="rating"
              stroke="none"
              fill="url(#ratingFill)"
              isAnimationActive
              animationDuration={800}
            />
            <Line
              type="monotone"
              dataKey="average"
              stroke="oklch(0.7 0.015 155)"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              dot={false}
              isAnimationActive
              animationDuration={1200}
            />
            <Line
              type="monotone"
              dataKey="rating"
              stroke="oklch(0.78 0.18 145)"
              strokeWidth={2.5}
              filter="url(#ratingGlow)"
              dot={(props: { cx?: number; cy?: number; payload?: PlayerRatingChartPoint }) => {
                const { cx = 0, cy = 0, payload } = props;
                const isSpecial = payload?.isMvp || payload?.isBest;
                return (
                  <circle
                    key={`dot-${payload?.index ?? cx}`}
                    cx={cx}
                    cy={cy}
                    r={isSpecial ? 5 : 3.5}
                    fill={isSpecial ? "oklch(0.85 0.18 90)" : "oklch(0.78 0.18 145)"}
                    stroke="oklch(0.18 0.012 160)"
                    strokeWidth={2}
                  />
                );
              }}
              activeDot={{ r: 6, stroke: "oklch(0.18 0.012 160)", strokeWidth: 2 }}
              isAnimationActive
              animationDuration={1000}
            />
            {chartPoints
              .filter((point) => point.goals > 0)
              .map((point) => (
                <ReferenceDot
                  key={`goal-${point.index}`}
                  x={point.short}
                  y={Math.min(9.8, point.rating + 0.35)}
                  r={0}
                  shape={(props: { cx?: number; cy?: number }) => (
                    <GoalMarkerBadge cx={props.cx} cy={props.cy} />
                  )}
                />
              ))}
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-2 flex items-center justify-end gap-4 text-[10px] uppercase tracking-widest text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-0.5 w-3 rounded bg-primary" /> Nota
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-0.5 w-3 rounded border-t border-dashed border-muted-foreground" />{" "}
          Média móvel
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Star className="h-3 w-3 text-amber-300" /> MVP
        </span>
      </div>
    </section>
  );
}
