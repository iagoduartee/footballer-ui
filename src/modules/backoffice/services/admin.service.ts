import { httpClient } from "@/core/api/httpClient";
import type {
  AdminDashboardStats,
  AdminListQuery,
  AdminTournamentDetail,
  AdminTournamentListQuery,
  AdminUserDetail,
  PaginatedAdminTournaments,
  PaginatedAdminUsers,
  UpdateAdminTournamentInput,
  UpdateAdminUserInput,
} from "@/modules/backoffice/types/admin.types";

export async function getAdminDashboardStats(): Promise<AdminDashboardStats> {
  const response = await httpClient.get<AdminDashboardStats>("/admin/dashboard/stats");
  return response.data;
}

export async function listAdminUsers(query: AdminListQuery): Promise<PaginatedAdminUsers> {
  const response = await httpClient.get<PaginatedAdminUsers>("/admin/users", { params: query });
  return response.data;
}

export async function getAdminUserDetail(userId: string): Promise<AdminUserDetail> {
  const response = await httpClient.get<AdminUserDetail>(`/admin/users/${userId}`);
  return response.data;
}

export async function listAdminTournaments(
  query: AdminTournamentListQuery,
): Promise<PaginatedAdminTournaments> {
  const response = await httpClient.get<PaginatedAdminTournaments>("/admin/tournaments", {
    params: query,
  });
  return response.data;
}

export async function getAdminTournamentDetail(
  tournamentId: string,
): Promise<AdminTournamentDetail> {
  const response = await httpClient.get<AdminTournamentDetail>(
    `/admin/tournaments/${tournamentId}`,
  );
  return response.data;
}

export async function updateAdminUser(
  userId: string,
  input: UpdateAdminUserInput,
): Promise<AdminUserDetail["user"]> {
  const response = await httpClient.patch<AdminUserDetail["user"]>(
    `/admin/users/${userId}`,
    input,
  );
  return response.data;
}

export async function banAdminUser(
  userId: string,
): Promise<AdminUserDetail["user"]> {
  const response = await httpClient.post<AdminUserDetail["user"]>(
    `/admin/users/${userId}/ban`,
  );
  return response.data;
}

export async function unbanAdminUser(
  userId: string,
): Promise<AdminUserDetail["user"]> {
  const response = await httpClient.post<AdminUserDetail["user"]>(
    `/admin/users/${userId}/unban`,
  );
  return response.data;
}

export async function resetAdminUserPassword(
  userId: string,
  password: string,
): Promise<AdminUserDetail["user"]> {
  const response = await httpClient.post<AdminUserDetail["user"]>(
    `/admin/users/${userId}/reset-password`,
    { password },
  );
  return response.data;
}

export async function updateAdminTournament(
  tournamentId: string,
  input: UpdateAdminTournamentInput,
): Promise<AdminTournamentDetail> {
  const response = await httpClient.patch<AdminTournamentDetail>(
    `/admin/tournaments/${tournamentId}`,
    input,
  );
  return response.data;
}

export async function cancelAdminTournament(
  tournamentId: string,
): Promise<AdminTournamentDetail> {
  const response = await httpClient.post<AdminTournamentDetail>(
    `/admin/tournaments/${tournamentId}/cancel`,
  );
  return response.data;
}
