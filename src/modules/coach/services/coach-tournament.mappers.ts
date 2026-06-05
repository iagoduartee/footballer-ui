import type { Championship, ChampionshipStatus, RegistrationStatus } from "@/modules/coach/types/championship.types";

type TournamentLikeDto = {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly city: string;
  readonly state: string;
  readonly status: string;
  readonly startDate: string;
  readonly endDate: string;
  readonly organizerName?: string | null;
  readonly organizer?: { readonly name?: string | null } | null;
  readonly registeredTeams?: number | null;
  readonly maxTeams?: number | null;
};

export function mapTournamentStatus(status: string): ChampionshipStatus {
  const normalized = status.trim().toUpperCase().replace(/\s+/g, "_");

  if (normalized === "IN_PROGRESS" || normalized === "LIVE") return "In Progress";
  if (normalized === "FINISHED" || normalized === "COMPLETED") return "Finished";
  return "Upcoming";
}

export function mapRegistrationStatus(status: string | null | undefined): RegistrationStatus {
  const normalized = status?.trim().toUpperCase();

  if (normalized === "APPROVED") return "Approved";
  if (normalized === "REJECTED") return "Rejected";
  return "Pending Approval";
}

export function mapTournamentToChampionship(dto: TournamentLikeDto): Championship {
  return {
    id: dto.id,
    name: dto.name,
    organizer: dto.organizerName?.trim() || dto.organizer?.name?.trim() || "Organizador",
    description: dto.description,
    city: dto.city,
    state: dto.state.toUpperCase(),
    status: mapTournamentStatus(dto.status),
    startDate: dto.startDate,
    endDate: dto.endDate,
    registeredTeams: dto.registeredTeams ?? 0,
    maxTeams: dto.maxTeams ?? 0,
    upcomingMatches: [],
  };
}
