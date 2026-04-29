import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { LogOut, Trophy, Calendar, User as UserIcon } from "lucide-react";
import { currentTeam } from "@/lib/mock-data";
import { TeamCrest } from "@/components/TeamCrest";
import { MembersTable } from "@/components/MembersTable";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: `${currentTeam.name} — Pitch11` },
      { name: "description", content: `Squad and roster for ${currentTeam.name}.` },
    ],
  }),
  component: TeamPage,
});

function TeamPage() {
  const navigate = useNavigate();
  const [confirming, setConfirming] = useState(false);

  const handleLeave = () => {
    if (!confirming) {
      setConfirming(true);
      return;
    }
    // Mock action
    navigate({ to: "/" });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6 overflow-hidden rounded-xl border border-border bg-card">
        <div className="pitch-stripes h-16 w-full opacity-50" />
        <div className="flex flex-wrap items-end justify-between gap-4 p-5 pt-0">
          <div className="-mt-10 flex items-end gap-4">
            <TeamCrest short={currentTeam.shortName} size="xl" className="ring-4 ring-card" />
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">
                {currentTeam.league}
              </p>
              <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
                {currentTeam.name}
              </h1>
              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <UserIcon className="h-3.5 w-3.5" />
                  Coach {currentTeam.coach}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  Founded {currentTeam.founded}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Trophy className="h-3.5 w-3.5" />
                  {currentTeam.members.length} players
                </span>
              </div>
            </div>
          </div>

          <Button
            variant="outline"
            onClick={handleLeave}
            className="border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut className="mr-2 h-4 w-4" />
            {confirming ? "Click again to confirm" : "Leave team"}
          </Button>
        </div>
      </div>

      {/* Members */}
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold uppercase tracking-wider">Squad</h2>
        <span className="text-xs text-muted-foreground">
          Your role: <span className="font-medium text-foreground">{currentTeam.role}</span>
        </span>
      </div>
      <MembersTable members={currentTeam.members} />
    </div>
  );
}
