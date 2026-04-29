import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Inbox, Users, TrendingUp, Calendar } from "lucide-react";
import { currentTeam, currentPlayer, invitations as initialInvitations } from "@/lib/mock-data";
import { TeamCrest } from "@/components/TeamCrest";
import { MembersTable } from "@/components/MembersTable";
import { InvitationCard } from "@/components/InvitationCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — Pitch11" },
      { name: "description", content: "Your football dashboard: team overview and pending invitations." },
    ],
  }),
  component: Dashboard,
});

function StatCard({
  label,
  value,
  icon: Icon,
  hint,
}: {
  label: string;
  value: string | number;
  icon: React.ComponentType<{ className?: string }>;
  hint?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <div className="mt-2 font-display text-2xl font-bold">{value}</div>
      {hint && <div className="mt-0.5 text-xs text-muted-foreground">{hint}</div>}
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

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Greeting */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Dashboard</p>
          <h1 className="font-display text-3xl font-bold">
            Welcome back, {currentPlayer.name.split(" ")[0]}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {currentPlayer.position} · {currentPlayer.nationality} · Age {currentPlayer.age}
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Current Team" value={currentTeam.shortName} icon={Users} hint={currentTeam.league} />
        <StatCard label="Squad Size" value={currentTeam.members.length} icon={Users} hint="Active roster" />
        <StatCard label="Pending Invites" value={pending.length} icon={Inbox} hint="Awaiting reply" />
        <StatCard label="Match Form" value="W-W-D" icon={TrendingUp} hint="Last 3 fixtures" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* My Team */}
        <section className="lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold uppercase tracking-wider">My Team</h2>
            <Link
              to="/team"
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              View team <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          {currentTeam ? (
            <>
              <div className="mb-3 overflow-hidden rounded-xl border border-border bg-card">
                <div className="pitch-stripes h-2 w-full opacity-60" />
                <div className="flex items-center gap-4 p-4">
                  <TeamCrest short={currentTeam.shortName} size="lg" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-xl font-bold leading-tight">{currentTeam.name}</h3>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
                      <span>{currentTeam.league}</span>
                      <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
                      <span>Coach: {currentTeam.coach}</span>
                      <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
                      <span>Est. {currentTeam.founded}</span>
                    </div>
                    <div className="mt-2 inline-flex items-center rounded-md bg-primary/15 px-2 py-0.5 text-xs font-medium text-primary">
                      Your role: {currentTeam.role}
                    </div>
                  </div>
                </div>
              </div>
              <MembersTable members={currentTeam.members.slice(0, 6)} />
            </>
          ) : (
            <EmptyTeam />
          )}
        </section>

        {/* Pending invitations */}
        <aside>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold uppercase tracking-wider">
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

function EmptyTeam() {
  return (
    <div className="rounded-xl border border-dashed border-border bg-card/50 p-10 text-center">
      <Users className="mx-auto h-10 w-10 text-muted-foreground" />
      <h3 className="mt-3 font-display text-lg font-semibold">You are not part of a team yet</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Accept an invitation to join your first squad.
      </p>
    </div>
  );
}
