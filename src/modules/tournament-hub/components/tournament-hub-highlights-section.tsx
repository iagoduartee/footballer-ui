import { Flame, Loader2, Sparkles, Star, Trophy } from "lucide-react";
import { EntityNavCard } from "@/shared/components/navigation/entity-nav-card";
import { TournamentHubEmptyState } from "@/modules/tournament-hub/components/tournament-hub-empty-state";
import { TournamentHubSectionHeader } from "@/modules/tournament-hub/components/tournament-hub-section-header";
import type { TournamentHubHighlights } from "@/modules/tournament-hub/types/tournament-hub.types";
import { entityPaths } from "@/shared/navigation/entity-paths";
import { cn } from "@/shared/utils";

type HighlightItem = {
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly tone: string;
  readonly label: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly href?: string;
};

type TournamentHubHighlightsSectionProps = {
  readonly highlights: TournamentHubHighlights | undefined;
  readonly isLoading: boolean;
};

function buildHighlightItems(highlights: TournamentHubHighlights | undefined): HighlightItem[] {
  const items: HighlightItem[] = [];
  if (highlights?.hotPlayer) {
    items.push({
      icon: Flame,
      tone: "text-rose-300 bg-rose-400/15 border-rose-400/30",
      label: "Jogador em alta",
      title: highlights.hotPlayer.playerName,
      subtitle: `${highlights.hotPlayer.teamName} · nota ${highlights.hotPlayer.value}`,
      href: entityPaths.player(highlights.hotPlayer.playerId),
    });
  }
  if (highlights?.topPerformance) {
    items.push({
      icon: Sparkles,
      tone: "text-sky-300 bg-sky-400/15 border-sky-400/30",
      label: "Melhor performance",
      title: `${highlights.topPerformance.playerName} — ${highlights.topPerformance.rating.toFixed(1)}`,
      subtitle: highlights.topPerformance.matchLabel,
      href: entityPaths.player(highlights.topPerformance.playerId),
    });
  }
  if (highlights?.latestMvp) {
    items.push({
      icon: Star,
      tone: "text-amber-300 bg-amber-400/15 border-amber-400/30",
      label: "Último MVP",
      title: highlights.latestMvp.playerName,
      subtitle: `${highlights.latestMvp.teamName} · ${highlights.latestMvp.matchLabel}`,
      href: entityPaths.player(highlights.latestMvp.playerId),
    });
  }
  if (highlights?.mostActiveTeam) {
    items.push({
      icon: Trophy,
      tone: "text-primary bg-primary/15 border-primary/30",
      label: "Time mais ativo",
      title: highlights.mostActiveTeam.teamName,
      subtitle: `${highlights.mostActiveTeam.matchCount} partidas`,
      href: entityPaths.team(highlights.mostActiveTeam.teamId),
    });
  }
  return items;
}

export function TournamentHubHighlightsSection({
  highlights,
  isLoading,
}: TournamentHubHighlightsSectionProps) {
  const items = buildHighlightItems(highlights);

  return (
    <section className="rounded-2xl border border-border bg-card p-4">
      <TournamentHubSectionHeader icon={Sparkles} title="Destaques" subtitle="O melhor do torneio" />
      {isLoading ? (
        <div className="flex items-center justify-center py-6">
          <Loader2 className="h-5 w-5 animate-spin text-primary" aria-hidden />
        </div>
      ) : items.length === 0 ? (
        <TournamentHubEmptyState text="Os destaques aparecerão em breve." />
      ) : (
        <ul className="space-y-2">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.label}>
                <EntityNavCard
                  to={item.href}
                  className="flex items-center gap-3 rounded-xl border border-border bg-background/40 p-2.5 hover:border-primary/30"
                >
                  <div
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
                      item.tone,
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      {item.label}
                    </div>
                    <div className="truncate text-sm font-semibold">{item.title}</div>
                    {item.subtitle ? (
                      <div className="truncate text-[11px] text-muted-foreground">{item.subtitle}</div>
                    ) : null}
                  </div>
                </EntityNavCard>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
