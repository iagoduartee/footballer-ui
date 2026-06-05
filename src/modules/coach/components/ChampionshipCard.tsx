import { Calendar, MapPin, Trophy, Users } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { formatMatchDate } from "@/shared/utils";
import { ChampionshipStatusBadge, RegistrationBadge } from "@/modules/coach/components/ChampionshipStatusBadge";
import type { Championship, RegistrationStatus } from "@/modules/coach/types/championship.types";

type ChampionshipCardProps = {
  readonly championship: Championship;
  readonly registration?: RegistrationStatus;
  readonly onView: () => void;
  readonly onRegister: () => void;
};

export function ChampionshipCard({
  championship,
  registration,
  onView,
  onRegister,
}: ChampionshipCardProps) {
  const fillPct =
    championship.maxTeams > 0
      ? Math.min(100, Math.round((championship.registeredTeams / championship.maxTeams) * 100))
      : 0;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/40">
      <div className="flex items-center justify-between gap-2 border-b border-border bg-muted/30 px-4 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary">
            <Trophy className="h-3.5 w-3.5" aria-hidden />
          </div>
          <div className="min-w-0">
            <div className="truncate text-[10px] uppercase tracking-widest text-muted-foreground">
              {championship.organizer}
            </div>
          </div>
        </div>
        <ChampionshipStatusBadge status={championship.status} />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="font-display text-lg font-semibold leading-tight">{championship.name}</h3>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" aria-hidden />
              {championship.city}, {championship.state}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" aria-hidden />
              {formatMatchDate(championship.startDate)} - {formatMatchDate(championship.endDate)}
            </span>
          </div>
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Users className="h-3 w-3" aria-hidden />
              Equipes inscritas
            </span>
            <span className="font-mono tabular-nums text-foreground">
              {championship.registeredTeams}/{championship.maxTeams}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full bg-primary transition-all" style={{ width: `${fillPct}%` }} />
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <div className="min-w-0">{registration ? <RegistrationBadge status={registration} /> : null}</div>
          <div className="flex shrink-0 gap-2">
            <Button size="sm" variant="outline" onClick={onView}>
              Ver detalhes
            </Button>
            <Button size="sm" onClick={onRegister} disabled={Boolean(registration)}>
              {registration ? "Inscrito" : "Inscrever equipe"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
