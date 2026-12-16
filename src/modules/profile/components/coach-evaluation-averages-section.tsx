import { ClipboardCheck, Star } from "lucide-react";
import type { CoachEvaluationAverages } from "@/modules/profile/services/profile.service";

const COACH_EVALUATION_FIELDS = [
  { key: "tacticalScore", label: "Tática" },
  { key: "technicalScore", label: "Técnica" },
  { key: "physicalScore", label: "Físico" },
  { key: "teamplayScore", label: "Trabalho em equipe" },
] as const satisfies ReadonlyArray<{
  key: keyof Pick<
    CoachEvaluationAverages,
    "tacticalScore" | "technicalScore" | "physicalScore" | "teamplayScore"
  >;
  label: string;
}>;

type CoachEvaluationAveragesSectionProps = {
  readonly averages: CoachEvaluationAverages | null;
  readonly coachName?: string | null;
};

function EvaluationBar({ label, value }: { label: string; value: number }) {
  const pct = Math.min(100, Math.max(0, (value / 5) * 100));

  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
          {label}
        </span>
        <span className="font-mono text-sm font-bold tabular-nums text-foreground">
          {value.toFixed(1)}
        </span>
      </div>
      <div className="relative h-2 overflow-hidden rounded-full bg-muted/60">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary/70 to-primary shadow-[0_0_12px_color-mix(in_oklab,var(--primary)_60%,transparent)]"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function EvaluationStars({ value }: { value: number }) {
  const filled = Math.round((value / 5) * 5);

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={`h-3.5 w-3.5 ${
            index < filled ? "fill-amber-400 text-amber-400" : "text-muted-foreground/40"
          }`}
        />
      ))}
    </div>
  );
}

export function CoachEvaluationAveragesSection({
  averages,
  coachName,
}: CoachEvaluationAveragesSectionProps) {
  if (!averages || averages.evaluationCount === 0) {
    return (
      <section className="mt-6 rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center gap-2">
          <ClipboardCheck className="h-4 w-4 text-primary" />
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Avaliação do Técnico
          </h2>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Você ainda não avaliou este jogador em nenhuma partida.
        </p>
      </section>
    );
  }

  return (
    <section className="relative mt-6 overflow-hidden rounded-2xl border border-border bg-card p-5 ring-1 ring-primary/20">
      <div
        className="pointer-events-none absolute -top-16 right-0 h-48 w-48 rounded-full blur-3xl"
        style={{ background: "color-mix(in oklab, var(--primary) 18%, transparent)" }}
      />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <ClipboardCheck className="h-4 w-4 text-primary" />
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Avaliação do Técnico
            </h2>
            <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
              Visível só para você
            </span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Média consolidada
            {coachName ? ` de ${coachName}` : ""} · {averages.evaluationCount}{" "}
            {averages.evaluationCount === 1 ? "avaliação" : "avaliações"}
          </p>
        </div>
        <div className="rounded-xl border border-primary/30 bg-primary/10 px-3 py-1.5 text-right">
          <div className="font-display text-2xl font-extrabold tabular-nums text-primary">
            {averages.overallScore.toFixed(1)}
          </div>
          <div className="mt-0.5">
            <EvaluationStars value={averages.overallScore} />
          </div>
        </div>
      </div>

      <div className="relative mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {COACH_EVALUATION_FIELDS.map(({ key, label }) => (
          <EvaluationBar key={key} label={label} value={averages[key]} />
        ))}
      </div>
    </section>
  );
}
