import { Award, Sparkles, Star, Target } from "lucide-react";
import type {
  PlayerRecentHighlight,
  PlayerRecentHighlightTone,
} from "@/modules/profile/utils/build-player-recent-highlights";
import { formatMatchDate } from "@/shared/utils";

const TONE_STYLES: Record<PlayerRecentHighlightTone, string> = {
  gold: "from-amber-400/25 to-amber-400/5 text-amber-300 ring-amber-400/30",
  primary: "from-primary/25 to-primary/5 text-primary ring-primary/30",
  info: "from-sky-400/25 to-sky-400/5 text-sky-300 ring-sky-400/30",
  destructive: "from-rose-400/25 to-rose-400/5 text-rose-300 ring-rose-400/30",
};

const TONE_ICONS = {
  gold: Star,
  primary: Target,
  info: Award,
  destructive: Sparkles,
} as const;

type PlayerRecentHighlightsSectionProps = {
  readonly items: readonly PlayerRecentHighlight[];
};

export function PlayerRecentHighlightsSection({ items }: PlayerRecentHighlightsSectionProps) {
  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <div className="mb-3 flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-primary" />
        <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Destaques Recentes
        </h2>
      </div>
      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground">Nenhum destaque registrado ainda.</p>
      ) : (
        <ul className="space-y-2">
          {items.map((highlight) => {
            const Icon = TONE_ICONS[highlight.tone];
            const toneClass = TONE_STYLES[highlight.tone];

            return (
              <li
                key={highlight.id}
                className={`group relative flex items-center gap-3 overflow-hidden rounded-xl border border-border bg-gradient-to-r ${toneClass} px-3 py-2.5 ring-1`}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-background/60 backdrop-blur">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-foreground">
                    {highlight.label}
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    {formatMatchDate(highlight.date)}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
