import type { MatchSharePayload } from "@/modules/match/types/match-share.types";
import { mapAchievementsToHighlightBadges } from "@/modules/match/services/player-achievements.service";
import type { PostMatchExperience } from "@/modules/post-match/types/post-match.types";
import { formatMatchDate } from "@/shared/utils";

export function buildPostMatchSharePayload(
  experience: PostMatchExperience,
): MatchSharePayload {
  const highlights = mapAchievementsToHighlightBadges(experience.achievements);

  return {
    playerName: experience.playerName,
    rating: experience.rating ?? 0,
    goals: experience.goals,
    assists: experience.assists,
    highlights: highlights.map((badge) => ({ label: badge.label })),
    teamAName: experience.playerTeamName,
    teamBName: experience.opponentTeamName,
    scoreA: experience.scoreFor,
    scoreB: experience.scoreAgainst,
    tournamentName: experience.tournamentName,
    date: experience.matchDate ? formatMatchDate(experience.matchDate) : "Partida recente",
  };
}
