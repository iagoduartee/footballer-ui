export type TournamentStatus = "Draft" | "Upcoming" | "In Progress" | "Finished" | "Canceled";

export type MatchStatus = "Scheduled" | "Finished" | "Cancelled";

export type RegistrationStatus = "Pending" | "Approved" | "Rejected";

export type TournamentType = "LEAGUE" | "KNOCKOUT";

export type LeagueFormat = "SINGLE_LEG" | "DOUBLE_LEG";

export type TeamRegistration = {
  readonly id: string;
  readonly tournamentId: string;
  readonly teamName: string;
  readonly coachName: string;
  readonly city: string;
  readonly state: string;
  readonly requestedAt: string;
  readonly status: RegistrationStatus;
};

export type OrganizerMatch = {
  readonly id: string;
  readonly tournamentId: string;
  readonly teamA: string;
  readonly teamB: string;
  readonly date: string;
  readonly location: string;
  readonly status: MatchStatus;
  readonly scoreA?: number;
  readonly scoreB?: number;
  readonly roundNumber?: number | null;
};

export type OrganizerRosterPlayer = {
  readonly id: string;
  readonly name: string;
  readonly position: import("@/shared/types").Position;
  readonly number: number;
};

export type OrganizerMatchEventType = "GOAL" | "YELLOW_CARD" | "RED_CARD";

export type OrganizerMatchEvent = {
  readonly id: string;
  readonly type: OrganizerMatchEventType;
  readonly teamId: string;
  readonly playerId: string;
  readonly minute: number;
  readonly relatedPlayerId?: string | null;
};

export type OrganizerPlayerStats = {
  readonly played: boolean;
  readonly goals: number;
  readonly assists: number;
  readonly yellow: number;
  readonly red: number;
};

export type OrganizerMvpSelection = {
  readonly side: "A" | "B";
  readonly playerId: string;
};

export type OrganizerMatchStatisticsDraft = {
  readonly scoreA: number;
  readonly scoreB: number;
  readonly events: readonly OrganizerMatchEvent[];
  readonly statsA: Record<string, OrganizerPlayerStats>;
  readonly statsB: Record<string, OrganizerPlayerStats>;
  readonly mvp: OrganizerMvpSelection | null;
  readonly finalized: boolean;
};

export type FinalizeOrganizerMatchEventInput = {
  readonly type: OrganizerMatchEventType;
  readonly teamId: string;
  readonly playerId: string;
  readonly minute: number;
  readonly relatedPlayerId?: string | null;
};

export type FinalizeOrganizerMatchPlayerStatInput = {
  readonly playerId: string;
  readonly didPlay: boolean;
  readonly goals: number;
  readonly assists: number;
  readonly yellowCards: number;
  readonly redCards: number;
  readonly isMvp: boolean;
};

export type FinalizeOrganizerMatchInput = {
  readonly teamAScore: number;
  readonly teamBScore: number;
  readonly playerStats: readonly FinalizeOrganizerMatchPlayerStatInput[];
  readonly events: readonly FinalizeOrganizerMatchEventInput[];
};

export type OrganizerTeamFinalizationContext = {
  readonly id: string;
  readonly name: string;
  readonly coach: {
    readonly id: string;
    readonly name: string;
  };
  readonly players: readonly OrganizerRosterPlayer[];
};

export type OrganizerMatchFinalizationContext = {
  readonly match: OrganizerMatch;
  readonly teamA: OrganizerTeamFinalizationContext;
  readonly teamB: OrganizerTeamFinalizationContext;
  readonly events: readonly OrganizerMatchEvent[];
  readonly playerStats: readonly FinalizeOrganizerMatchPlayerStatInput[] | null;
};

export type ParticipatingTeam = {
  readonly id: string;
  readonly name: string;
  readonly coach: {
    readonly id: string;
    readonly name: string;
  };
};

export type Tournament = {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly city: string;
  readonly state: string;
  readonly status: TournamentStatus;
  readonly type: TournamentType;
  readonly leagueFormat: LeagueFormat;
  readonly championTeamId?: string | null;
  readonly championTeamName?: string | null;
  readonly startedAt?: string | null;
  readonly finishedAt?: string | null;
  readonly createdAt: string;
  readonly startDate?: string | null;
  readonly endDate?: string | null;
  readonly teams: readonly string[];
  readonly participatingTeams: readonly ParticipatingTeam[];
  readonly totalMatches: number;
  readonly approvedTeams: number;
};

export type OrganizerProfile = {
  readonly name: string;
  readonly role: string;
  readonly organization: string;
};

export type OrganizerHomeOrganizer = {
  readonly id: string;
  readonly name: string;
  readonly ownerUserId: string;
};

export type CreateTournamentInput = {
  readonly name: string;
  readonly description: string;
  readonly city: string;
  readonly state: string;
  readonly startDate: string;
  readonly endDate: string;
  readonly type?: TournamentType;
  readonly leagueFormat?: LeagueFormat;
};

export type ScheduleOrganizerMatchInput = {
  readonly tournamentId: string;
  readonly teamAId: string;
  readonly teamBId: string;
  readonly matchDate?: string;
  readonly location?: string;
  readonly participatingTeams: readonly ParticipatingTeam[];
};

export type FinishOrganizerTournamentInput = {
  readonly tournamentId: string;
  readonly championTeamId?: string;
  readonly bestPlayerId: string;
};

export type UpdateOrganizerMatchScheduleInput = {
  readonly matchId: string;
  readonly tournamentId: string;
  readonly matchDate?: string;
  readonly location?: string;
};

export type OrganizerHomeData = {
  readonly organizer: OrganizerHomeOrganizer;
  readonly tournaments: readonly Tournament[];
  readonly activeTournament: Tournament | null;
  readonly upcomingMatches: readonly OrganizerMatch[];
  readonly recentMatches: readonly OrganizerMatch[];
};

export type OrganizerTournamentData = {
  readonly tournament: Tournament;
  readonly matches: readonly OrganizerMatch[];
};

export type OrganizerProfileStats = {
  readonly tournamentsCount: number;
  readonly matchesCount: number;
  readonly activeCount: number;
  readonly finishedCount: number;
};
