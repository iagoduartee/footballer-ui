import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Calendar, Trophy, Mail } from "lucide-react";
import { currentPlayer, currentTeam } from "@/lib/mock-data";
import { TeamCrest } from "@/components/TeamCrest";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: `${currentPlayer.name} — Profile` },
      { name: "description", content: `${currentPlayer.name} player profile.` },
    ],
  }),
  component: ProfilePage,
});

function StatBlock({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border border-border bg-card p-3 text-center">
      <div className="font-display text-2xl font-bold">{value}</div>
      <div className="mt-0.5 text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
    </div>
  );
}

function ProfilePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="pitch-stripes h-24 w-full opacity-60" />
        <div className="flex flex-wrap items-end gap-4 px-5 pb-5">
          <div className="-mt-12 flex h-24 w-24 items-center justify-center rounded-full border-4 border-card bg-accent font-display text-3xl font-bold">
            JS
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-3xl font-bold">{currentPlayer.name}</h1>
            <p className="text-sm text-muted-foreground">{currentPlayer.handle}</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Trophy className="h-3.5 w-3.5" /> {currentPlayer.position}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> {currentPlayer.nationality}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" /> {currentPlayer.age} yrs
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" /> Available for offers
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatBlock label="Apps" value={28} />
        <StatBlock label="Goals" value={6} />
        <StatBlock label="Assists" value={11} />
        <StatBlock label="Rating" value="7.4" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="rounded-xl border border-border bg-card p-5">
          <h2 className="font-display text-lg font-semibold uppercase tracking-wider">Current Club</h2>
          <div className="mt-3 flex items-center gap-3">
            <TeamCrest short={currentTeam.shortName} size="lg" />
            <div>
              <div className="font-display text-xl font-semibold">{currentTeam.name}</div>
              <div className="text-sm text-muted-foreground">{currentTeam.league}</div>
              <div className="mt-1 inline-flex items-center rounded-md bg-primary/15 px-2 py-0.5 text-xs font-medium text-primary">
                {currentTeam.role}
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-5">
          <h2 className="font-display text-lg font-semibold uppercase tracking-wider">About</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Box-to-box midfielder with a sharp eye for the final pass. Comfortable in possession,
            tactically disciplined, and a reliable presence in high-pressure fixtures.
          </p>
        </section>
      </div>
    </div>
  );
}
