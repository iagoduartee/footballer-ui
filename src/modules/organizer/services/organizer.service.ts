import { ApiError, isAmbiguousApiFailure } from "@/core/api/errors";
import { httpClient } from "@/core/api/httpClient";
import { parseFutsalPosition } from "@/components/PositionBadge";
import {
  getOrganizerDashboardHome,
  type OrganizerDashboardMatchApi,
  type OrganizerDashboardTournamentApi,
} from "@/modules/dashboard/services/dashboard.service";
import { mapOrganizerEventsToFinalizeInput } from "@/modules/organizer/services/match-events.service";
import type {
  CreateTournamentInput,
  FinalizeOrganizerMatchEventInput,
  FinalizeOrganizerMatchInput,
  FinalizeOrganizerMatchPlayerStatInput,
  OrganizerMatchEvent,
  OrganizerMatchEventType,
  MatchStatus,
  OrganizerHomeData,
  OrganizerMatchFinalizationContext,
  OrganizerRosterPlayer,
  OrganizerMatch,
  OrganizerMatchStatisticsDraft,
  OrganizerPlayerStats,
  OrganizerProfile,
  OrganizerTournamentData,
  ParticipatingTeam,
  RegistrationStatus,
  ScheduleOrganizerMatchInput,
  TeamRegistration,
  Tournament,
  TournamentStatus,
  UpdateOrganizerMatchScheduleInput,
} from "@/modules/organizer/types/organizer.types";
import type { TournamentStandingRow } from "@/modules/organizer/utils/league-tournament.utils";

export const organizerTeams: readonly string[] = [
  "FC Porto",
  "SL Benfica",
  "Sporting CP",
  "Braga",
  "Vitoria SC",
  "Boavista",
  "Estoril",
  "Rio Ave",
  "Famalicao",
  "Flamengo",
  "Palmeiras",
  "Boca Juniors",
];

export const organizerVenues: readonly string[] = [
  "Estadio do Dragao",
  "Estadio da Luz",
  "Estadio Jose Alvalade",
  "Estadio Municipal de Braga",
  "Estadio D. Afonso Henriques",
  "Estadio do Bessa",
  "Estadio Antonio Coimbra da Mota",
  "Estadio dos Arcos",
];

const organizer: OrganizerProfile = {
  name: "Marta Ribeiro",
  role: "Organizador de torneios",
  organization: "Pitch11 Federation",
};

const initialTournaments: Tournament[] = [
  {
    id: "t-1",
    name: "Liga Pitch11 Cup",
    description:
      "Mid-season cup featuring eight invited clubs across Portugal. Single round-robin with friendly format.",
    city: "Porto",
    state: "PT",
    status: "In Progress",
    type: "LEAGUE",
    leagueFormat: "SINGLE_LEG",
    createdAt: "2026-03-12",
    teams: ["FC Porto", "SL Benfica", "Sporting CP", "Braga", "Vitoria SC", "Boavista"],
    participatingTeams: [],
    totalMatches: 7,
    approvedTeams: 6,
  },
  {
    id: "t-2",
    name: "Atlantic Friendly Series",
    description: "Pre-season friendlies between Portuguese and Brazilian clubs.",
    city: "Lisboa",
    state: "PT",
    status: "Draft",
    type: "LEAGUE",
    leagueFormat: "SINGLE_LEG",
    createdAt: "2026-04-02",
    teams: ["FC Porto", "Flamengo", "Palmeiras", "Boca Juniors"],
    participatingTeams: [],
    totalMatches: 2,
    approvedTeams: 4,
  },
  {
    id: "t-3",
    name: "Winter Invitational 2025",
    description: "Closed invitational held in December 2025.",
    city: "Braga",
    state: "PT",
    status: "Finished",
    type: "LEAGUE",
    leagueFormat: "SINGLE_LEG",
    createdAt: "2025-11-20",
    teams: ["SL Benfica", "Sporting CP", "Braga", "Estoril"],
    participatingTeams: [],
    totalMatches: 0,
    approvedTeams: 4,
  },
];

const initialMatches: OrganizerMatch[] = [
  {
    id: "om-1",
    tournamentId: "t-1",
    teamA: "FC Porto",
    teamB: "SL Benfica",
    date: "2026-05-18",
    location: "Estadio do Dragao",
    status: "Scheduled",
  },
  {
    id: "om-2",
    tournamentId: "t-1",
    teamA: "Sporting CP",
    teamB: "Braga",
    date: "2026-05-20",
    location: "Estadio Jose Alvalade",
    status: "Scheduled",
  },
  {
    id: "om-3",
    tournamentId: "t-1",
    teamA: "Vitoria SC",
    teamB: "Boavista",
    date: "2026-05-22",
    location: "Estadio D. Afonso Henriques",
    status: "Scheduled",
  },
  {
    id: "om-4",
    tournamentId: "t-1",
    teamA: "FC Porto",
    teamB: "Sporting CP",
    date: "2026-05-25",
    location: "Estadio do Dragao",
    status: "Scheduled",
  },
  {
    id: "om-5",
    tournamentId: "t-1",
    teamA: "SL Benfica",
    teamB: "Braga",
    date: "2026-05-04",
    location: "Estadio da Luz",
    status: "Finished",
    scoreA: 2,
    scoreB: 1,
  },
  {
    id: "om-6",
    tournamentId: "t-1",
    teamA: "Vitoria SC",
    teamB: "FC Porto",
    date: "2026-05-01",
    location: "Estadio D. Afonso Henriques",
    status: "Finished",
    scoreA: 0,
    scoreB: 3,
  },
  {
    id: "om-7",
    tournamentId: "t-1",
    teamA: "Boavista",
    teamB: "Sporting CP",
    date: "2026-04-27",
    location: "Estadio do Bessa",
    status: "Finished",
    scoreA: 1,
    scoreB: 1,
  },
  {
    id: "om-8",
    tournamentId: "t-2",
    teamA: "FC Porto",
    teamB: "Flamengo",
    date: "2026-07-10",
    location: "Estadio do Dragao",
    status: "Scheduled",
  },
  {
    id: "om-9",
    tournamentId: "t-2",
    teamA: "Palmeiras",
    teamB: "Boca Juniors",
    date: "2026-07-14",
    location: "Estadio do Dragao",
    status: "Scheduled",
  },
];

const initialRegistrations: TeamRegistration[] = [
  {
    id: "r-1",
    tournamentId: "t-1",
    teamName: "Rio Ave",
    coachName: "Luis Freire",
    city: "Vila do Conde",
    state: "PT",
    requestedAt: "2026-05-02",
    status: "Pending",
  },
  {
    id: "r-2",
    tournamentId: "t-1",
    teamName: "Famalicao",
    coachName: "Armando Evangelista",
    city: "Famalicao",
    state: "PT",
    requestedAt: "2026-05-04",
    status: "Pending",
  },
  {
    id: "r-3",
    tournamentId: "t-1",
    teamName: "Estoril",
    coachName: "Vasco Seabra",
    city: "Estoril",
    state: "PT",
    requestedAt: "2026-05-05",
    status: "Pending",
  },
  {
    id: "r-4",
    tournamentId: "t-2",
    teamName: "Santos FC",
    coachName: "Fabio Carille",
    city: "Santos",
    state: "SP",
    requestedAt: "2026-04-20",
    status: "Pending",
  },
  {
    id: "r-5",
    tournamentId: "t-2",
    teamName: "Corinthians",
    coachName: "Antonio Oliveira",
    city: "Sao Paulo",
    state: "SP",
    requestedAt: "2026-04-22",
    status: "Approved",
  },
];

const tournaments = [...initialTournaments];
let matches = [...initialMatches];
let registrations = [...initialRegistrations];
/** In-memory drafts until a backend draft endpoint exists. Not persisted across reloads. */
const matchStatisticsDrafts = new Map<string, OrganizerMatchStatisticsDraft>();

type CreateTournamentRequestDto = {
  name: string;
  description: string;
  city: string;
  state: string;
  startDate: string;
  endDate: string;
  type?: "LEAGUE" | "KNOCKOUT";
  leagueFormat?: "SINGLE_LEG" | "DOUBLE_LEG";
};

type CreateTournamentResponseDto = {
  id: string;
  name?: string;
  description?: string;
  city?: string;
  state?: string;
  status?: Tournament["status"];
  type?: "LEAGUE" | "KNOCKOUT";
  leagueFormat?: "SINGLE_LEG" | "DOUBLE_LEG";
  createdAt?: string;
  startDate?: string | null;
  endDate?: string | null;
  teams?: string[];
};

type ApiRegistrationStatus = "PENDING" | "APPROVED" | "REJECTED";

type ParticipatingTeamApi = {
  readonly id: string;
  readonly name: string;
  readonly coach: {
    readonly id: string;
    readonly name: string;
  };
};

type TournamentDetailTeamApi = {
  readonly id: string;
  readonly name: string;
  readonly coach?: {
    readonly id: string;
    readonly name: string;
  };
};

type TournamentDetailMatchApi = {
  readonly id: string;
  readonly tournamentId?: string;
  readonly teamA?: TournamentDetailTeamApi | null;
  readonly teamB?: TournamentDetailTeamApi | null;
  readonly matchDate?: string | null;
  readonly location?: string | null;
  readonly teamAScore?: number | null;
  readonly teamBScore?: number | null;
  readonly status?: string | null;
  readonly roundNumber?: number | null;
};

type TournamentDetailWithParticipatingTeamsApi = OrganizerDashboardTournamentApi & {
  readonly type?: "LEAGUE" | "KNOCKOUT";
  readonly leagueFormat?: "SINGLE_LEG" | "DOUBLE_LEG";
  readonly championTeamId?: string | null;
  readonly championTeamName?: string | null;
  readonly startedAt?: string | null;
  readonly finishedAt?: string | null;
  readonly participatingTeams?: readonly ParticipatingTeamApi[];
  readonly matches?: readonly TournamentDetailMatchApi[];
};

type OrganizerTournamentRegistrationDto = {
  readonly id: string;
  readonly status: ApiRegistrationStatus | null;
  readonly team: {
    readonly id: string;
    readonly name: string;
    readonly coach: {
      readonly id: string;
      readonly name: string;
    };
  };
};

type TeamRegistrationDetailDto = {
  readonly id: string;
  readonly tournamentId: string;
  readonly teamId: string;
  readonly status: ApiRegistrationStatus | null;
};

function getActiveTournament(): Tournament | undefined {
  return tournaments.find((tournament) => tournament.status === "In Progress");
}

function mapTournamentStatus(status: string | undefined): TournamentStatus {
  const normalized = status?.trim().toUpperCase().replace(/\s+/g, "_");

  if (normalized === "IN_PROGRESS") return "In Progress";
  if (normalized === "FINISHED") return "Finished";
  if (normalized === "UPCOMING") return "Upcoming";
  if (normalized === "CANCELED" || normalized === "CANCELLED") return "Canceled";
  if (normalized === "DRAFT") return "Draft";

  if (
    status === "In Progress" ||
    status === "Finished" ||
    status === "Canceled" ||
    status === "Draft" ||
    status === "Upcoming"
  ) {
    return status;
  }

  return "Draft";
}

function mapParticipatingTeam(dto: ParticipatingTeamApi): ParticipatingTeam {
  return {
    id: dto.id,
    name: dto.name,
    coach: {
      id: dto.coach.id,
      name: dto.coach.name,
    },
  };
}

function mapTournamentType(type: string | undefined): Tournament["type"] {
  return type === "KNOCKOUT" ? "KNOCKOUT" : "LEAGUE";
}

function mapLeagueFormat(format: string | undefined): Tournament["leagueFormat"] {
  return format === "DOUBLE_LEG" ? "DOUBLE_LEG" : "SINGLE_LEG";
}

function mapApiTournamentToTournament(api: OrganizerDashboardTournamentApi & {
  type?: "LEAGUE" | "KNOCKOUT";
  leagueFormat?: "SINGLE_LEG" | "DOUBLE_LEG";
  championTeamId?: string | null;
  championTeamName?: string | null;
  startedAt?: string | null;
  finishedAt?: string | null;
}): Tournament {
  return {
    id: api.id,
    name: api.name,
    description: api.description,
    city: api.city ?? "",
    state: api.state ?? "",
    status: mapTournamentStatus(api.status),
    type: mapTournamentType(api.type),
    leagueFormat: mapLeagueFormat(api.leagueFormat),
    championTeamId: api.championTeamId ?? null,
    championTeamName: api.championTeamName ?? null,
    startedAt: api.startedAt ?? null,
    finishedAt: api.finishedAt ?? null,
    createdAt: api.createdAt,
    startDate: api.startDate,
    endDate: api.endDate,
    teams: api.teams ?? [],
    participatingTeams: [],
    totalMatches: api.totalMatches ?? 0,
    approvedTeams: api.approvedTeams ?? 0,
  };
}

function mapTournamentDetailApiToTournament(api: TournamentDetailWithParticipatingTeamsApi): Tournament {
  const participatingTeams = (api.participatingTeams ?? []).map(mapParticipatingTeam);

  return {
    ...mapApiTournamentToTournament(api),
    participatingTeams,
    teams: participatingTeams.map((team) => team.name),
  };
}

function mapMatchStatus(status: string | undefined): MatchStatus {
  const normalized = status?.trim().toUpperCase().replace(/\s+/g, "_");

  if (normalized === "FINISHED" || normalized === "COMPLETED") return "Finished";
  if (normalized === "CANCELLED" || normalized === "CANCELED") return "Cancelled";
  if (normalized === "POSTPONED" || normalized === "DELAYED") return "Scheduled";
  if (normalized === "SCHEDULED" || normalized === "CREATED") return "Scheduled";

  if (
    status === "Scheduled" ||
    status === "Finished" ||
    status === "Cancelled"
  ) {
    return status;
  }

  return "Scheduled";
}

function mapApiRegistrationStatus(status: ApiRegistrationStatus | null): RegistrationStatus {
  if (status === "APPROVED") return "Approved";
  if (status === "REJECTED") return "Rejected";
  return "Pending";
}

function mapApiMatchToOrganizerMatch(
  api: OrganizerDashboardMatchApi,
  fallbackTournamentId: string,
  mode: "upcoming" | "recent" = "upcoming",
): OrganizerMatch | null {
  if (!api.id) return null;

  const teamA = api.teamA ?? api.homeTeam ?? api.teamAName;
  const teamB = api.teamB ?? api.awayTeam ?? api.teamBName;
  const date = api.date ?? api.scheduledAt ?? api.matchDate ?? "";
  const location = api.location ?? api.venue ?? "—";
  const scoreA = api.scoreA ?? api.homeScore ?? api.teamAScore ?? undefined;
  const scoreB = api.scoreB ?? api.awayScore ?? api.teamBScore ?? undefined;

  if (!teamA || !teamB) {
    return null;
  }

  const status: MatchStatus = api.status
    ? mapMatchStatus(api.status)
    : mode === "recent"
      ? "Finished"
      : "Scheduled";

  return {
    id: api.id,
    tournamentId: api.tournamentId ?? fallbackTournamentId,
    teamA,
    teamB,
    date,
    location,
    status,
    scoreA,
    scoreB,
  };
}

function mapApiMatches(
  items: OrganizerDashboardMatchApi[] | undefined,
  tournamentId: string,
  mode: "upcoming" | "recent" = "upcoming",
): OrganizerMatch[] {
  if (!items?.length) return [];

  return items
    .map((item) => mapApiMatchToOrganizerMatch(item, tournamentId, mode))
    .filter((match): match is OrganizerMatch => match != null);
}

function mapTournamentDetailMatchToOrganizerMatch(
  item: TournamentDetailMatchApi,
  fallbackTournamentId: string,
): OrganizerMatch | null {
  if (!item.id) return null;

  const teamA = item.teamA?.name?.trim();
  const teamB = item.teamB?.name?.trim();

  if (!teamA || !teamB) {
    return null;
  }

  return {
    id: item.id,
    tournamentId: item.tournamentId ?? fallbackTournamentId,
    teamA,
    teamB,
    date: item.matchDate ?? "",
    location: item.location?.trim() || "—",
    status: mapMatchStatus(item.status ?? undefined),
    scoreA: item.teamAScore ?? undefined,
    scoreB: item.teamBScore ?? undefined,
    roundNumber: item.roundNumber ?? null,
  };
}

function mapTournamentDetailMatches(
  items: readonly TournamentDetailMatchApi[] | undefined,
  tournamentId: string,
): OrganizerMatch[] {
  if (!items?.length) return [];

  return items
    .map((item) => mapTournamentDetailMatchToOrganizerMatch(item, tournamentId))
    .filter((match): match is OrganizerMatch => match != null);
}

export async function getOrganizerHome(): Promise<OrganizerHomeData> {
  const response = await getOrganizerDashboardHome();
  const activeTournament = response.activeTournament
    ? mapApiTournamentToTournament(response.activeTournament)
    : null;

  return {
    organizer: response.organizer,
    tournaments: response.tournaments.map(mapApiTournamentToTournament),
    activeTournament,
    upcomingMatches: mapApiMatches(
      response.activeTournament?.upcomingMatches,
      activeTournament?.id ?? "",
      "upcoming",
    ),
    recentMatches: mapApiMatches(
      response.activeTournament?.recentMatches,
      activeTournament?.id ?? "",
      "recent",
    ),
  };
}

export async function getOrganizerTournamentsList(): Promise<readonly Tournament[]> {
  const response = await httpClient.get<OrganizerDashboardTournamentApi[]>(
    "/competition-organizers/me/tournaments",
  );
  return response.data.map(mapApiTournamentToTournament);
}

export function getOrganizerMatches(): readonly OrganizerMatch[] {
  return matches.slice();
}

function buildOrganizerTournamentData(
  tournament: Tournament,
  sourceMatches?: readonly OrganizerMatch[],
): OrganizerTournamentData {
  const matchesFromSource =
    sourceMatches ?? matches.filter((match) => match.tournamentId === tournament.id);
  return {
    tournament,
    matches: matchesFromSource,
  };
}

export function getOrganizerTournament(
  tournamentId: string,
  tournamentOverride?: Tournament,
): OrganizerTournamentData | null {
  const tournament =
    tournamentOverride ?? tournaments.find((item) => item.id === tournamentId) ?? null;

  if (!tournament) {
    return null;
  }

  return buildOrganizerTournamentData(tournament);
}

export async function fetchOrganizerTournamentById(
  tournamentId: string,
): Promise<OrganizerTournamentData | null> {
  try {
    const response = await httpClient.get<TournamentDetailWithParticipatingTeamsApi>(
      `/tournaments/${tournamentId}`,
    );
    const tournament = mapTournamentDetailApiToTournament(response.data);
    const payloadMatches = mapTournamentDetailMatches(response.data.matches, tournamentId);
    return buildOrganizerTournamentData(
      tournament,
      payloadMatches.length > 0 ? payloadMatches : undefined,
    );
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null;
    }
    throw error;
  }
}

export async function fetchOrganizerTournamentRegistrations(
  tournamentId: string,
): Promise<readonly TeamRegistration[]> {
  const response = await httpClient.get<OrganizerTournamentRegistrationDto[]>(
    `/team-registrations/organizer/tournaments/${tournamentId}/registrations`,
  );

  return response.data.map((registration) => ({
    id: registration.id,
    tournamentId,
    teamName: registration.team.name,
    coachName: registration.team.coach.name,
    city: "—",
    state: "—",
    requestedAt: new Date().toISOString(),
    status: mapApiRegistrationStatus(registration.status),
  }));
}

export async function approveOrganizerRegistration(
  registrationId: string,
): Promise<TeamRegistrationDetailDto> {
  const response = await httpClient.post<TeamRegistrationDetailDto>(
    `/team-registrations/organizer/registrations/${registrationId}/approve`,
  );

  return response.data;
}

export async function rejectOrganizerRegistration(
  registrationId: string,
): Promise<TeamRegistrationDetailDto> {
  const response = await httpClient.post<TeamRegistrationDetailDto>(
    `/team-registrations/organizer/registrations/${registrationId}/reject`,
  );

  return response.data;
}

export async function startOrganizerTournament(tournamentId: string): Promise<Tournament> {
  const response = await httpClient.post<TournamentDetailWithParticipatingTeamsApi>(
    `/competition-organizers/me/tournaments/${tournamentId}/start`,
  );
  return mapTournamentDetailApiToTournament(response.data);
}

export async function finishOrganizerTournament(
  tournamentId: string,
  bestPlayerId: string,
  championTeamId?: string,
): Promise<Tournament> {
  const response = await httpClient.post<TournamentDetailWithParticipatingTeamsApi>(
    `/competition-organizers/me/tournaments/${tournamentId}/finish`,
    {
      bestPlayerId,
      ...(championTeamId ? { championTeamId } : {}),
    },
  );
  return mapTournamentDetailApiToTournament(response.data);
}

export async function cancelOrganizerTournament(tournamentId: string): Promise<Tournament> {
  const response = await httpClient.post<TournamentDetailWithParticipatingTeamsApi>(
    `/competition-organizers/me/tournaments/${tournamentId}/cancel`,
  );
  return mapTournamentDetailApiToTournament(response.data);
}

export async function cancelOrganizerMatch(matchId: string): Promise<void> {
  await httpClient.post(`/matches/organizer/${matchId}/cancel`);
}

function toIsoDateTime(value: string, fieldName: string): string {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    throw new Error(`Data inválida para ${fieldName}.`);
  }
  return parsed.toISOString();
}

function mapCreateInputToRequest(input: CreateTournamentInput): CreateTournamentRequestDto {
  return {
    name: input.name.trim(),
    description: input.description.trim(),
    city: input.city.trim(),
    state: input.state.trim().toUpperCase(),
    startDate: toIsoDateTime(input.startDate, "data de início"),
    endDate: toIsoDateTime(input.endDate, "data de fim"),
    type: input.type ?? "LEAGUE",
    leagueFormat: input.leagueFormat ?? "SINGLE_LEG",
  };
}

function mapCreateResponseToTournament(
  response: CreateTournamentResponseDto,
  payload: CreateTournamentRequestDto,
): Tournament {
  const nowDate = new Date().toISOString().slice(0, 10);
  return {
    id: response.id,
    name: response.name?.trim() || payload.name,
    description: response.description?.trim() || payload.description,
    city: response.city?.trim() || payload.city,
    state: response.state?.trim().toUpperCase() || payload.state,
    status: mapTournamentStatus(response.status),
    type: mapTournamentType(response.type),
    leagueFormat: mapLeagueFormat(response.leagueFormat),
    createdAt: response.createdAt ?? nowDate,
    startDate: response.startDate ?? payload.startDate,
    endDate: response.endDate ?? payload.endDate,
    teams: response.teams ?? [],
    participatingTeams: [],
    totalMatches: 0,
    approvedTeams: 0,
  };
}

export async function createOrganizerTournament(input: CreateTournamentInput): Promise<Tournament> {
  const payload = mapCreateInputToRequest(input);
  const response = await httpClient.post<CreateTournamentResponseDto>("/tournaments", payload);
  return mapCreateResponseToTournament(response.data, payload);
}

type MatchDetailDto = {
  readonly id: string;
  readonly tournamentId: string;
  readonly teamAId: string;
  readonly teamBId: string;
  readonly matchDate: string | null;
  readonly location: string | null;
  readonly teamAScore: number | null;
  readonly teamBScore: number | null;
  readonly status: string | null;
  readonly roundNumber?: number | null;
};

type ScheduleMatchRequestDto = {
  readonly teamAId: string;
  readonly teamBId: string;
  readonly matchDate?: string;
  readonly location?: string;
};

type FinalizationContextPlayerDto = {
  readonly id: string;
  readonly name: string;
  readonly username: string | null;
  readonly position?: string | null;
  readonly shirtNumber?: number | null;
};

type FinalizationContextTeamDto = {
  readonly id: string;
  readonly name: string;
  readonly coach: {
    readonly id: string;
    readonly name: string;
  };
  readonly players: readonly FinalizationContextPlayerDto[];
};

type FinalizationContextMatchDto = {
  readonly id: string;
  readonly tournamentId: string;
  readonly teamAId: string;
  readonly teamBId: string;
  readonly matchDate: string | null;
  readonly location: string | null;
  readonly teamAScore: number | null;
  readonly teamBScore: number | null;
  readonly status: string | null;
};

type MatchFinalizationContextEventDto = {
  readonly id: string;
  readonly type: OrganizerMatchEventType;
  readonly teamId: string;
  readonly playerId: string;
  readonly playerName: string;
  readonly minute: number;
  readonly relatedPlayerId: string | null;
  readonly relatedPlayerName: string | null;
};

type MatchFinalizationContextDto = {
  readonly match: FinalizationContextMatchDto;
  readonly teamA: FinalizationContextTeamDto;
  readonly teamB: FinalizationContextTeamDto;
  readonly events: readonly MatchFinalizationContextEventDto[];
  readonly playerStats: readonly FinalizeOrganizerMatchPlayerStatInput[] | null;
};

function resolveTeamName(
  teamId: string,
  participatingTeams: readonly ParticipatingTeam[],
): string {
  return participatingTeams.find((team) => team.id === teamId)?.name ?? "—";
}

function mapMatchDetailToOrganizerMatch(
  api: MatchDetailDto,
  participatingTeams: readonly ParticipatingTeam[],
): OrganizerMatch {
  return {
    id: api.id,
    tournamentId: api.tournamentId,
    teamA: resolveTeamName(api.teamAId, participatingTeams),
    teamB: resolveTeamName(api.teamBId, participatingTeams),
    date: api.matchDate ?? "",
    location: api.location ?? "",
    status: mapMatchStatus(api.status ?? undefined),
    scoreA: api.teamAScore ?? undefined,
    scoreB: api.teamBScore ?? undefined,
    roundNumber: api.roundNumber ?? null,
  };
}

function mapFinalizationPlayer(
  player: FinalizationContextPlayerDto,
  index: number,
): OrganizerRosterPlayer {
  const mappedPosition = parseFutsalPosition(player.position ?? "");
  return {
    id: player.id,
    name: player.name,
    position: mappedPosition ?? "Fixo",
    number: player.shirtNumber ?? index + 1,
  };
}

function mapFinalizationContextMatch(match: FinalizationContextMatchDto, teamAName: string, teamBName: string): OrganizerMatch {
  return {
    id: match.id,
    tournamentId: match.tournamentId,
    teamA: teamAName,
    teamB: teamBName,
    date: match.matchDate ?? "",
    location: match.location ?? "",
    status: mapMatchStatus(match.status ?? undefined),
    scoreA: match.teamAScore ?? undefined,
    scoreB: match.teamBScore ?? undefined,
  };
}

export async function fetchOrganizerMatchFinalizationContext(
  matchId: string,
): Promise<OrganizerMatchFinalizationContext> {
  const response = await httpClient.get<MatchFinalizationContextDto>(
    `/matches/organizer/${matchId}/finalization-context`,
  );

  const teamAPlayers = response.data.teamA.players.map(mapFinalizationPlayer);
  const teamBPlayers = response.data.teamB.players.map(mapFinalizationPlayer);

  return {
    match: mapFinalizationContextMatch(
      response.data.match,
      response.data.teamA.name,
      response.data.teamB.name,
    ),
    teamA: {
      id: response.data.teamA.id,
      name: response.data.teamA.name,
      coach: response.data.teamA.coach,
      players: teamAPlayers,
    },
    teamB: {
      id: response.data.teamB.id,
      name: response.data.teamB.name,
      coach: response.data.teamB.coach,
      players: teamBPlayers,
    },
    events: (response.data.events ?? []).map(mapFinalizationContextEvent),
    playerStats: response.data.playerStats ?? null,
  };
}

export async function scheduleOrganizerMatch(
  input: ScheduleOrganizerMatchInput,
): Promise<OrganizerMatch> {
  const { tournamentId, teamAId, teamBId, matchDate, location, participatingTeams } = input;

  const trimmedLocation = location?.trim();
  const body: ScheduleMatchRequestDto = {
    teamAId,
    teamBId,
    ...(matchDate ? { matchDate } : {}),
    ...(trimmedLocation ? { location: trimmedLocation } : {}),
  };

  const response = await httpClient.post<MatchDetailDto>(
    `/matches/organizer/tournaments/${tournamentId}/schedule`,
    body,
  );

  return mapMatchDetailToOrganizerMatch(response.data, participatingTeams);
}

type UpdateMatchScheduleRequestDto = {
  readonly matchDate?: string;
  readonly location?: string;
};

export async function updateOrganizerMatchSchedule(
  input: UpdateOrganizerMatchScheduleInput,
): Promise<OrganizerMatch> {
  const trimmedLocation = input.location?.trim();
  const body: UpdateMatchScheduleRequestDto = {
    ...(input.matchDate ? { matchDate: input.matchDate } : {}),
    ...(trimmedLocation ? { location: trimmedLocation } : {}),
  };
  const response = await httpClient.patch<MatchDetailDto>(
    `/matches/organizer/${input.matchId}/schedule`,
    body,
  );
  const tournament = await fetchOrganizerTournamentById(input.tournamentId);
  return mapMatchDetailToOrganizerMatch(
    response.data,
    tournament?.tournament.participatingTeams ?? [],
  );
}

export async function fetchOrganizerTournamentStandings(
  tournamentId: string,
): Promise<readonly TournamentStandingRow[]> {
  const response = await httpClient.get<readonly TournamentStandingRow[]>(
    `/tournaments/${tournamentId}/standings`,
  );
  return response.data;
}

type LegacyCreateMatchInput = Omit<OrganizerMatch, "id" | "status"> & {
  readonly status?: MatchStatus;
};

export function createOrganizerMatch(input: LegacyCreateMatchInput): OrganizerMatch {
  const match: OrganizerMatch = {
    id: `om-${Date.now()}`,
    status: input.status ?? "Scheduled",
    ...input,
  };

  matches = [match, ...matches];
  return match;
}

export function updateOrganizerMatchStatus(
  matchId: string,
  status: MatchStatus,
): OrganizerMatch | null {
  let updatedMatch: OrganizerMatch | null = null;

  matches = matches.map((match) => {
    if (match.id !== matchId) {
      return match;
    }

    updatedMatch = { ...match, status };
    return updatedMatch;
  });

  return updatedMatch;
}

export function updateOrganizerMatchResult(
  matchId: string,
  scoreA: number,
  scoreB: number,
  status?: MatchStatus,
): OrganizerMatch | null {
  let updatedMatch: OrganizerMatch | null = null;

  matches = matches.map((match) => {
    if (match.id !== matchId) {
      return match;
    }

    updatedMatch = {
      ...match,
      scoreA,
      scoreB,
      ...(status ? { status } : {}),
    };
    return updatedMatch;
  });

  return updatedMatch;
}

function emptyPlayerStats(played = true): OrganizerPlayerStats {
  return { played, goals: 0, assists: 0, yellow: 0, red: 0 };
}

export function getOrganizerMatchStatisticsDraft(
  matchId: string,
  rosterAIds: readonly string[],
  rosterBIds: readonly string[],
): OrganizerMatchStatisticsDraft {
  const existing = matchStatisticsDrafts.get(matchId);
  if (existing) {
    return {
      ...existing,
      events: existing.events ?? [],
    };
  }

  const draft: OrganizerMatchStatisticsDraft = {
    scoreA: 0,
    scoreB: 0,
    events: [],
    statsA: Object.fromEntries(rosterAIds.map((playerId) => [playerId, emptyPlayerStats()])),
    statsB: Object.fromEntries(rosterBIds.map((playerId) => [playerId, emptyPlayerStats()])),
    mvp: null,
    finalized: false,
  };
  matchStatisticsDrafts.set(matchId, draft);
  return draft;
}

export function saveOrganizerMatchStatisticsDraft(
  matchId: string,
  draft: OrganizerMatchStatisticsDraft,
): OrganizerMatchStatisticsDraft {
  matchStatisticsDrafts.set(matchId, draft);
  return draft;
}

function mapPlayerStatToFinalizeInput(
  playerId: string,
  stats: OrganizerPlayerStats,
  isMvp: boolean,
): FinalizeOrganizerMatchPlayerStatInput {
  return {
    playerId,
    didPlay: stats.played,
    goals: stats.played ? stats.goals : 0,
    assists: stats.played ? stats.assists : 0,
    yellowCards: stats.played ? stats.yellow : 0,
    redCards: stats.played ? stats.red : 0,
    isMvp: stats.played && isMvp,
  };
}

export function mapDraftToFinalizePayload(
  draft: OrganizerMatchStatisticsDraft,
  rosterA: readonly OrganizerRosterPlayer[],
  rosterB: readonly OrganizerRosterPlayer[],
): FinalizeOrganizerMatchInput {
  const mvpPlayerId = draft.mvp?.playerId ?? null;

  const playerStats: FinalizeOrganizerMatchPlayerStatInput[] = [
    ...rosterA.map((player) =>
      mapPlayerStatToFinalizeInput(
        player.id,
        draft.statsA[player.id] ?? emptyPlayerStats(),
        mvpPlayerId === player.id,
      ),
    ),
    ...rosterB.map((player) =>
      mapPlayerStatToFinalizeInput(
        player.id,
        draft.statsB[player.id] ?? emptyPlayerStats(),
        mvpPlayerId === player.id,
      ),
    ),
  ];

  return {
    teamAScore: draft.scoreA,
    teamBScore: draft.scoreB,
    playerStats,
    events: mapOrganizerEventsToFinalizeInput(draft.events),
  };
}

function mapFinalizationContextEvent(
  event: MatchFinalizationContextEventDto,
): OrganizerMatchEvent {
  return {
    id: event.id,
    type: event.type,
    teamId: event.teamId,
    playerId: event.playerId,
    minute: event.minute,
    relatedPlayerId: event.relatedPlayerId,
  };
}

const ORGANIZER_FINALIZE_TIMEOUT_MS = 60_000;

async function postFinalizeOrganizerMatch(
  matchId: string,
  input: FinalizeOrganizerMatchInput,
): Promise<void> {
  await httpClient.post(`/matches/organizer/${matchId}/finalize`, input, {
    timeout: ORGANIZER_FINALIZE_TIMEOUT_MS,
  });
}

async function isOrganizerMatchFinalizedOnServer(matchId: string): Promise<boolean> {
  const context = await fetchOrganizerMatchFinalizationContext(matchId);
  return context.match.status === "Finished";
}

export async function finalizeOrganizerMatch(
  matchId: string,
  input: FinalizeOrganizerMatchInput,
): Promise<void> {
  try {
    await postFinalizeOrganizerMatch(matchId, input);
    return;
  } catch (error) {
    if (!isAmbiguousApiFailure(error)) {
      throw error;
    }
  }

  try {
    await postFinalizeOrganizerMatch(matchId, input);
    return;
  } catch (retryError) {
    if (!isAmbiguousApiFailure(retryError)) {
      throw retryError;
    }
  }

  const isFinalized = await isOrganizerMatchFinalizedOnServer(matchId);
  if (isFinalized) {
    return;
  }

  throw new ApiError(
    "Não foi possível confirmar a finalização da partida. Tente novamente.",
  );
}

export function getOrganizerRegistrationsByTournament(
  tournamentId: string,
): readonly TeamRegistration[] {
  return registrations.filter((registration) => registration.tournamentId === tournamentId);
}

export function updateOrganizerRegistrationStatus(
  registrationId: string,
  status: RegistrationStatus,
): TeamRegistration | null {
  let updatedRegistration: TeamRegistration | null = null;

  registrations = registrations.map((registration) => {
    if (registration.id !== registrationId) {
      return registration;
    }

    updatedRegistration = { ...registration, status };
    return updatedRegistration;
  });

  return updatedRegistration;
}
