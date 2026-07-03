import type {
  FinalizeOrganizerMatchEventInput,
  OrganizerMatchEvent,
  OrganizerMatchEventType,
  OrganizerPlayerStats,
} from "@/modules/organizer/types/organizer.types";

export function createOrganizerMatchEventId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `event-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function createEmptyOrganizerPlayerStats(played = true): OrganizerPlayerStats {
  return { played, goals: 0, assists: 0, yellow: 0, red: 0 };
}

export function deriveScoreFromEvents(
  events: readonly OrganizerMatchEvent[],
  teamAId: string,
  teamBId: string,
): { readonly scoreA: number; readonly scoreB: number } {
  let scoreA = 0;
  let scoreB = 0;
  for (const event of events) {
    if (event.type !== "GOAL") {
      continue;
    }
    if (event.teamId === teamAId) {
      scoreA += 1;
      continue;
    }
    if (event.teamId === teamBId) {
      scoreB += 1;
    }
  }
  return { scoreA, scoreB };
}

export function deriveRosterStatsFromEvents(
  events: readonly OrganizerMatchEvent[],
  rosterAIds: readonly string[],
  rosterBIds: readonly string[],
  playedByPlayerId: Readonly<Record<string, boolean>>,
): {
  readonly statsA: Record<string, OrganizerPlayerStats>;
  readonly statsB: Record<string, OrganizerPlayerStats>;
} {
  const statsA = Object.fromEntries(
    rosterAIds.map((playerId) => [
      playerId,
      createEmptyOrganizerPlayerStats(playedByPlayerId[playerId] ?? true),
    ]),
  );
  const statsB = Object.fromEntries(
    rosterBIds.map((playerId) => [
      playerId,
      createEmptyOrganizerPlayerStats(playedByPlayerId[playerId] ?? true),
    ]),
  );

  for (const event of events) {
    if (event.type === "GOAL") {
      incrementStat(statsA, statsB, event.playerId, "goals");
      if (event.relatedPlayerId) {
        incrementStat(statsA, statsB, event.relatedPlayerId, "assists");
      }
      continue;
    }
    if (event.type === "YELLOW_CARD") {
      incrementStat(statsA, statsB, event.playerId, "yellow");
      continue;
    }
    if (event.type === "RED_CARD") {
      incrementStat(statsA, statsB, event.playerId, "red");
    }
  }

  return { statsA, statsB };
}

function incrementStat(
  statsA: Record<string, OrganizerPlayerStats>,
  statsB: Record<string, OrganizerPlayerStats>,
  playerId: string,
  field: keyof Pick<OrganizerPlayerStats, "goals" | "assists" | "yellow" | "red">,
): void {
  const statsAEntry = statsA[playerId];
  if (statsAEntry) {
    statsA[playerId] = { ...statsAEntry, [field]: statsAEntry[field] + 1 };
    return;
  }
  const statsBEntry = statsB[playerId];
  if (statsBEntry) {
    statsB[playerId] = { ...statsBEntry, [field]: statsBEntry[field] + 1 };
  }
}

export function mapOrganizerEventsToFinalizeInput(
  events: readonly OrganizerMatchEvent[],
): readonly FinalizeOrganizerMatchEventInput[] {
  return events.map((event) => ({
    type: event.type,
    teamId: event.teamId,
    playerId: event.playerId,
    minute: event.minute,
    relatedPlayerId: event.relatedPlayerId ?? null,
  }));
}

export function getOrganizerMatchEventLabel(type: OrganizerMatchEventType): string {
  if (type === "GOAL") {
    return "Gol";
  }
  if (type === "YELLOW_CARD") {
    return "Cartao amarelo";
  }
  return "Cartao vermelho";
}
