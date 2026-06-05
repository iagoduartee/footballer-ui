import { Shield } from "lucide-react";
import type { ParticipatingTeam } from "@/modules/organizer/types/organizer.types";

type TournamentParticipatingTeamsSectionProps = {
  readonly tournamentName: string;
  readonly teams: readonly ParticipatingTeam[];
};

export function TournamentParticipatingTeamsSection({
  tournamentName,
  teams,
}: TournamentParticipatingTeamsSectionProps) {
  return (
    <section className="mt-6">
      <div className="mb-2 flex items-end justify-between">
        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Times participantes
          </h2>
          <p className="text-[11px] text-muted-foreground/80">
            Equipes com inscrição aprovada em {tournamentName}
          </p>
        </div>
        <span className="text-xs text-muted-foreground">{teams.length}</span>
      </div>

      {teams.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card/40 p-6 text-center text-xs text-muted-foreground">
          Nenhuma equipe inscrita ainda.
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-card">
          <ul className="max-h-56 divide-y divide-border overflow-y-auto">
            {teams.map((team) => (
              <li
                key={team.id}
                className="flex items-center justify-between gap-3 px-3 py-2 transition-colors hover:bg-accent/40"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <Shield className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium">{team.name}</div>
                    <div className="truncate text-xs text-muted-foreground">
                      Técnico: {team.coach.name}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
