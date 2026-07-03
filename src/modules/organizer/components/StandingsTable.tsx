import { useMemo, useState } from "react";
import { Shield } from "lucide-react";
import type { OrganizerMatch } from "@/modules/organizer/types/organizer.types";
import type { TournamentStandingRow } from "@/modules/organizer/utils/league-tournament.utils";
import { cn } from "@/shared/utils";

type LegacyStandingRow = {
  team: string;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDiff: number;
  points: number;
};

function computeStandings(
  teams: readonly string[],
  matches: readonly OrganizerMatch[],
): LegacyStandingRow[] {
  const table = new Map<string, LegacyStandingRow>();
  const ensure = (team: string) => {
    if (!table.has(team)) {
      table.set(team, {
        team,
        played: 0,
        wins: 0,
        draws: 0,
        losses: 0,
        goalsFor: 0,
        goalsAgainst: 0,
        goalDiff: 0,
        points: 0,
      });
    }
    return table.get(team)!;
  };

  teams.forEach(ensure);

  for (const match of matches) {
    if (match.status !== "Finished" || match.scoreA === undefined || match.scoreB === undefined) {
      continue;
    }

    const teamA = ensure(match.teamA);
    const teamB = ensure(match.teamB);
    teamA.played++;
    teamB.played++;
    teamA.goalsFor += match.scoreA;
    teamA.goalsAgainst += match.scoreB;
    teamB.goalsFor += match.scoreB;
    teamB.goalsAgainst += match.scoreA;

    if (match.scoreA > match.scoreB) {
      teamA.wins++;
      teamA.points += 3;
      teamB.losses++;
    } else if (match.scoreA < match.scoreB) {
      teamB.wins++;
      teamB.points += 3;
      teamA.losses++;
    } else {
      teamA.draws++;
      teamB.draws++;
      teamA.points++;
      teamB.points++;
    }
  }

  return Array.from(table.values())
    .map((row) => ({ ...row, goalDiff: row.goalsFor - row.goalsAgainst }))
    .sort(
      (a, b) =>
        b.points - a.points ||
        b.goalDiff - a.goalDiff ||
        b.goalsFor - a.goalsFor ||
        a.team.localeCompare(b.team),
    );
}

type StandingsTableProps = {
  readonly rows?: readonly TournamentStandingRow[];
  readonly teams?: readonly string[];
  readonly matches?: readonly OrganizerMatch[];
  readonly showBadges?: boolean;
};

export function StandingsTable({
  rows,
  teams = [],
  matches = [],
  showBadges = false,
}: StandingsTableProps) {
  const computedRows = useMemo(() => {
    if (rows?.length) {
      return rows;
    }
    return computeStandings(teams, matches).map((row, index) => ({
      position: index + 1,
      teamId: row.team,
      teamName: row.team,
      played: row.played,
      wins: row.wins,
      draws: row.draws,
      losses: row.losses,
      goalsScored: row.goalsFor,
      goalsConceded: row.goalsAgainst,
      goalDifference: row.goalDiff,
      points: row.points,
      yellowCards: 0,
      redCards: 0,
    }));
  }, [rows, teams, matches]);

  const leaderId = computedRows[0]?.teamId ?? null;
  const topAttackId =
    computedRows.reduce<TournamentStandingRow | null>(
      (best, row) => (!best || row.goalsScored > best.goalsScored ? row : best),
      null,
    )?.teamId ?? null;
  const bestDefenseId =
    computedRows.reduce<TournamentStandingRow | null>(
      (best, row) => (!best || row.goalsConceded < best.goalsConceded ? row : best),
      null,
    )?.teamId ?? null;

  if (computedRows.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-card/40 p-8 text-center text-xs text-muted-foreground">
        Nenhum time registrado ainda.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-[10px] uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="w-10 px-3 py-2.5 text-center font-medium">#</th>
              <th className="px-3 py-2.5 text-left font-medium">Time</th>
              <th className="px-2 py-2.5 text-center font-medium">J</th>
              <th className="px-2 py-2.5 text-center font-medium">V</th>
              <th className="px-2 py-2.5 text-center font-medium">E</th>
              <th className="px-2 py-2.5 text-center font-medium">D</th>
              <th className="hidden px-2 py-2.5 text-center font-medium sm:table-cell">GP</th>
              <th className="hidden px-2 py-2.5 text-center font-medium sm:table-cell">GC</th>
              <th className="px-2 py-2.5 text-center font-medium">SG</th>
              <th className="px-3 py-2.5 text-center font-medium">Pts</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {computedRows.map((row) => (
              <tr key={row.teamId} className="transition-colors hover:bg-accent/40">
                <td className="px-3 py-2.5 text-center font-mono text-xs tabular-nums text-muted-foreground">
                  {row.position}
                </td>
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <Shield className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
                    <span className="font-medium">{row.teamName}</span>
                    {showBadges ? (
                      <div className="flex flex-wrap gap-1">
                        {row.teamId === leaderId ? (
                          <Badge label="Líder" tone="primary" />
                        ) : null}
                        {row.teamId === topAttackId && row.goalsScored > 0 ? (
                          <Badge label="Ataque" tone="warning" />
                        ) : null}
                        {row.teamId === bestDefenseId && row.played > 0 ? (
                          <Badge label="Defesa" tone="muted" />
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </td>
                <td className="px-2 py-2.5 text-center font-mono tabular-nums">{row.played}</td>
                <td className="px-2 py-2.5 text-center font-mono tabular-nums">{row.wins}</td>
                <td className="px-2 py-2.5 text-center font-mono tabular-nums">{row.draws}</td>
                <td className="px-2 py-2.5 text-center font-mono tabular-nums">{row.losses}</td>
                <td className="hidden px-2 py-2.5 text-center font-mono tabular-nums text-muted-foreground sm:table-cell">
                  {row.goalsScored}
                </td>
                <td className="hidden px-2 py-2.5 text-center font-mono tabular-nums text-muted-foreground sm:table-cell">
                  {row.goalsConceded}
                </td>
                <td className="px-2 py-2.5 text-center font-mono tabular-nums">
                  {row.goalDifference > 0 ? `+${row.goalDifference}` : row.goalDifference}
                </td>
                <td className="px-3 py-2.5 text-center font-mono text-sm font-bold text-primary tabular-nums">
                  {row.points}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Badge({
  label,
  tone,
}: {
  readonly label: string;
  readonly tone: "primary" | "warning" | "muted";
}) {
  return (
    <span
      className={cn(
        "rounded-full px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider",
        tone === "primary" && "bg-primary/15 text-primary",
        tone === "warning" && "bg-warning/15 text-warning",
        tone === "muted" && "bg-muted text-muted-foreground",
      )}
    >
      {label}
    </span>
  );
}
