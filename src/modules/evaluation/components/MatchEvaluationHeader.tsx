import { CalendarDays, Shield } from "lucide-react";
import { cn, formatMatchDate } from "@/shared/utils";
import type { MatchEvaluationContext } from "@/modules/evaluation/types/evaluation.types";

function formatMatchStatusLabel(status: string): string {
  const normalized = status.trim().toUpperCase().replace(/\s+/g, "_");
  if (normalized === "FINISHED") return "Finalizada";
  if (normalized === "SCHEDULED") return "Agendada";
  if (normalized === "LIVE" || normalized === "IN_PROGRESS") return "Ao vivo";
  if (normalized === "POSTPONED") return "Adiada";
  return status;
}

type MatchEvaluationHeaderProps = {
  context: MatchEvaluationContext;
  isReadOnly: boolean;
};

function TeamName({ name, align }: { name: string; align: "left" | "right" }) {
  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-3",
        align === "right" ? "justify-end text-right" : "justify-start text-left",
      )}
    >
      {align === "left" ? (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-border bg-background/40">
          <Shield className="h-6 w-6 text-primary" aria-hidden />
        </div>
      ) : null}
      <div className="min-w-0">
        <div className="truncate font-display text-xl font-bold sm:text-2xl">{name}</div>
      </div>
      {align === "right" ? (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-border bg-background/40">
          <Shield className="h-6 w-6 text-primary" aria-hidden />
        </div>
      ) : null}
    </div>
  );
}

function MatchScoreboard({ scoreA, scoreB }: { scoreA: number; scoreB: number }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-4 py-2 shadow-inner">
      <span className="font-display text-4xl font-bold tabular-nums">{scoreA}</span>
      <span className="font-display text-2xl font-bold text-muted-foreground">x</span>
      <span className="font-display text-4xl font-bold tabular-nums">{scoreB}</span>
    </div>
  );
}

export function MatchEvaluationHeader({ context, isReadOnly }: MatchEvaluationHeaderProps) {
  return (
    <header className="mb-6 overflow-hidden rounded-xl border border-border bg-card">
      <div className="pitch-stripes h-2 w-full opacity-70" />
      <div className="p-5">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">Avaliação de jogadores</p>
        <h1 className="mt-1 font-display text-2xl font-bold sm:text-3xl">{context.coachTeamName}</h1>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-widest text-muted-foreground">
          <CalendarDays className="h-3.5 w-3.5" aria-hidden />
          {formatMatchDate(context.date)}
          <span className="text-border">·</span>
          {formatMatchStatusLabel(context.matchStatus)}
        </div>

        <div className="mt-5 grid grid-cols-1 items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">
          <TeamName name={context.teamA} align="left" />
          <div className="flex justify-center">
            <MatchScoreboard scoreA={context.scoreA} scoreB={context.scoreB} />
          </div>
          <TeamName name={context.teamB} align="right" />
        </div>

        {isReadOnly ? (
          <span className="mt-4 inline-flex items-center rounded-md bg-primary/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
            Avaliação concluída
          </span>
        ) : null}
      </div>
    </header>
  );
}
