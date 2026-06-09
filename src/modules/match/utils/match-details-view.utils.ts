import type {
  MatchDetails,
  MatchDetailsPlayerPerformance,
  MatchDetailsStatus,
} from "@/modules/match/types/match-details.types";

export type MatchSide = "A" | "B";
export type WinningSide = MatchSide | "D";

export function getWinningSide(scoreA: number, scoreB: number): WinningSide {
  if (scoreA > scoreB) return "A";
  if (scoreB > scoreA) return "B";
  return "D";
}

export function getPlayerSide(
  match: MatchDetails,
  player: MatchDetailsPlayerPerformance,
): MatchSide {
  return player.teamId === match.teamA.id ? "A" : "B";
}

export function getInitials(name: string): string {
  const parts = name.split(" ").filter(Boolean);
  return parts
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function shortTeamName(name: string): string {
  return name
    .replace(/\b(FC|SC|SL|CF|CP)\b/g, "")
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 3)
    .join("")
    .toUpperCase();
}

export function getMatchStatusLabel(status: MatchDetailsStatus): string {
  if (status === "FINISHED") return "Finalizada";
  if (status === "CREATED") return "Criada";
  return "Aguardando avaliações";
}

export function findMvpPlayer(match: MatchDetails): MatchDetailsPlayerPerformance | null {
  if (!match.mvp) {
    return null;
  }
  const allPlayers = [...match.teamAPlayers, ...match.teamBPlayers];
  return allPlayers.find((player) => player.id === match.mvp?.playerId) ?? null;
}
