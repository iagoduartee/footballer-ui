import type {
  PlayerDashboardHome,
  PlayerDashboardHomeApi,
  PlayerDashboardRecentMatchApi,
} from "@/modules/dashboard/services/dashboard.service";
import type { Match } from "@/shared/types";
import { parseSystemRating, toOpponentShort } from "@/shared/utils";

export function mapPlayerRecentMatchApi(dto: PlayerDashboardRecentMatchApi): Match {
  return {
    id: dto.matchId,
    date: dto.matchDate,
    opponent: dto.opponent.name,
    opponentShort: toOpponentShort(dto.opponent.name),
    competition: dto.tournament.name,
    homeAway: dto.isHome ? "H" : "A",
    scoreFor: dto.playerTeamScore,
    scoreAgainst: dto.opponentScore,
    result: dto.result,
    rating: parseSystemRating(dto.systemRating),
    goals: dto.goals,
    assists: dto.assists,
  };
}

export function mapPlayerDashboardHomeApi(dto: PlayerDashboardHomeApi): PlayerDashboardHome {
  const recentMatches = (dto.recentMatches ?? []).map(mapPlayerRecentMatchApi);

  return {
    player: dto.player,
    team: dto.team,
    pendingInvites: dto.pendingInvites,
    statsLast5Matches: dto.statsLast5Matches
      ? {
          goals: dto.statsLast5Matches.goals,
          assists: dto.statsLast5Matches.assists,
          matchCount: dto.statsLast5Matches.matchCount,
          averageSystemRating: parseSystemRating(dto.statsLast5Matches.averageSystemRating),
        }
      : {
          goals: recentMatches.slice(0, 5).reduce((sum, match) => sum + match.goals, 0),
          assists: recentMatches.slice(0, 5).reduce((sum, match) => sum + match.assists, 0),
          matchCount: Math.min(recentMatches.length, 5),
          averageSystemRating: 0,
        },
    recentMatches,
  };
}
