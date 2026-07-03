import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Trophy } from "lucide-react";
import { TournamentStatusBadge } from "@/modules/organizer/components/OrganizerStatusBadges";
import { BackofficeLoadingState } from "@/modules/backoffice/components/BackofficeLoadingState";
import { BackofficePagination } from "@/modules/backoffice/components/BackofficePagination";
import { useAdminTournamentsQuery } from "@/modules/backoffice/queries/useAdminTournamentsQuery";
import { BACKEND_TOURNAMENT_STATUS_OPTIONS } from "@/modules/backoffice/types/admin.types";
import { mapBackendTournamentStatus } from "@/modules/backoffice/utils/admin-labels";
import { FeedbackBox } from "@/shared/components/FeedbackBox";
import { formatMatchDate } from "@/shared/utils";

const PAGE_SIZE = 20;

export function BackofficeTournamentsPage() {
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined);

  const { data, isLoading, error } = useAdminTournamentsQuery({
    page,
    limit: PAGE_SIZE,
    status: statusFilter,
  });

  useEffect(() => {
    setPage(1);
  }, [statusFilter]);

  return (
    <div>
      <div className="mb-6">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">Plataforma</p>
        <h1 className="font-display text-3xl font-bold">Campeonatos</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Todos os campeonatos cadastrados na plataforma.
        </p>
      </div>

      <div className="mb-4">
        <label htmlFor="status-filter" className="mb-1 block text-sm font-medium">
          Filtrar por status
        </label>
        <select
          id="status-filter"
          value={statusFilter ?? ""}
          onChange={(event) => setStatusFilter(event.target.value || undefined)}
          className="h-10 rounded-md border border-border bg-background px-3 text-sm"
        >
          <option value="">Todos</option>
          {BACKEND_TOURNAMENT_STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {isLoading && <BackofficeLoadingState />}
      {error && (
        <FeedbackBox
          variant="error"
          title="Não foi possível carregar os campeonatos"
          description={error instanceof Error ? error.message : String(error)}
        />
      )}

      {data && (
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          {data.items.length === 0 ? (
            <p className="px-4 py-10 text-center text-sm text-muted-foreground">
              Nenhum campeonato encontrado.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2.5 text-left font-medium">Campeonato</th>
                    <th className="px-3 py-2.5 text-left font-medium">Status</th>
                    <th className="px-3 py-2.5 text-left font-medium">Organizador</th>
                    <th className="hidden px-3 py-2.5 text-left font-medium lg:table-cell">Local</th>
                    <th className="hidden px-3 py-2.5 text-left font-medium md:table-cell">Criado em</th>
                    <th className="px-3 py-2.5 text-right font-medium">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {data.items.map((tournament) => (
                    <tr key={tournament.id} className="transition-colors hover:bg-accent/40">
                      <td className="px-3 py-3 font-medium">
                        <div className="flex items-center gap-2">
                          <Trophy className="h-4 w-4 text-muted-foreground" aria-hidden />
                          {tournament.name}
                        </div>
                      </td>
                      <td className="px-3 py-3">
                        <TournamentStatusBadge
                          status={mapBackendTournamentStatus(tournament.status)}
                        />
                      </td>
                      <td className="px-3 py-3">{tournament.organizerName}</td>
                      <td className="hidden px-3 py-3 lg:table-cell">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <MapPin className="h-3.5 w-3.5" aria-hidden />
                          {tournament.city}, {tournament.state}
                        </div>
                      </td>
                      <td className="hidden px-3 py-3 md:table-cell">
                        {formatMatchDate(tournament.createdAt)}
                      </td>
                      <td className="px-3 py-3 text-right">
                        <Link
                          to={`/backoffice/campeonatos/${tournament.id}`}
                          className="text-sm font-medium text-primary hover:underline"
                        >
                          Ver detalhe
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <BackofficePagination
            page={data.page}
            limit={data.limit}
            total={data.total}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
