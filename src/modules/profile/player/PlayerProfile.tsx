import { MapPin, Calendar, Trophy, Mail } from "lucide-react";
import { TeamCrest } from "@/components/TeamCrest";
import { MatchHistoryTable } from "@/components/MatchHistoryTable";
import { useProfile } from "@/modules/profile/hooks/useProfile";
import type { Match } from "@/shared/types";
import { cn } from "@/shared/utils";

function Placeholder({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("text-red-500", className)}>{children}</span>;
}

function initialsFromName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getAgeFromBirthdate(birthdate: string | null): number | null {
  if (!birthdate) return null;

  const date = new Date(birthdate);
  if (Number.isNaN(date.getTime())) return null;

  const now = new Date();
  let age = now.getFullYear() - date.getFullYear();
  const monthDiff = now.getMonth() - date.getMonth();
  const beforeBirthday = monthDiff < 0 || (monthDiff === 0 && now.getDate() < date.getDate());
  if (beforeBirthday) age -= 1;

  return age >= 0 ? age : null;
}

/** Valores fictícios até a API expor agregados / histórico. */
const PLACEHOLDER_STATS = {
  matchesPlayed: 8,
  goals: 4,
  assists: 5,
  avgRating: "7.4",
} as const;

function StatBlock({
  label,
  value,
  valueIsPlaceholder,
}: {
  label: string;
  value: string | number;
  valueIsPlaceholder?: boolean;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-3 text-center">
      <div
        className={cn(
          "font-display text-2xl font-bold tabular-nums",
          valueIsPlaceholder && "text-red-500",
        )}
      >
        {value}
      </div>
      <div className="mt-0.5 text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

export function PlayerProfile() {
  const { data, isLoading, error } = useProfile();
  const player = data?.player;
  const user = player?.user;
  const team = data?.team ?? null;
  const recentMatches: Match[] = [];

  if (isLoading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
          Carregando perfil...
        </div>
      </div>
    );
  }

  if (error || !player || !user) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
          {error ?? "Nao foi possivel carregar o perfil."}
        </div>
      </div>
    );
  }

  const displayName = user.name;
  const avatarInitials = initialsFromName(displayName);
  const usernameLabel = user.username?.trim() || "@sem-username";
  const age = getAgeFromBirthdate(user.birthdate);
  const ageLabel = age !== null ? `${age} anos` : "Idade nao informada";
  const offersLabel = player.isAvailableForOffers
    ? "Disponivel para propostas"
    : "Indisponivel para propostas";

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="pitch-stripes h-24 w-full opacity-60" />
        <div className="flex flex-wrap items-end gap-4 px-5 pb-5">
          <div className="-mt-12 flex h-24 w-24 items-center justify-center rounded-full border-4 border-card bg-accent font-display text-3xl font-bold">
            {avatarInitials}
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-3xl font-bold position-relative z-10">
              {displayName}
            </h1>
            <p className="text-sm text-muted-foreground position-relative z-10">{usernameLabel}</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 text-foreground">
                <Trophy className="h-3.5 w-3.5 shrink-0" /> {player.position}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <Placeholder>Brasil (placeholder)</Placeholder>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 shrink-0" />
                {ageLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 shrink-0" />
                {offersLabel}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatBlock
          label="Partidas Jogadas"
          value={PLACEHOLDER_STATS.matchesPlayed}
          valueIsPlaceholder
        />
        <StatBlock label="Gols" value={PLACEHOLDER_STATS.goals} valueIsPlaceholder />
        <StatBlock label="Assistencias" value={PLACEHOLDER_STATS.assists} valueIsPlaceholder />
        <StatBlock label="Nota Media" value={PLACEHOLDER_STATS.avgRating} valueIsPlaceholder />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <section className="rounded-xl border border-border bg-card p-5 lg:col-span-1">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Clube Atual
          </h2>
          <div className="mt-3 flex items-center gap-3">
            <TeamCrest
              short="???"
              size="lg"
              className="[&_span.relative]:text-red-500 [&_span.relative]:font-bold"
            />
            <div>
              <div className="font-display text-lg font-semibold">
                {team ? team.name : <Placeholder>Sem clube (placeholder)</Placeholder>}
              </div>
              {team ? (
                <div className="mt-0.5 text-sm text-foreground">Treinador: {team.coach.name}</div>
              ) : null}
              <div className="text-xs text-muted-foreground">
                <Placeholder>Liga Portugal (placeholder)</Placeholder>
              </div>
              <div className="mt-1 inline-flex items-center rounded-md bg-primary/15 px-2 py-0.5 text-xs font-medium">
                <Placeholder>Fixo #8 (placeholder)</Placeholder>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-5 lg:col-span-2">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Sobre
          </h2>
          <p className="mt-3 text-sm leading-relaxed">
            <Placeholder>
              Fixo versatil com bom passe vertical e leitura de cobertura defensiva. Confortavel com
              a bola, disciplinado taticamente e confiavel em jogos de alta pressao. Revelacao das
              categorias de base do Brasil, atualmente como peca importante na rotacao do FC Porto.
              (placeholder)
            </Placeholder>
          </p>
        </section>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Historico de Partidas
          </h2>
          <span className="text-xs text-muted-foreground">{recentMatches.length} partidas</span>
        </div>
        <MatchHistoryTable matches={recentMatches} showCompetition />
        <p className="mt-2 text-sm text-red-500">
          Sem historico na API — dados da tabela sao placeholder ate existir endpoint/listagem.
        </p>
      </div>
    </div>
  );
}
