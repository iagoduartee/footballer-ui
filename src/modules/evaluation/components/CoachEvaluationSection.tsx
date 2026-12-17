import { ClipboardCheck } from "lucide-react";
import { CoachEvaluationCard } from "@/modules/evaluation/components/CoachEvaluationCard";
import type {
  CoachEvaluationOrigin,
  CoachMatchEvaluationListItem,
} from "@/modules/evaluation/types/evaluation.types";

type CoachEvaluationSectionProps = {
  readonly title: string;
  readonly emptyLabel: string;
  readonly evaluations: readonly CoachMatchEvaluationListItem[];
  readonly origin: CoachEvaluationOrigin;
};

export function CoachEvaluationSection({
  title,
  emptyLabel,
  evaluations,
  origin,
}: CoachEvaluationSectionProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card">
      <header className="flex items-center justify-between gap-3 border-b border-border bg-muted/30 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <ClipboardCheck className="h-4 w-4 text-primary" aria-hidden />
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider">{title}</h2>
        </div>
        <span className="text-[11px] text-muted-foreground">{evaluations.length}</span>
      </header>
      {evaluations.length === 0 ? (
        <p className="p-4 text-center text-sm text-muted-foreground">{emptyLabel}</p>
      ) : (
        <ul className="divide-y divide-border">
          {evaluations.map((evaluation) => (
            <CoachEvaluationCard key={evaluation.id} evaluation={evaluation} origin={origin} />
          ))}
        </ul>
      )}
    </section>
  );
}
