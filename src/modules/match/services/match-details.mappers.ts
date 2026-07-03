import { parseFutsalPosition } from "@/components/PositionBadge";
import { isPlayerAchievementType } from "@/shared/constants/player-achievement-catalog";
import type {
  MatchDetails,
  MatchDetailsMvp,
  MatchDetailsMyPlayer,
  MatchDetailsPlayerAchievement,
  MatchDetailsPlayerPerformance,
  MatchDetailsStatus,
  MatchDetailsTeam,
} from "@/modules/match/types/match-details.types";
import type { Position } from "@/shared/types";
import { parseSystemRating, toOpponentShort } from "@/shared/utils";

export type MatchDetailsCoachApi = {
  readonly id: string;
  readonly name: string;
};

export type MatchDetailsTeamApi = {
  readonly id: string;
  readonly name: string;
  readonly primaryColor?: string | null;
  readonly secondaryColor?: string | null;
  readonly accentColor?: string | null;
  readonly coach?: MatchDetailsCoachApi;
};

export type MatchDetailsMatchApi = {
  readonly id: string;
  readonly tournament: { readonly id: string; readonly name: string };
  readonly matchDate: string;
  readonly location: string;
  readonly status: string;
  readonly teamA: MatchDetailsTeamApi;
  readonly teamB: MatchDetailsTeamApi;
  readonly teamAScore: number;
  readonly teamBScore: number;
};

export type MatchDetailsPlayerApi = {
  readonly playerId: string;
  readonly name: string;
  readonly position: string;
  readonly goals: number;
  readonly assists: number;
  readonly yellowCards: number;
  readonly redCards: number;
  readonly rating: string | number;
};

export type MatchDetailsMvpApi = {
  readonly playerId: string;
  readonly name: string;
  readonly position: string;
  readonly teamId: string;
  readonly teamName: string;
  readonly goals: number;
  readonly assists: number;
  readonly rating: string | number;
};

export type MatchDetailsTeamBlockApi = {
  readonly team: MatchDetailsTeamApi;
  readonly players: readonly MatchDetailsPlayerApi[];
};

export type MatchDetailsPlayerAchievementApi = {
  readonly achievementType: string;
  readonly value: number | null;
};

export type MatchDetailsMyPlayerApi = {
  readonly name: string;
  readonly teamId: string;
  readonly teamName: string;
  readonly rating: string | number;
  readonly achievements?: readonly MatchDetailsPlayerAchievementApi[];
};

export type MatchDetailsApi = {
  readonly match: MatchDetailsMatchApi;
  readonly mvp?: MatchDetailsMvpApi | null;
  readonly teamA: MatchDetailsTeamBlockApi;
  readonly teamB: MatchDetailsTeamBlockApi;
  readonly myPlayer?: MatchDetailsMyPlayerApi | null;
};

function mapMatchStatus(apiStatus: string): MatchDetailsStatus {
  const normalized = apiStatus.trim().toUpperCase();
  if (normalized === "FINISHED") {
    return "FINISHED";
  }
  if (normalized === "CREATED") {
    return "CREATED";
  }
  if (
    normalized === "AWAITING_EVALUATIONS" ||
    normalized === "AWAITING_EVALUATION" ||
    normalized.includes("AWAITING")
  ) {
    return "AWAITING_EVALUATIONS";
  }
  return "CREATED";
}

function mapTeam(team: MatchDetailsTeamApi): MatchDetailsTeam {
  return {
    id: team.id,
    name: team.name,
    short: toOpponentShort(team.name),
    primaryColor: team.primaryColor ?? null,
    secondaryColor: team.secondaryColor ?? null,
    accentColor: team.accentColor ?? null,
  };
}

function mapPosition(position: string): Position | undefined {
  const parsed = parseFutsalPosition(position);
  return parsed ?? undefined;
}

function mapMvp(mvp: MatchDetailsMvpApi | null | undefined): MatchDetailsMvp | null {
  if (!mvp) {
    return null;
  }
  return {
    playerId: mvp.playerId,
    name: mvp.name,
    teamName: mvp.teamName,
    rating: parseSystemRating(mvp.rating),
  };
}

function mapPlayerAchievements(
  achievements: readonly MatchDetailsPlayerAchievementApi[] | undefined,
): MatchDetailsPlayerAchievement[] {
  if (!achievements?.length) {
    return [];
  }

  return achievements.flatMap((item) => {
    const type = item.achievementType.trim();
    if (!isPlayerAchievementType(type)) {
      return [];
    }
    return [
      {
        achievementType: type,
        value: item.value,
      },
    ];
  });
}

function mapMyPlayer(
  myPlayer: MatchDetailsMyPlayerApi | null | undefined,
): MatchDetailsMyPlayer | null {
  if (!myPlayer) {
    return null;
  }
  return {
    name: myPlayer.name,
    teamId: myPlayer.teamId,
    teamName: myPlayer.teamName,
    rating: parseSystemRating(myPlayer.rating),
    achievements: mapPlayerAchievements(myPlayer.achievements),
  };
}

function mapPlayers(
  players: readonly MatchDetailsPlayerApi[],
  teamId: string,
  mvpPlayerId: string | null,
): MatchDetailsPlayerPerformance[] {
  return players.map((player, index) => ({
    id: player.playerId,
    name: player.name,
    teamId,
    position: mapPosition(player.position),
    number: index + 1,
    played: true,
    goals: player.goals,
    assists: player.assists,
    yellowCards: player.yellowCards,
    redCards: player.redCards,
    rating: parseSystemRating(player.rating),
    isMvp: mvpPlayerId != null && player.playerId === mvpPlayerId,
  }));
}

export function mapMatchDetailsApi(dto: MatchDetailsApi): MatchDetails {
  const mvp = mapMvp(dto.mvp);
  const mvpPlayerId = mvp?.playerId ?? null;

  return {
    id: dto.match.id,
    tournamentId: dto.match.tournament.id,
    tournamentName: dto.match.tournament.name,
    date: dto.match.matchDate,
    location: dto.match.location,
    status: mapMatchStatus(dto.match.status),
    teamA: mapTeam(dto.match.teamA),
    teamB: mapTeam(dto.match.teamB),
    scoreA: dto.match.teamAScore,
    scoreB: dto.match.teamBScore,
    mvp,
    teamAPlayers: mapPlayers(dto.teamA.players, dto.teamA.team.id, mvpPlayerId),
    teamBPlayers: mapPlayers(dto.teamB.players, dto.teamB.team.id, mvpPlayerId),
    myPlayer: mapMyPlayer(dto.myPlayer),
  };
}
