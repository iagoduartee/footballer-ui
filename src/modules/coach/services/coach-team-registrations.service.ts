import { httpClient } from "@/core/api/httpClient";
import {
  mapRegistrationStatus,
  mapTournamentToChampionship,
} from "@/modules/coach/services/coach-tournament.mappers";
import type { Championship, RegistrationStatus } from "@/modules/coach/types/championship.types";

type ApiRegistrationStatus = "PENDING" | "APPROVED" | "REJECTED";

type TeamRegistrationDetailDto = {
  readonly id: string;
  readonly tournamentId: string;
  readonly teamId: string;
  readonly status: ApiRegistrationStatus | null;
};

type TeamRegistrationWithTournamentDetailDto = {
  readonly id: string;
  readonly status: ApiRegistrationStatus | null;
  readonly tournament: {
    readonly id: string;
    readonly name: string;
    readonly description: string;
    readonly city: string;
    readonly state: string;
    readonly startDate: string;
    readonly endDate: string;
    readonly organizerId: string;
    readonly status: string;
    readonly createdAt: string;
    readonly updatedAt: string;
  };
};

export type CoachRegistration = {
  readonly registrationId: string;
  readonly tournamentId: string;
  readonly status: RegistrationStatus;
  readonly championship: Championship;
};

export async function registerCoachTeamInTournament(tournamentId: string): Promise<TeamRegistrationDetailDto> {
  const response = await httpClient.post<TeamRegistrationDetailDto>(
    `/team-registrations/coach/tournaments/${tournamentId}/register`,
  );

  return response.data;
}

export async function getCoachTeamRegistrations(status?: ApiRegistrationStatus): Promise<readonly CoachRegistration[]> {
  const params = status ? { status } : undefined;
  const response = await httpClient.get<TeamRegistrationWithTournamentDetailDto[]>(
    "/team-registrations/coach/registrations",
    { params },
  );

  return response.data.map((registration) => ({
    registrationId: registration.id,
    tournamentId: registration.tournament.id,
    status: mapRegistrationStatus(registration.status),
    championship: mapTournamentToChampionship(registration.tournament),
  }));
}
