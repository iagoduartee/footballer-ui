import { readFeedNumber, readFeedString } from "@/modules/feed/utils/feed-payload.utils";

type FormatFeedMvpSubtitleOptions = {
  readonly actorTeamName?: string | null;
};

export function formatFeedMvpSubtitle(
  payload: Record<string, unknown>,
  ratingLabel: string,
  options: FormatFeedMvpSubtitleOptions = {},
): string {
  const teamAName = readFeedString(payload, "teamAName");
  const teamBName = readFeedString(payload, "teamBName");
  const teamAScore = readFeedNumber(payload, "teamAScore");
  const teamBScore = readFeedNumber(payload, "teamBScore");

  if (
    teamAName &&
    teamBName &&
    teamAScore != null &&
    teamBScore != null
  ) {
    return `Nota ${ratingLabel} em ${teamAName} ${teamAScore} x ${teamBScore} ${teamBName}`;
  }

  const teamName =
    readFeedString(payload, "teamName") ?? options.actorTeamName ?? null;
  const opponentTeamName = readFeedString(payload, "opponentTeamName");

  if (teamName && opponentTeamName) {
    return `Nota ${ratingLabel} em ${teamName} x ${opponentTeamName}`;
  }

  if (opponentTeamName) {
    return `Nota ${ratingLabel} contra ${opponentTeamName}`;
  }

  if (teamName) {
    return `Nota ${ratingLabel} · ${teamName}`;
  }

  return `Nota ${ratingLabel}`;
}
