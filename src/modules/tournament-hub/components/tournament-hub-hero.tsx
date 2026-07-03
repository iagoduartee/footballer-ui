import { CalendarDays, MapPin, Sparkles, Trophy, Users } from "lucide-react";
import {
  getTournamentStatusLabel,
  TournamentStatusBadge,
} from "@/modules/organizer/components/OrganizerStatusBadges";
import type { TournamentHubDetail } from "@/modules/tournament-hub/types/tournament-hub.types";
import { cn } from "@/shared/utils";

type TournamentHubHeroProps = {
  readonly tournament: TournamentHubDetail;
  readonly matchCount: number;
};

type HeroStatProps = {
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly label: string;
  readonly value: string | number;
  readonly small?: boolean;
};

function HeroStat({ icon: Icon, label, value, small }: HeroStatProps) {
  return (
    <div className="rounded-2xl border border-border bg-background/40 p-3 backdrop-blur">
      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
        <Icon className="h-3 w-3" aria-hidden />
        {label}
      </div>
      <div
        className={cn(
          "mt-1 font-display font-extrabold tabular-nums text-foreground",
          small ? "text-lg" : "text-2xl",
        )}
      >
        {value}
      </div>
    </div>
  );
}

export function TournamentHubHero({ tournament, matchCount }: TournamentHubHeroProps) {
  const seasonYear = new Date(tournament.startDate).getUTCFullYear();

  return (
    <header className="relative overflow-hidden rounded-3xl border border-border bg-card">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/25 via-primary/5 to-transparent" />
      <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute -bottom-16 -left-16 h-72 w-72 rounded-full bg-pitch/30 blur-3xl" />
      <div className="pitch-stripes absolute inset-x-0 top-0 h-1.5 opacity-80" />

      <div className="relative p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <TournamentStatusBadge status={tournament.status} />
          <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground backdrop-blur">
            <Trophy className="h-3 w-3" aria-hidden />
            Competição pública
          </span>
        </div>

        <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
          {tournament.name}
        </h1>

        {tournament.status === "Finished" && tournament.championTeamName ? (
          <div className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-primary/40 bg-primary/15 px-4 py-2.5 backdrop-blur">
            <Trophy className="h-5 w-5 text-primary" aria-hidden />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/80">
                Campeão
              </p>
              <p className="font-display text-lg font-extrabold">{tournament.championTeamName}</p>
            </div>
          </div>
        ) : null}

        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            {tournament.city}, {tournament.state}
          </span>
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden />
            {tournament.organizerName}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="h-3.5 w-3.5" aria-hidden />
            {tournament.teams.length} times
          </span>
        </div>

        {tournament.description ? (
          <p className="mt-3 max-w-2xl text-sm text-foreground/80">{tournament.description}</p>
        ) : null}

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <HeroStat icon={Trophy} label="Partidas" value={matchCount} />
          <HeroStat icon={Users} label="Times" value={tournament.teams.length} />
          <HeroStat icon={CalendarDays} label="Temporada" value={seasonYear} />
          <HeroStat
            icon={Sparkles}
            label="Status"
            value={getTournamentStatusLabel(tournament.status)}
            small
          />
        </div>
      </div>
    </header>
  );
}
