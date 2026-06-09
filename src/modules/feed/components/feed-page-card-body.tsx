import { Link } from "react-router-dom";
import { FeedPageActionLink } from "@/modules/feed/components/feed-page-action-link";
import { FeedPageTeamLine } from "@/modules/feed/components/feed-page-team-line";
import type { FeedItem } from "@/modules/feed/types/feed.types";
import { formatFeedMvpSubtitle } from "@/modules/feed/utils/format-feed-mvp-subtitle";
import { readFeedNumber, readFeedString } from "@/modules/feed/utils/feed-payload.utils";
import {
  buildFeedAchievementHeadline,
  formatFeedAchievementSubtitle,
} from "@/modules/feed/utils/format-feed-achievement-message";
import { entityPaths } from "@/shared/navigation/entity-paths";

type FeedPageCardBodyProps = {
  readonly item: FeedItem;
};

function readPlayerName(item: FeedItem): string {
  return item.actorPlayer?.name ?? readFeedString(item.payload, "playerName") ?? "Jogador";
}

function readPlayerId(item: FeedItem): string | null {
  return item.actorPlayer?.id ?? readFeedString(item.payload, "playerId");
}

function readMatchId(item: FeedItem): string | null {
  return item.relatedMatch?.id ?? readFeedString(item.payload, "matchId");
}

function readTournamentId(item: FeedItem): string | null {
  return readFeedString(item.payload, "tournamentId");
}

export function FeedPageCardBody({ item }: FeedPageCardBodyProps) {
  switch (item.eventType) {
    case "MATCH_RESULT":
      return <MatchResultBody item={item} />;
    case "MVP_EARNED":
      return <MvpBody item={item} />;
    case "ACHIEVEMENT_UNLOCKED":
      return <AchievementBody item={item} />;
    case "PLAYER_RATING_HIGHLIGHT":
      return <RatingHighlightBody item={item} />;
    case "WINNING_STREAK":
      return <WinningStreakBody item={item} />;
    case "TOURNAMENT_CHAMPION":
      return <ChampionBody item={item} />;
    case "TOURNAMENT_BEST_PLAYER":
      return <BestPlayerBody item={item} />;
    case "TOURNAMENT_TOP_SCORER":
      return <TopScorerBody item={item} />;
    case "TOURNAMENT_TOP_ASSIST":
      return <TopAssistBody item={item} />;
    default:
      return null;
  }
}

function MatchResultBody({ item }: FeedPageCardBodyProps) {
  const teamA = readFeedString(item.payload, "teamAName") ?? "Time A";
  const teamB = readFeedString(item.payload, "teamBName") ?? "Time B";
  const scoreA = readFeedNumber(item.payload, "teamAScore") ?? 0;
  const scoreB = readFeedNumber(item.payload, "teamBScore") ?? 0;
  const tournamentName = readFeedString(item.payload, "tournamentName");
  const tournamentId = readTournamentId(item);
  const matchId = readMatchId(item);

  const headline =
    scoreA === scoreB
      ? `${teamA} empatou com ${teamB}`
      : scoreA > scoreB
        ? `${teamA} venceu ${teamB}`
        : `${teamB} venceu ${teamA}`;

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold leading-snug md:text-base">{headline}</p>
      <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-background/40 px-4 py-3">
        <FeedPageTeamLine name={teamA} score={scoreA} winner={scoreA > scoreB} />
        <span className="text-xs text-muted-foreground">vs</span>
        <FeedPageTeamLine name={teamB} score={scoreB} winner={scoreB > scoreA} align="right" />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        {tournamentName && tournamentId ? (
          <Link
            to={entityPaths.tournament(tournamentId)}
            className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground hover:text-foreground"
          >
            {tournamentName}
          </Link>
        ) : (
          <span />
        )}
        {matchId ? (
          <FeedPageActionLink to={entityPaths.match(matchId)} label="Ver partida" />
        ) : null}
      </div>
    </div>
  );
}

function MvpBody({ item }: FeedPageCardBodyProps) {
  const playerName = readPlayerName(item);
  const playerId = readPlayerId(item);
  const matchId = readMatchId(item);
  const rating = readFeedNumber(item.payload, "rating");
  const ratingLabel = rating != null ? rating.toFixed(1) : "—";
  const subtitle = formatFeedMvpSubtitle(item.payload, ratingLabel, {
    actorTeamName: item.actorTeam?.name ?? null,
  });

  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold leading-snug md:text-base">
        {playerName} <span className="text-muted-foreground">foi eleito MVP</span>
      </p>
      <p className="text-xs text-muted-foreground">{subtitle}</p>
      <div className="flex flex-wrap items-center gap-3 pt-1">
        {playerId ? (
          <FeedPageActionLink to={entityPaths.player(playerId)} label="Ver perfil" />
        ) : null}
        {matchId ? (
          <FeedPageActionLink
            to={entityPaths.match(matchId)}
            label="Ver partida"
            variant="muted"
          />
        ) : null}
      </div>
    </div>
  );
}

function AchievementBody({ item }: FeedPageCardBodyProps) {
  const playerName = readPlayerName(item);
  const playerId = readPlayerId(item);
  const matchId = readMatchId(item);
  const headline = buildFeedAchievementHeadline(playerName, item.payload);
  const subtitle = formatFeedAchievementSubtitle(item.payload);

  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold leading-snug md:text-base">
        {headline.lead}
        <span className="text-fuchsia-400">{headline.highlight}</span>
      </p>
      {subtitle ? <p className="text-xs text-muted-foreground">{subtitle}</p> : null}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        {playerId ? (
          <FeedPageActionLink to={entityPaths.player(playerId)} label="Ver perfil" />
        ) : null}
        {matchId ? (
          <FeedPageActionLink
            to={entityPaths.match(matchId)}
            label="Ver partida"
            variant="muted"
          />
        ) : null}
      </div>
    </div>
  );
}

function RatingHighlightBody({ item }: FeedPageCardBodyProps) {
  const playerName = readPlayerName(item);
  const playerId = readPlayerId(item);
  const avgRating = readFeedNumber(item.payload, "averageRating") ?? 8;

  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold leading-snug md:text-base">
        {playerName} alcançou média <span className="text-sky-400">{avgRating.toFixed(1)}</span>
      </p>
      {playerId ? (
        <FeedPageActionLink to={entityPaths.player(playerId)} label="Ver perfil" />
      ) : null}
    </div>
  );
}

function WinningStreakBody({ item }: FeedPageCardBodyProps) {
  const playerName = readPlayerName(item);
  const playerId = readPlayerId(item);
  const streak = readFeedNumber(item.payload, "streakCount") ?? 3;

  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold leading-snug md:text-base">
        {playerName} está em sequência de{" "}
        <span className="text-orange-400">{streak} vitórias</span>
      </p>
      {playerId ? (
        <FeedPageActionLink to={entityPaths.player(playerId)} label="Ver perfil" />
      ) : null}
    </div>
  );
}

function ChampionBody({ item }: FeedPageCardBodyProps) {
  const team =
    readFeedString(item.payload, "teamName") ?? item.actorTeam?.name ?? "Time campeão";
  const tournamentName = readFeedString(item.payload, "tournamentName") ?? "Campeonato";
  const tournamentId = readTournamentId(item);

  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold leading-snug md:text-base">
        {team} venceu <span className="text-amber-400">{tournamentName}</span>
      </p>
      {tournamentId ? (
        <FeedPageActionLink
          to={entityPaths.tournament(tournamentId)}
          label="Ver torneio"
        />
      ) : null}
    </div>
  );
}

function BestPlayerBody({ item }: FeedPageCardBodyProps) {
  const playerName = readPlayerName(item);
  const playerId = readPlayerId(item);
  const playerTeam = readFeedString(item.payload, "teamName") ?? item.actorTeam?.name ?? "";
  const tournamentName = readFeedString(item.payload, "tournamentName") ?? "Campeonato";
  const tournamentId = readTournamentId(item);
  const statValue = readFeedNumber(item.payload, "statValue");
  const stat =
    statValue != null ? `Nota média ${statValue.toFixed(1)}` : readFeedString(item.payload, "stat");

  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold leading-snug md:text-base">
        {playerName} foi eleito <span className="text-primary">Craque do Campeonato</span>
      </p>
      <p className="text-xs text-muted-foreground">
        {[tournamentName, playerTeam, stat].filter(Boolean).join(" · ")}
      </p>
      <div className="flex flex-wrap items-center gap-3 pt-1">
        {tournamentId ? (
          <FeedPageActionLink
            to={entityPaths.tournament(tournamentId)}
            label="Ver torneio"
          />
        ) : null}
        {playerId ? (
          <FeedPageActionLink
            to={entityPaths.player(playerId)}
            label="Ver perfil"
            variant="muted"
          />
        ) : null}
      </div>
    </div>
  );
}

function TopScorerBody({ item }: FeedPageCardBodyProps) {
  const playerName = readPlayerName(item);
  const playerId = readPlayerId(item);
  const playerTeam = readFeedString(item.payload, "teamName") ?? item.actorTeam?.name ?? "";
  const tournamentName = readFeedString(item.payload, "tournamentName") ?? "Campeonato";
  const tournamentId = readTournamentId(item);
  const goals = readFeedNumber(item.payload, "statValue") ?? readFeedNumber(item.payload, "goals") ?? 0;

  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold leading-snug md:text-base">
        {playerName} terminou como <span className="text-primary">artilheiro</span>
      </p>
      <p className="text-xs text-muted-foreground">
        {tournamentName} · {playerTeam} · {goals} gols
      </p>
      <div className="flex flex-wrap items-center gap-3 pt-1">
        {tournamentId ? (
          <FeedPageActionLink
            to={entityPaths.tournament(tournamentId)}
            label="Ver torneio"
          />
        ) : null}
        {playerId ? (
          <FeedPageActionLink
            to={entityPaths.player(playerId)}
            label="Ver perfil"
            variant="muted"
          />
        ) : null}
      </div>
    </div>
  );
}

function TopAssistBody({ item }: FeedPageCardBodyProps) {
  const playerName = readPlayerName(item);
  const playerId = readPlayerId(item);
  const playerTeam = readFeedString(item.payload, "teamName") ?? item.actorTeam?.name ?? "";
  const tournamentName = readFeedString(item.payload, "tournamentName") ?? "Campeonato";
  const tournamentId = readTournamentId(item);
  const assists =
    readFeedNumber(item.payload, "statValue") ?? readFeedNumber(item.payload, "assists") ?? 0;

  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold leading-snug md:text-base">
        {playerName} liderou <span className="text-sky-400">assistências</span>
      </p>
      <p className="text-xs text-muted-foreground">
        {tournamentName} · {playerTeam} · {assists} assistências
      </p>
      <div className="flex flex-wrap items-center gap-3 pt-1">
        {tournamentId ? (
          <FeedPageActionLink
            to={entityPaths.tournament(tournamentId)}
            label="Ver torneio"
          />
        ) : null}
        {playerId ? (
          <FeedPageActionLink
            to={entityPaths.player(playerId)}
            label="Ver perfil"
            variant="muted"
          />
        ) : null}
      </div>
    </div>
  );
}
