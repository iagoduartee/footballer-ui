import type { ReactNode } from "react";
import { Calendar, ClipboardList, Mail, MapPin, Trophy } from "lucide-react";
import { RatingBadge } from "@/components/RatingBadge";
import { TeamCrest } from "@/components/TeamCrest";
import { EntityLink } from "@/shared/components/navigation/entity-link";
import { entityPaths } from "@/shared/navigation/entity-paths";
import { CoachEvaluationAveragesSection } from "@/modules/profile/components/coach-evaluation-averages-section";
import { CoachMatchHistoryTable } from "@/modules/profile/components/coach-match-history-table";
import { CoachRosterPreview } from "@/modules/profile/components/coach-roster-preview";
import type { CoachProfile } from "@/modules/profile/services/coach-profile.service";
import { toOpponentShort } from "@/shared/utils";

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

function formatLocation(city: string | null | undefined, state: string | null | undefined): string {
  const cityTrimmed = city?.trim() ?? "";
  const stateTrimmed = state?.trim() ?? "";
  if (cityTrimmed && stateTrimmed) {
    return `${cityTrimmed}, ${stateTrimmed}`;
  }
  if (cityTrimmed) return cityTrimmed;
  if (stateTrimmed) return stateTrimmed;
  return "Localização não informada";
}

function StatBlock({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-card p-3 text-center">
      <div className="font-display text-2xl font-bold tabular-nums">{value}</div>
      <div className="mt-0.5 text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

export function CoachProfileViewSkeleton() {
  return (
    <div className="mx-auto w-full min-w-0 max-w-5xl overflow-x-hidden px-3 py-4 sm:px-6 sm:py-6 lg:px-8">
      <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
        Carregando perfil...
      </div>
    </div>
  );
}

type CoachProfileViewProps = {
  readonly data: CoachProfile;
  readonly headerActions?: ReactNode;
  readonly showInternalInsights?: boolean;
};

export function CoachProfileView({
  data,
  headerActions,
  showInternalInsights = false,
}: CoachProfileViewProps) {
  const { coach, team, roster, stats, matchHistory, internalInsights } = data;
  const user = coach.user;

  const displayName = user.name;
  const avatarInitials = initialsFromName(displayName);
  const usernameLabel = user.username?.trim() || "@sem-username";
  const roleLabel = coach.licenseLevel?.trim() || "Técnico";
  const age = getAgeFromBirthdate(user.birthdate);
  const ageLabel = age !== null ? `${age} anos` : "Idade não informada";
  const offersLabel = coach.isAvailableForOffers
    ? "Disponível para propostas"
    : "Indisponível para propostas";
  const locationLabel = formatLocation(user.city, user.state);
  const locationIsMissing = locationLabel === "Localização não informada";
  const aboutText = user.about?.trim();
  const avgRating = stats.teamAverageRating;

  return (
    <div className="mx-auto w-full min-w-0 max-w-5xl overflow-x-hidden px-3 py-4 sm:px-6 sm:py-6 lg:px-8">
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="pitch-stripes h-24 w-full opacity-60" />
        <div className="flex flex-wrap items-end justify-between gap-4 px-5 pb-5">
          <div className="flex min-w-0 flex-1 flex-wrap items-end gap-4">
            <div className="-mt-12 flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-4 border-card bg-accent font-display text-3xl font-bold">
              {avatarInitials}
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="font-display text-3xl font-bold">{displayName}</h1>
              <p className="text-sm text-muted-foreground">{usernameLabel}</p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 text-foreground">
                  <ClipboardList className="h-3.5 w-3.5 shrink-0" /> {roleLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 text-foreground">
                  <Trophy className="h-3.5 w-3.5 shrink-0" />
                  {team ? (
                    <EntityLink to={entityPaths.team(team.id)}>{team.name}</EntityLink>
                  ) : (
                    "Sem clube"
                  )}
                </span>
                <span
                  className={
                    locationIsMissing
                      ? "inline-flex items-center gap-1.5"
                      : "inline-flex items-center gap-1.5 text-foreground"
                  }
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  {locationLabel}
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
          {headerActions ? (
            <div className="flex w-full shrink-0 items-center gap-2 sm:w-auto sm:pb-1">
              {headerActions}
            </div>
          ) : null}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <StatBlock label="Partidas" value={stats.matchesCoached} />
        <StatBlock label="Vitorias" value={stats.wins} />
        <StatBlock label="Derrotas" value={stats.losses} />
        <StatBlock label="Aproveitamento" value={`${stats.winRate}%`} />
        <StatBlock
          label="Nota Média do Elenco"
          value={avgRating != null ? <RatingBadge rating={avgRating} /> : "-"}
        />
      </div>

      {showInternalInsights && internalInsights?.teamEvaluationAverages ? (
        <CoachEvaluationAveragesSection averages={internalInsights.teamEvaluationAverages} />
      ) : null}

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <section className="rounded-xl border border-border bg-card p-5 lg:col-span-1">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Clube Atual
          </h2>
          <div className="mt-3 flex items-center gap-3">
            {team ? <TeamCrest short={toOpponentShort(team.name)} size="lg" branding={team} /> : null}
            <div>
              {team ? (
                <>
                  <EntityLink
                    to={entityPaths.team(team.id)}
                    className="font-display text-lg font-semibold"
                  >
                    {team.name}
                  </EntityLink>
                  <div className="mt-0.5 text-sm text-foreground">
                    Técnico:{" "}
                    <EntityLink to={entityPaths.coach(team.coach.id)}>{team.coach.name}</EntityLink>
                  </div>
                </>
              ) : (
                <div className="text-sm text-muted-foreground">Sem clube associado</div>
              )}
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-5 lg:col-span-2">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Sobre
          </h2>
          {aboutText ? (
            <p className="mt-3 text-sm leading-relaxed">{aboutText}</p>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">Nenhuma biografia informada.</p>
          )}
        </section>
      </div>

      <section className="mt-6 rounded-xl border border-border bg-card p-5">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Elenco
        </h2>
        <CoachRosterPreview roster={roster} />
      </section>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Desempenho Recente
          </h2>
          <span className="text-xs text-muted-foreground">{matchHistory.length} partidas</span>
        </div>
        {matchHistory.length > 0 ? (
          <CoachMatchHistoryTable
            matches={matchHistory}
            showCompetition
            getMatchHref={(match) => entityPaths.match(match.id)}
          />
        ) : (
          <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
            Nenhuma partida registrada no histórico.
          </p>
        )}
      </div>
    </div>
  );
}
