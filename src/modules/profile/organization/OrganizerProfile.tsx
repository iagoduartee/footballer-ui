import { Building2, ClipboardList, Trophy } from "lucide-react";
import { MockValue } from "@/modules/organizer/components/MockValue";
import { useOrganizerProfile } from "@/modules/organizer/hooks/useOrganizerProfile";
import { ProfileEntityBanner } from "@/shared/components/profile-entity-banner";

type StatBlockProps = {
  readonly label: string;
  readonly value: string | number;
  readonly isMock?: boolean;
};

function StatBlock({ label, value, isMock = false }: StatBlockProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-3 text-center">
      <div className="font-display text-2xl font-bold tabular-nums">
        {isMock ? <MockValue>{value}</MockValue> : value}
      </div>
      <div className="mt-0.5 text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

export function OrganizerProfile() {
  const { organizer, stats, isLoading, error } = useOrganizerProfile();

  if (isLoading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
          Carregando perfil...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
          {error}
        </div>
      </div>
    );
  }

  const initials = organizer.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className="mx-auto min-w-0 max-w-5xl overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8">
      <ProfileEntityBanner
        cover={<div className="pitch-stripes h-20 w-full opacity-60 sm:h-24" />}
        avatar={
          <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-card bg-accent font-display text-2xl font-bold sm:h-24 sm:w-24 sm:text-3xl">
            {initials}
          </div>
        }
        info={
          <>
            <h1 className="font-display text-2xl font-bold sm:text-3xl">{organizer.name}</h1>
            <p className="text-sm">
              <MockValue>{organizer.role}</MockValue>
            </p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
                <MockValue>{organizer.organization}</MockValue>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Trophy className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
                {stats.tournamentsCount} campeonatos
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ClipboardList className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
                <MockValue>{stats.matchesCount} partidas organizadas</MockValue>
              </span>
            </div>
          </>
        }
      />

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatBlock label="Campeonatos" value={stats.tournamentsCount} />
        <StatBlock label="Ativos" value={stats.activeCount} />
        <StatBlock label="Finalizados" value={stats.finishedCount} />
        <StatBlock label="Partidas" value={stats.matchesCount} isMock />
      </div>

      <section className="mt-6 rounded-xl border border-border bg-card p-5">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Sobre
        </h2>
        <p className="mt-3 text-sm leading-relaxed">
          <MockValue>
            Operador de campeonatos na {organizer.organization}. Coordena calendários, locais e
            regras de competição na rede Pitch11. Focado em excelência operacional e execução
            limpa da logística de dia de jogo.
          </MockValue>
        </p>
      </section>
    </div>
  );
}
