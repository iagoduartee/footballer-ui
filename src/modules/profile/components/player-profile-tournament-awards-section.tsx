import { useMemo } from "react";
import { Trophy } from "lucide-react";
import { EntityLink } from "@/shared/components/navigation/entity-link";
import { TournamentAwardBadge } from "@/shared/components/tournament-award-badge";
import {
  formatTournamentAwardStatLabel,
  TOURNAMENT_AWARD_CATALOG,
  type TournamentAwardType,
} from "@/shared/constants/tournament-award-catalog";
import type { PlayerTournamentAward } from "@/modules/tournament-hub/types/tournament-award.types";
import { entityPaths } from "@/shared/navigation/entity-paths";

type PlayerProfileTournamentAwardsSectionProps = {
  readonly tournamentAwards: readonly PlayerTournamentAward[];
};

type TournamentAwardGroup = {
  readonly tournamentId: string;
  readonly tournamentName: string;
  readonly awards: readonly PlayerTournamentAward[];
};

const AWARD_ORDER: readonly TournamentAwardType[] = [
  "BEST_PLAYER",
  "TOP_SCORER",
  "TOP_ASSIST",
];

export function PlayerProfileTournamentAwardsSection({
  tournamentAwards,
}: PlayerProfileTournamentAwardsSectionProps) {
  const groups = useMemo(() => {
    const map = new Map<string, TournamentAwardGroup>();

    for (const award of tournamentAwards) {
      const existing = map.get(award.tournamentId);
      if (existing) {
        map.set(award.tournamentId, {
          ...existing,
          awards: [...existing.awards, award],
        });
        continue;
      }

      map.set(award.tournamentId, {
        tournamentId: award.tournamentId,
        tournamentName: award.tournamentName,
        awards: [award],
      });
    }

    return [...map.values()].sort((a, b) =>
      b.awards[0].createdAt.localeCompare(a.awards[0].createdAt),
    );
  }, [tournamentAwards]);

  if (groups.length === 0) {
    return null;
  }

  return (
    <section className="mt-6 rounded-xl border border-border bg-card p-5">
      <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Premiações em campeonatos
      </h2>

      <div className="mt-4 space-y-3">
        {groups.map((group) => (
          <article
            key={group.tournamentId}
            className="overflow-hidden rounded-xl border border-border/80 bg-background/40"
          >
            <div className="flex items-center justify-between gap-3 border-b border-border/60 bg-muted/20 px-4 py-3">
              <div className="flex min-w-0 items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                  <Trophy className="h-4 w-4" aria-hidden />
                </div>
                <EntityLink
                  to={entityPaths.tournament(group.tournamentId)}
                  className="truncate font-display text-sm font-bold hover:text-primary"
                >
                  {group.tournamentName}
                </EntityLink>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 p-3 sm:gap-2.5">
              {[...group.awards]
                .sort(
                  (a, b) =>
                    AWARD_ORDER.indexOf(a.type as TournamentAwardType) -
                    AWARD_ORDER.indexOf(b.type as TournamentAwardType),
                )
                .map((award) => {
                  const entry = TOURNAMENT_AWARD_CATALOG[award.type as TournamentAwardType];
                  const statLabel =
                    award.statValue != null && award.statValue > 0
                      ? formatTournamentAwardStatLabel(
                          award.type as TournamentAwardType,
                          award.statValue,
                        )
                      : null;

                  return (
                    <TournamentAwardBadge
                      key={`${award.tournamentId}-${award.type}`}
                      icon={entry.icon}
                      label={entry.shortLabel}
                      tone={entry.tone}
                      detail={statLabel}
                      variant="compact"
                    />
                  );
                })}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
