import { Building2, ClipboardList, Trophy } from "lucide-react";
import { MockValue } from "@/modules/organizer/components/MockValue";
import { useOrganizerProfile } from "@/modules/organizer/hooks/useOrganizerProfile";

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
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="pitch-stripes h-24 w-full opacity-60" />
        <div className="flex flex-wrap items-end gap-4 px-5 pb-5">
          <div className="-mt-12 flex h-24 w-24 items-center justify-center rounded-full border-4 border-card bg-accent font-display text-3xl font-bold">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-3xl font-bold">{organizer.name}</h1>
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
                {stats.tournamentsCount} tournaments
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ClipboardList className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
                <MockValue>{stats.matchesCount} matches organized</MockValue>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatBlock label="Tournaments" value={stats.tournamentsCount} />
        <StatBlock label="Active" value={stats.activeCount} />
        <StatBlock label="Finished" value={stats.finishedCount} />
        <StatBlock label="Matches" value={stats.matchesCount} isMock />
      </div>

      <section className="mt-6 rounded-xl border border-border bg-card p-5">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          About
        </h2>
        <p className="mt-3 text-sm leading-relaxed">
          <MockValue>
            Tournament operator at {organizer.organization}. Coordinates fixtures, venues, and
            competition rules across the Pitch11 network. Focused on operational excellence and
            clean execution of match-day logistics.
          </MockValue>
        </p>
      </section>
    </div>
  );
}
