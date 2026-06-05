import type {
  MatchDetails,
  MatchDetailsPlayerPerformance,
} from "@/modules/match/types/match-details.types";

function findPlayerByMyPlayerHint(
  match: MatchDetails,
): MatchDetailsPlayerPerformance | null {
  const hint = match.myPlayer;
  if (!hint) {
    return null;
  }

  const allPlayers = [...match.teamAPlayers, ...match.teamBPlayers];
  const normalizedName = hint.name.trim().toLowerCase();

  return (
    allPlayers.find(
      (player) =>
        player.teamId === hint.teamId &&
        player.name.trim().toLowerCase() === normalizedName,
    ) ?? null
  );
}

export function findPlayerInMatch(
  match: MatchDetails,
  userId: string | null,
  userName: string | null,
): MatchDetailsPlayerPerformance | null {
  const allPlayers = [...match.teamAPlayers, ...match.teamBPlayers];

  if (userId) {
    const byId = allPlayers.find((player) => player.id === userId);
    if (byId) {
      return byId;
    }
  }

  if (userName) {
    const normalized = userName.trim().toLowerCase();
    const byName = allPlayers.find(
      (player) => player.name.trim().toLowerCase() === normalized,
    );
    if (byName) {
      return byName;
    }
  }

  return null;
}

export function resolveCurrentPlayer(
  match: MatchDetails,
  userId: string | null,
  userName: string | null,
): MatchDetailsPlayerPerformance | null {
  const fromApi = findPlayerByMyPlayerHint(match);
  if (fromApi) {
    return fromApi;
  }
  return findPlayerInMatch(match, userId, userName);
}

export function getPlayerTeamRoster(
  match: MatchDetails,
  player: MatchDetailsPlayerPerformance,
): MatchDetailsPlayerPerformance[] {
  return player.teamId === match.teamA.id ? match.teamAPlayers : match.teamBPlayers;
}
