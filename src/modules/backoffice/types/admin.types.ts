import type { BackendUserRole } from "@/core/auth/types";
import type { TournamentStatus } from "@/modules/organizer/types/organizer.types";

export type AdminDashboardStats = {
  totalUsers: number;
  totalTournaments: number;
  activeTournaments: number;
};

export type AdminUserListItem = {
  id: string;
  name: string;
  email: string;
  username: string | null;
  defaultRole: BackendUserRole | null;
  isBanned: boolean;
  createdAt: string | null;
};

export type PaginatedAdminUsers = {
  items: AdminUserListItem[];
  total: number;
  page: number;
  limit: number;
};

export type AdminUserDetail = {
  user: {
    id: string;
    name: string;
    email: string;
    username: string | null;
    defaultRole: BackendUserRole | null;
    birthdate: string;
    createdAt: string | null;
    city: string | null;
    state: string | null;
    about: string | null;
    isBanned: boolean;
  };
  profiles: {
    player: { id: string } | null;
    coach: { id: string; licenseLevel: string; isAvailableForOffers: boolean } | null;
    competitionOrganizer: { id: string; name: string } | null;
  };
};

export type AdminTournamentListItem = {
  id: string;
  name: string;
  city: string;
  state: string;
  status: string;
  organizerId: string;
  organizerName: string;
  createdAt: string;
};

export type PaginatedAdminTournaments = {
  items: AdminTournamentListItem[];
  total: number;
  page: number;
  limit: number;
};

export type AdminTournamentDetail = {
  id: string;
  name: string;
  description: string;
  city: string;
  state: string;
  startDate: string;
  endDate: string;
  organizerId: string;
  organizerName: string;
  status: string;
  type: string;
  leagueFormat: string;
  championTeamId: string | null;
  championTeamName: string | null;
  startedAt: string | null;
  finishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type AdminListQuery = {
  page?: number;
  limit?: number;
  q?: string;
};

export type AdminTournamentListQuery = AdminListQuery & {
  status?: string;
};

export type BackendTournamentStatus = "UPCOMING" | "IN_PROGRESS" | "FINISHED" | "CANCELED";

export const BACKEND_TOURNAMENT_STATUS_OPTIONS: readonly {
  value: BackendTournamentStatus;
  label: string;
  uiStatus: TournamentStatus;
}[] = [
  { value: "UPCOMING", label: "Em breve", uiStatus: "Upcoming" },
  { value: "IN_PROGRESS", label: "Em andamento", uiStatus: "In Progress" },
  { value: "FINISHED", label: "Finalizado", uiStatus: "Finished" },
  { value: "CANCELED", label: "Cancelado", uiStatus: "Canceled" },
] as const;

export type UpdateAdminUserInput = {
  name?: string;
  email?: string;
  username?: string | null;
  defaultRole?: BackendUserRole | null;
  birthdate?: string;
  city?: string | null;
  state?: string | null;
  about?: string | null;
};

export type UpdateAdminTournamentInput = {
  name?: string;
  description?: string;
  city?: string;
  state?: string;
  startDate?: string;
  endDate?: string;
};

export const ADMIN_USER_ROLE_OPTIONS: readonly {
  value: BackendUserRole;
  label: string;
}[] = [
  { value: "PLAYER", label: "Jogador" },
  { value: "COACH", label: "Técnico" },
  { value: "COMPETITION_ORGANIZER", label: "Organizador" },
  { value: "PLATFORM_ADMIN", label: "Administrador" },
] as const;
