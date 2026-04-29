import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Calendar, Trophy, Mail } from "lucide-react";
import { currentPlayer, currentTeam, recentMatches } from "@/lib/mock-data";
import { TeamCrest } from "@/components/TeamCrest";
import { MatchHistoryTable } from "@/components/MatchHistoryTable";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: `${currentPlayer.name} — Profile` },
      { name: "description", content: `${currentPlayer.name} player profile, stats and match history.` },
    ],
  }),
  component: ProfilePage,
});

function StatBlock({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border border-border bg-card p-3 text-center">
      <div className="font-display text-2xl font-bold tabular-nums">{value}</div>
      <div className="mt-0.5 text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

function ProfilePage() {
  const matchesPlayed = recentMatches.length;
  const goals = recentMatches.reduce((s, m) => s + m.goals, 0);
  const assists = recentMatches.reduce((s, m) => s + m.assists, 0);
  const avgRating = (
    recentMatches.reduce((s, m) => s + m.rating, 0) / recentMatches.length
  ).toFixed(1);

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

      {/* Career stats */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatBlock label="Matches Played" value={matchesPlayed} />
        <StatBlock label="Goals" value={goals} />
        <StatBlock label="Assists" value={assists} />
        <StatBlock label="Avg Rating" value={avgRating} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <section className="rounded-xl border border-border bg-card p-5 lg:col-span-1">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Current Club
          </h2>
          <div className="mt-3 flex items-center gap-3">
            <TeamCrest short={currentTeam.shortName} size="lg" />
            <div>
              <div className="font-display text-lg font-semibold">{currentTeam.name}</div>
              <div className="text-xs text-muted-foreground">{currentTeam.league}</div>
              <div className="mt-1 inline-flex items-center rounded-md bg-primary/15 px-2 py-0.5 text-xs font-medium text-primary">
                {currentTeam.role}
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-5 lg:col-span-2">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            About
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Box-to-box midfielder with a sharp eye for the final pass. Comfortable in possession,
            tactically disciplined, and a reliable presence in high-pressure fixtures. Brazilian
            international youth product, currently anchoring midfield rotations at FC Porto.
          </p>
        </section>
      </div>

      {/* Match history */}
      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Match History
          </h2>
          <span className="text-xs text-muted-foreground">{recentMatches.length} matches</span>
        </div>
        <MatchHistoryTable matches={recentMatches} showCompetition />
      </div>
    </div>
  );
}
