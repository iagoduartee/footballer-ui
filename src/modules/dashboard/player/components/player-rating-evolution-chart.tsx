import { Line, LineChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { buildPlayerRatingChartPoints } from "@/modules/dashboard/player/utils/build-player-rating-chart-points";
import type { Match } from "@/shared/types";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/shared/components/ui/chart";

const chartConfig = {
  rating: {
    label: "Nota",
    color: "var(--primary)",
  },
} satisfies ChartConfig;

const Y_AXIS_TICKS = [0, 2, 4, 6, 8, 10] as const;

type PlayerRatingEvolutionChartProps = {
  readonly matches: readonly Match[];
};

export function PlayerRatingEvolutionChart({ matches }: PlayerRatingEvolutionChartProps) {
  const chartPoints = buildPlayerRatingChartPoints(matches);

  if (chartPoints.length === 0) {
    return (
      <section className="rounded-xl border border-border bg-card p-5">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Evolucao da Nota
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Sem notas registradas nas partidas recentes.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <div className="mb-4">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Evolucao da Nota
        </h2>
        <p className="mt-0.5 text-xs text-muted-foreground">Ultimas partidas</p>
      </div>

      <ChartContainer config={chartConfig} className="aspect-auto h-[220px] w-full min-h-[220px]">
        <LineChart
          data={chartPoints}
          margin={{ top: 8, right: 12, left: 4, bottom: 0 }}
        >
          <CartesianGrid vertical={false} strokeDasharray="4 4" className="stroke-border/50" />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            interval={0}
          />
          <YAxis
            domain={[0, 10]}
            ticks={[...Y_AXIS_TICKS]}
            allowDecimals={false}
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            width={36}
          />
          <ChartTooltip
            content={
              <ChartTooltipContent
                hideLabel
                formatter={(value) => (
                  <span className="font-mono font-medium tabular-nums text-foreground">
                    {typeof value === "number" ? value.toFixed(1) : value}
                  </span>
                )}
              />
            }
            labelFormatter={(_, payload) => {
              const point = payload?.[0]?.payload as
                | { opponent?: string; dateLabel?: string }
                | undefined;

              if (!point?.opponent) {
                return null;
              }

              return (
                <div className="mb-1 font-medium text-foreground">
                  {point.opponent}
                  {point.dateLabel ? (
                    <span className="mt-0.5 block text-[10px] font-normal text-muted-foreground">
                      {point.dateLabel}
                    </span>
                  ) : null}
                </div>
              );
            }}
          />
          <Line
            type="monotone"
            dataKey="rating"
            stroke="var(--color-rating)"
            strokeWidth={2.5}
            connectNulls
            dot={{
              r: 4,
              fill: "var(--color-rating)",
              stroke: "var(--color-rating)",
              strokeWidth: 2,
            }}
            activeDot={{
              r: 5,
              fill: "var(--color-rating)",
              stroke: "var(--background)",
              strokeWidth: 2,
            }}
          />
        </LineChart>
      </ChartContainer>
    </section>
  );
}
