import { httpClient } from "@/core/api/httpClient";
import type { Invite } from "@/modules/invitation/services/invitations.service";
import { mapPlayerDashboardHomeApi } from "@/modules/dashboard/services/player-dashboard.mappers";
import type { InviteStatus, Match, MatchResult, Position } from "@/shared/types";

export type PlayerDashboardNamedEntityApi = {
  readonly id: string;
  readonly name: string;
};

export type PlayerDashboardRecentMatchApi = {
  readonly matchId: string;
  readonly matchDate: string;
  readonly opponent: PlayerDashboardNamedEntityApi;
  readonly isHome: boolean;
  readonly tournament: PlayerDashboardNamedEntityApi;
  readonly result: MatchResult;
  readonly playerTeamScore: number;
  readonly opponentScore: number;
  readonly position: string;
  readonly goals: number;
  readonly assists: number;
  readonly yellowCards: number;
  readonly redCards: number;
  readonly isMvp: boolean;
  readonly systemRating: string | number | null;
};

export type PlayerDashboardStatsLast5MatchesApi = {
  readonly goals: number;
  readonly assists: number;
  readonly matchCount: number;
  readonly averageSystemRating: string | number | null;
};

export type PlayerDashboardStatsLast5Matches = {
  readonly goals: number;
  readonly assists: number;
  readonly matchCount: number;
  readonly averageSystemRating: number;
};

export type PlayerDashboardHomeApi = {
  readonly player: {
    readonly id: string;
    readonly position: Position | string;
    readonly foot: string;
    readonly height: number;
    readonly isAvailableForOffers?: boolean;
    readonly user: {
      readonly id: string;
      readonly name: string;
      readonly email: string;
      readonly username?: string | null;
      readonly defaultRole?: string | null;
      readonly birthdate?: string | null;
      readonly createdAt: string;
    };
  };
  readonly team: {
    readonly id: string;
    readonly name: string;
    readonly owner?: {
      readonly id: string;
      readonly name: string;
      readonly email: string;
      readonly createdAt: string;
    };
    readonly coach?: {
      readonly id: string;
      readonly licenseLevel?: string;
      readonly user?: {
        readonly id: string;
        readonly name: string;
        readonly email: string;
        readonly createdAt: string;
      };
    };
    readonly players: ReadonlyArray<{
      readonly id: string;
      readonly position: Position | string;
      readonly foot: string;
      readonly height: number;
      readonly user: {
        readonly id: string;
        readonly name: string;
        readonly email: string;
        readonly createdAt: string;
      };
    }>;
  } | null;
  readonly pendingInvites: readonly Invite[];
  readonly statsLast5Matches?: PlayerDashboardStatsLast5MatchesApi;
  readonly recentMatches?: readonly PlayerDashboardRecentMatchApi[];
};

export type PlayerDashboardHome = {
  readonly player: PlayerDashboardHomeApi["player"];
  readonly team: PlayerDashboardHomeApi["team"];
  readonly pendingInvites: readonly Invite[];
  readonly statsLast5Matches: PlayerDashboardStatsLast5Matches;
  readonly recentMatches: readonly Match[];
};

export async function getPlayerDashboardHome(): Promise<PlayerDashboardHome> {
  const response = await httpClient.get<PlayerDashboardHomeApi>("/players/me/home");
  return mapPlayerDashboardHomeApi(response.data);
}

export type CoachDashboardMatchEvaluationTeamApi = {
  readonly id: string;
  readonly name: string;
  readonly coach: {
    readonly id: string;
    readonly name: string;
  };
};

export type CoachDashboardMatchEvaluationApi = {
  readonly id: string;
  readonly isSubmitted: boolean;
  readonly submittedAt: string | null;
  readonly match: {
    readonly id: string;
    readonly teamA: CoachDashboardMatchEvaluationTeamApi;
    readonly teamB: CoachDashboardMatchEvaluationTeamApi;
    readonly matchDate: string;
    readonly status: string;
  };
};

export type CoachDashboardTeamApi = {
  id: string;
  name: string;
  pendingInvites: Array<{
    id: string;
    playerId: string;
    playerName: string;
    /** Posicao de futsal do jogador convidado (ex.: Fixo), quando o backend envia. */
    playerPosition?: string | null;
    /** Alternativa se a API expuser apenas `position` no item do convite. */
    position?: string | null;
    status: InviteStatus;
    createdAt: string;
    respondedAt: string | null;
    message: string | null;
  }>;
};

export type CoachDashboardHomeResponse = {
  coach: {
    id: string;
    licenseLevel: string;
    isAvailableForOffers: boolean;
    user: {
      id: string;
      name: string;
      email: string;
      username: string | null;
      birthdate: string | null;
      createdAt: string;
    };
  };
  team: CoachDashboardTeamApi | null;
  matchEvaluations?: readonly CoachDashboardMatchEvaluationApi[];
};

export type CoachDashboardHome = Omit<CoachDashboardHomeResponse, "matchEvaluations"> & {
  readonly matchEvaluations: readonly CoachMatchEvaluation[];
};

export type CoachMatchEvaluation = {
  readonly id: string;
  readonly matchId: string;
  readonly teamA: string;
  readonly teamB: string;
  readonly date: string;
  readonly matchStatus: string;
  readonly isSubmitted: boolean;
  readonly submittedAt: string | null;
};

function mapCoachMatchEvaluation(
  item: CoachDashboardMatchEvaluationApi,
): CoachMatchEvaluation {
  return {
    id: item.id,
    matchId: item.match.id,
    teamA: item.match.teamA.name,
    teamB: item.match.teamB.name,
    date: item.match.matchDate,
    matchStatus: item.match.status,
    isSubmitted: item.isSubmitted,
    submittedAt: item.submittedAt,
  };
}

export function mapCoachMatchEvaluations(
  items: readonly CoachDashboardMatchEvaluationApi[] | undefined,
): CoachMatchEvaluation[] {
  if (!items?.length) return [];
  return items.map(mapCoachMatchEvaluation);
}

export async function getCoachDashboardHome(): Promise<CoachDashboardHome> {
  const response = await httpClient.get<CoachDashboardHomeResponse>("/coaches/me/home");
  return {
    ...response.data,
    matchEvaluations: mapCoachMatchEvaluations(response.data.matchEvaluations),
  };
}

export type OrganizerDashboardTournamentApi = {
  id: string;
  name: string;
  description: string;
  city: string;
  state: string;
  startDate: string;
  endDate: string;
  organizerId: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  teams?: string[];
  totalMatches?: number;
  approvedTeams?: number;
};

export type OrganizerDashboardMatchApi = {
  id: string;
  tournamentId?: string;
  teamA?: string;
  teamB?: string;
  teamAName?: string;
  teamBName?: string;
  homeTeam?: string;
  awayTeam?: string;
  date?: string;
  scheduledAt?: string;
  matchDate?: string | null;
  location?: string | null;
  venue?: string;
  status?: string;
  scoreA?: number;
  scoreB?: number;
  homeScore?: number;
  awayScore?: number;
  teamAScore?: number | null;
  teamBScore?: number | null;
};

export type OrganizerDashboardHomeResponse = {
  organizer: {
    id: string;
    name: string;
    ownerUserId: string;
  };
  tournaments: OrganizerDashboardTournamentApi[];
  activeTournament:
    | (OrganizerDashboardTournamentApi & {
        upcomingMatches?: OrganizerDashboardMatchApi[];
        recentMatches?: OrganizerDashboardMatchApi[];
      })
    | null;
};

export async function getOrganizerDashboardHome() {
  const response = await httpClient.get<OrganizerDashboardHomeResponse>(
    "/competition-organizers/me/home",
  );
  return response.data;
}
