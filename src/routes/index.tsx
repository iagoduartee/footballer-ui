import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Calendar, Target, Trophy, Star } from "lucide-react";
import {
  currentTeam,
  currentPlayer,
  invitations as initialInvitations,
  recentMatches,
} from "@/lib/mock-data";
import { InvitationCard } from "@/components/InvitationCard";
import { MatchHistoryTable } from "@/components/MatchHistoryTable";
import { RatingBadge } from "@/components/RatingBadge";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — Pitch11" },
      {
        name: "description",
        content: "Recent matches, performance summary, and pending invitations.",
      },
    ],
  }),
  component: Dashboard,
});

function PerfStat({
  label,
  value,
  icon: Icon,
  hint,
}: {
  label: string;
  value: React.ReactNode;
  icon: React.ComponentType<{ className?: string }>;
  hint?: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-2.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/15 text-primary">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
        <div className="font-display text-lg font-bold leading-none">{value}</div>
        {hint && <div className="mt-0.5 text-[10px] text-muted-foreground">{hint}</div>}
      </div>
    </div>
  );
}

function Dashboard() {
  const [invites, setInvites] = useState(initialInvitations);
  const pending = invites.filter((i) => i.status === "Pending");

  const handleAccept = (id: string) =>
    setInvites((arr) => arr.map((i) => (i.id === id ? { ...i, status: "Accepted" } : i)));
  const handleReject = (id: string) =>
    setInvites((arr) => arr.map((i) => (i.id === id ? { ...i, status: "Rejected" } : i)));

  const last5 = recentMatches.slice(0, 5);
  const avgRating = (last5.reduce((s, m) => s + m.rating, 0) / last5.length).toFixed(1);
  const goals = last5.reduce((s, m) => s + m.goals, 0);
  const assists = last5.reduce((s, m) => s + m.assists, 0);
  const form = last5.map((m) => m.result).reverse().join("-");

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Greeting */}
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Dashboard</p>
          <h1 className="font-display text-3xl font-bold">
            {currentPlayer.name}
            <span className="ml-2 text-sm font-medium text-muted-foreground">
              · {currentPlayer.position} · {currentTeam.name}
            </span>
          </h1>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-xs">
          <span className="text-muted-foreground">Form (L5)</span>
          <span className="font-mono font-bold tracking-wider">{form}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left: Recent matches + perf summary */}
        <section className="space-y-5 lg:col-span-2">
          {/* Performance Summary */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Performance Summary · Last 5
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <PerfStat label="Avg Rating" value={<RatingBadge rating={Number(avgRating)} />} icon={Star} />
              <PerfStat label="Goals" value={goals} icon={Target} />
              <PerfStat label="Assists" value={assists} icon={Trophy} />
              <PerfStat label="Matches" value={last5.length} icon={Calendar} hint="Last 5 played" />
            </div>
          </div>

          {/* Recent matches */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Recent Matches
              </h2>
              <Link
                to="/profile"
                className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                Full history <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <MatchHistoryTable matches={recentMatches.slice(0, 6)} showCompetition />
          </div>
        </section>

        {/* Right: Pending invitations */}
        <aside>
          <div className="mb-2 flex items-center justify-between">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Pending Invitations
            </h2>
            <Link
              to="/invitations"
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              All <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {pending.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border bg-card/50 p-6 text-center">
                <Calendar className="mx-auto h-6 w-6 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">No pending invitations.</p>
              </div>
            ) : (
              pending
                .slice(0, 3)
                .map((inv) => (
                  <InvitationCard
                    key={inv.id}
                    invitation={inv}
                    onAccept={handleAccept}
                    onReject={handleReject}
                  />
                ))
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
