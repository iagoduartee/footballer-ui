import type { PostMatchExperience } from "@/modules/post-match/types/post-match.types";

export function buildPostMatchMessage(experience: PostMatchExperience): string {
  if (experience.isMvp) {
    return "Você foi o MVP da partida!";
  }
  if (experience.progression.isNewHighestRating) {
    return "Sua melhor nota da temporada!";
  }
  if (experience.goals >= 3) {
    return "Atuação ofensiva memorável.";
  }
  if (experience.goals >= 2) {
    return "Você dominou o ataque hoje.";
  }
  if (experience.assists >= 2) {
    return "Cérebro do ataque hoje.";
  }
  if (experience.result === "W" && experience.rating != null && experience.rating >= 7.5) {
    return "Performance de elite na vitória.";
  }
  if (experience.result === "W") {
    return "Você liderou seu time à vitória.";
  }
  if (experience.result === "D") {
    return "Pontinho importante somado.";
  }
  return "Próxima é nossa. Bora pra cima.";
}

export function buildPostMatchProgressionLines(
  experience: PostMatchExperience,
): string[] {
  const lines: string[] = [];
  const { progression } = experience;

  if (
    progression.averageRatingIncreased &&
    progression.currentAverageRating != null
  ) {
    lines.push(
      `Média subiu para ${progression.currentAverageRating.toFixed(1)}`,
    );
  }
  if (progression.isNewHighestRating && experience.rating != null) {
    lines.push(`Nova melhor nota: ${experience.rating.toFixed(1)}`);
  }
  if (progression.highRatingStreakCount != null && progression.highRatingStreakCount >= 2) {
    lines.push(
      `${progression.highRatingStreakCount} partidas acima de 8.0`,
    );
  }
  if (progression.winningStreakCount != null && progression.winningStreakCount >= 2) {
    lines.push(`${progression.winningStreakCount} vitorias seguidas`);
  }

  return lines.slice(0, 3);
}
