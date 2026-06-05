import type { CoachEvaluationAverages } from "@/modules/profile/services/profile.service";
import { StarRatingDisplay } from "@/shared/components/StarRatingDisplay";
import { cn, getRatingToneClasses } from "@/shared/utils";

const COACH_EVALUATION_AVERAGE_FIELDS = [
  { key: "tacticalScore", label: "Tatica" },
  { key: "physicalScore", label: "Fisico" },
  { key: "technicalScore", label: "Tecnico" },
  { key: "teamplayScore", label: "Trabalho em equipe" },
] as const satisfies ReadonlyArray<{
  key: keyof Pick<
    CoachEvaluationAverages,
    "tacticalScore" | "physicalScore" | "technicalScore" | "teamplayScore"
  >;
  label: string;
}>;

type CoachEvaluationAveragesSectionProps = {
  readonly averages: CoachEvaluationAverages | null;
};

function CoachEvaluationScoreBadge({
  rating,
  className,
}: {
  readonly rating: number;
  readonly className?: string;
}) {
  const tone = getRatingToneClasses(rating * 2);

  return (
    <span
      className={cn(
        "inline-flex h-6 min-w-10 items-center justify-center rounded-md border px-1.5 font-mono text-xs font-bold tabular-nums",
        tone,
        className,
      )}
    >
      {rating.toFixed(1)}
    </span>
  );
}

function formatEvaluationCount(count: number): string {
  if (count === 1) {
    return "Media em 1 partida avaliada";
  }

  return `Media em ${count} partidas avaliadas`;
}

export function CoachEvaluationAveragesSection({
  averages,
}: CoachEvaluationAveragesSectionProps) {
  if (!averages || averages.evaluationCount === 0) {
    return (
      <section className="mt-6 rounded-xl border border-border bg-card p-5">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Suas avaliacoes
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Voce ainda nao avaliou este jogador em nenhuma partida.
        </p>
      </section>
    );
  }

  return (
    <section className="mt-6 rounded-xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Suas avaliacoes
        </h2>
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span className="text-xs uppercase tracking-wider">Media geral</span>
          <CoachEvaluationScoreBadge rating={averages.overallScore} />
          <span aria-hidden className="text-border">
            ·
          </span>
          <span className="text-xs">{formatEvaluationCount(averages.evaluationCount)}</span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {COACH_EVALUATION_AVERAGE_FIELDS.map(({ key, label }) => {
          const score = averages[key];

          return (
            <div
              key={key}
              className="rounded-lg border border-border/60 bg-background/50 p-3"
            >
              <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {label}
              </span>
              <div className="mt-2 flex flex-col items-start gap-2">
                <StarRatingDisplay
                  value={score}
                  size="sm"
                  ariaLabel={`${label}: ${score.toFixed(1)} de 5`}
                />
                <CoachEvaluationScoreBadge
                  rating={score}
                  className="h-5 min-w-8 px-1 text-[10px]"
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
