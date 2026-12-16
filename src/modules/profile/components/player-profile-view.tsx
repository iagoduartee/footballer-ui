import { useMemo, useState, type ReactNode } from "react";
import { Calendar, Mail, MapPin, Trophy } from "lucide-react";
import { formatStoredPositionLabel } from "@/components/PositionBadge";
import { RatingBadge } from "@/components/RatingBadge";
import { TeamCrest } from "@/components/TeamCrest";
import { PlayerRatingEvolutionChart } from "@/modules/dashboard/player/components/player-rating-evolution-chart";
import { CoachEvaluationAveragesSection } from "@/modules/profile/components/coach-evaluation-averages-section";
import { PlayerProfileAchievementsSection } from "@/modules/profile/components/player-profile-achievements-section";
import { PlayerProfileFeedSection } from "@/modules/profile/components/player-profile-feed-section";
import { PlayerProfileMatchHistorySection } from "@/modules/profile/components/player-profile-match-history-section";
import { PlayerProfileTournamentAwardsSection } from "@/modules/profile/components/player-profile-tournament-awards-section";
import {
  PlayerProfileTabs,
  type PlayerProfileTab,
} from "@/modules/profile/components/player-profile-tabs";
import { PlayerRecentHighlightsSection } from "@/modules/profile/components/player-recent-highlights-section";
import type { PlayerProfile } from "@/modules/profile/services/profile.service";
import { buildPlayerRecentHighlights } from "@/modules/profile/utils/build-player-recent-highlights";
import { PlayerProfileShareAction } from "@/modules/profile/components/player-profile-share-action";
import { ProfileEntityBanner } from "@/shared/components/profile-entity-banner";
import { EntityLink } from "@/shared/components/navigation/entity-link";
import { entityPaths } from "@/shared/navigation/entity-paths";
import { toOpponentShort } from "@/shared/utils";

function formatPlayerPositionLabel(position: string | null | undefined): string {
  return formatStoredPositionLabel(position) || "Posição não informada";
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

export function PlayerProfileViewSkeleton() {
  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl overflow-x-hidden px-3 py-4 sm:px-6 sm:py-6 lg:px-8">
      <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
        Carregando perfil...
      </div>
    </div>
  );
}

type PlayerProfileViewProps = {
  readonly data: PlayerProfile;
  readonly headerActions?: ReactNode;
  readonly showCoachEvaluationAverages?: boolean;
  readonly historyPlayerId?: string;
};

export function PlayerProfileView({
  data,
  headerActions,
  showCoachEvaluationAverages = false,
  historyPlayerId,
}: PlayerProfileViewProps) {
  const { player, team, stats, recentMatches, achievementTotals, tournamentAwards } = data;
  const user = player.user;

  const displayName = user.name;
  const avatarInitials = initialsFromName(displayName);
  const usernameRaw = user.username?.trim();
  const usernameLabel = usernameRaw
    ? usernameRaw.startsWith("@")
      ? usernameRaw
      : `@${usernameRaw}`
    : "@sem-username";
  const age = getAgeFromBirthdate(user.birthdate);
  const ageLabel = age !== null ? `${age} anos` : "Idade não informada";
  const offersLabel = player.isAvailableForOffers
    ? "Disponível para propostas"
    : "Indisponível para propostas";
  const locationLabel = formatLocation(user.city, user.state);
  const aboutText = user.about?.trim();
  const avgRating = stats.averageRating > 0 ? stats.averageRating : null;
  const recentHighlights = useMemo(
    () => buildPlayerRecentHighlights(recentMatches),
    [recentMatches],
  );
  const [activeTab, setActiveTab] = useState<PlayerProfileTab>("overview");
  const playerId = historyPlayerId ?? player.id;

  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl overflow-x-hidden px-3 py-4 sm:px-6 sm:py-6 lg:px-8">
      <ProfileEntityBanner
        rounded="2xl"
        cover={<div className="pitch-stripes h-20 w-full opacity-60 sm:h-28" />}
        avatar={
          <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-card bg-accent font-display text-2xl font-bold sm:h-24 sm:w-24 sm:text-3xl">
            {avatarInitials}
          </div>
        }
        info={
          <>
            <h1 className="font-display text-2xl font-bold sm:text-3xl">{displayName}</h1>
            <p className="text-sm text-muted-foreground">{usernameLabel}</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Trophy className="h-3.5 w-3.5" /> {formatPlayerPositionLabel(player.position)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> {locationLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" /> {ageLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" /> {offersLabel}
              </span>
            </div>
            {headerActions ? <div className="mt-4">{headerActions}</div> : null}
          </>
        }
        actions={
          <PlayerProfileShareAction playerId={player.id} playerName={displayName} />
        }
      />

      <PlayerProfileTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === "overview" ? (
        <>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatBlock label="Partidas Jogadas" value={stats.matchesPlayed} />
            <StatBlock label="Gols" value={stats.totalGoals} />
            <StatBlock label="Assistências" value={stats.totalAssists} />
            <StatBlock
              label="Nota Média"
              value={avgRating != null ? <RatingBadge rating={avgRating} /> : "-"}
            />
          </div>

          <PlayerProfileAchievementsSection
            achievementTotals={achievementTotals}
            stats={stats}
          />
          <PlayerProfileTournamentAwardsSection tournamentAwards={tournamentAwards} />

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <PlayerRatingEvolutionChart matches={recentMatches} />
            </div>
            <PlayerRecentHighlightsSection items={recentHighlights} />
          </div>

          {showCoachEvaluationAverages ? (
            <CoachEvaluationAveragesSection
              averages={data.coachEvaluationAverages}
              coachName={team?.coach.name}
            />
          ) : null}

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
            <section className="rounded-2xl border border-border bg-card p-5 lg:col-span-1">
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
                        Treinador:{" "}
                        <EntityLink to={entityPaths.coach(team.coach.id)}>{team.coach.name}</EntityLink>
                      </div>
                    </>
                  ) : (
                    <div className="text-sm text-muted-foreground">Sem clube associado</div>
                  )}
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-border bg-card p-5 lg:col-span-2">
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

          <div className="mt-6">
            <PlayerProfileMatchHistorySection
              playerId={historyPlayerId}
              totalMatches={stats.matchesPlayed}
            />
          </div>
        </>
      ) : (
        <div className="mt-6">
          <PlayerProfileFeedSection playerId={playerId} enabled={activeTab === "feed"} />
        </div>
      )}
    </div>
  );
}
