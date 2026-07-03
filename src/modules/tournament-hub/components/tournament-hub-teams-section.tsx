import { Shield } from "lucide-react";
import { TeamCrest } from "@/components/TeamCrest";
import { EntityLink } from "@/shared/components/navigation/entity-link";
import { EntityNavCard } from "@/shared/components/navigation/entity-nav-card";
import { TournamentHubEmptyState } from "@/modules/tournament-hub/components/tournament-hub-empty-state";
import { TournamentHubSectionHeader } from "@/modules/tournament-hub/components/tournament-hub-section-header";
import type { TournamentHubTeam } from "@/modules/tournament-hub/types/tournament-hub.types";
import { entityPaths } from "@/shared/navigation/entity-paths";

function shortOf(team: string): string {
  return team
    .replace(/[^A-Za-zÀ-ÿ ]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 3)
    .join("")
    .toUpperCase();
}

type TournamentHubTeamsSectionProps = {
  readonly teams: readonly TournamentHubTeam[];
};

export function TournamentHubTeamsSection({ teams }: TournamentHubTeamsSectionProps) {
  return (
    <section className="rounded-2xl border border-border bg-card p-4">
      <TournamentHubSectionHeader
        icon={Shield}
        title="Times"
        subtitle={`${teams.length} participantes`}
      />
      {teams.length === 0 ? (
        <TournamentHubEmptyState text="Nenhum time inscrito." />
      ) : (
        <ul className="grid grid-cols-1 gap-2">
          {teams.map((team) => (
            <li key={team.id}>
              <EntityNavCard
                to={entityPaths.team(team.id)}
                className="flex items-center gap-2.5 rounded-xl border border-border bg-background/40 p-2 hover:border-primary/30"
              >
                <TeamCrest short={shortOf(team.name)} size="sm" branding={team} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold">{team.name}</div>
                  <EntityLink
                    to={entityPaths.coach(team.coachId)}
                    className="truncate text-[11px] text-muted-foreground"
                    onClick={(event) => event.stopPropagation()}
                  >
                    {team.coachName}
                  </EntityLink>
                </div>
              </EntityNavCard>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
