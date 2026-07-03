import { Link } from "react-router-dom";
import { Activity, Trophy, Users } from "lucide-react";
import { BackofficeLoadingState } from "@/modules/backoffice/components/BackofficeLoadingState";
import { BackofficeStatCard } from "@/modules/backoffice/components/BackofficeStatCard";
import { useAdminDashboardStatsQuery } from "@/modules/backoffice/queries/useAdminDashboardStatsQuery";
import { FeedbackBox } from "@/shared/components/FeedbackBox";

export function BackofficeDashboardPage() {
  const { data, isLoading, error } = useAdminDashboardStatsQuery();

  return (
    <div>
      <div className="mb-6">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">Operações</p>
        <h1 className="font-display text-3xl font-bold">Painel administrativo</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Visão geral da plataforma Footballer+.
        </p>
      </div>

      {isLoading && <BackofficeLoadingState />}
      {error && (
        <FeedbackBox
          variant="error"
          title="Não foi possível carregar o painel"
          description={error instanceof Error ? error.message : String(error)}
        />
      )}

      {data && (
        <div className="grid gap-4 md:grid-cols-3">
          <BackofficeStatCard label="Usuários" value={data.totalUsers} icon={Users} />
          <BackofficeStatCard
            label="Campeonatos"
            value={data.totalTournaments}
            icon={Trophy}
          />
          <BackofficeStatCard
            label="Campeonatos ativos"
            value={data.activeTournaments}
            icon={Activity}
          />
        </div>
      )}

      <div className="mt-8 rounded-xl border border-border bg-card p-5">
        <h2 className="font-display text-lg font-semibold">Acesso rápido</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Consulte usuários e campeonatos em toda a plataforma.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            to="/backoffice/usuarios"
            className="rounded-md border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
          >
            Ver usuários
          </Link>
          <Link
            to="/backoffice/campeonatos"
            className="rounded-md border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
          >
            Ver campeonatos
          </Link>
        </div>
      </div>
    </div>
  );
}
