import { Trophy } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { EntityLink } from "@/shared/components/navigation/entity-link";
import type { FeedItem } from "@/modules/feed/types/feed.types";
import { formatFeedTimestamp } from "@/modules/feed/utils/format-feed-timestamp";
import { getFeedItemHref } from "@/modules/feed/utils/get-feed-item-href";
import { readFeedNumber, readFeedString } from "@/modules/feed/utils/feed-payload.utils";
import { entityPaths } from "@/shared/navigation/entity-paths";
import { cn } from "@/shared/utils";

type FeedMatchResultCardProps = {
  readonly item: FeedItem;
};

function ScoreValue({
  value,
  isWinner,
}: {
  readonly value: number | null;
  readonly isWinner: boolean;
}) {
  return (
    <span
      className={cn(
        "font-display text-3xl font-extrabold tabular-nums lg:text-4xl",
        isWinner ? "text-foreground" : "text-muted-foreground",
      )}
    >
      {value ?? "—"}
    </span>
  );
}

export function FeedMatchResultCard({ item }: FeedMatchResultCardProps) {
  const navigate = useNavigate();
  const href = getFeedItemHref(item);
  const teamAName = readFeedString(item.payload, "teamAName") ?? "Time A";
  const teamBName = readFeedString(item.payload, "teamBName") ?? "Time B";
  const teamAScore = readFeedNumber(item.payload, "teamAScore");
  const teamBScore = readFeedNumber(item.payload, "teamBScore");
  const tournamentName = readFeedString(item.payload, "tournamentName");
  const tournamentId = readFeedString(item.payload, "tournamentId");

  const teamAWins = teamAScore != null && teamBScore != null && teamAScore > teamBScore;
  const teamBWins = teamAScore != null && teamBScore != null && teamBScore > teamAScore;
  const isDraw = teamAScore != null && teamBScore != null && teamAScore === teamBScore;

  let headline = `${teamAName} x ${teamBName}`;
  if (teamAWins) {
    headline = `${teamAName} venceu ${teamBName}`;
  } else if (teamBWins) {
    headline = `${teamBName} venceu ${teamAName}`;
  } else if (isDraw) {
    headline = `${teamAName} empatou com ${teamBName}`;
  }

  return (
    <article
      className={cn(
        "group overflow-hidden rounded-2xl border border-primary/30 bg-card transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-[0_24px_60px_-24px_color-mix(in_oklab,var(--primary)_50%,transparent)]",
        href && "cursor-pointer",
      )}
      onClick={
        href
          ? () => {
              navigate(href);
            }
          : undefined
      }
      onKeyDown={
        href
          ? (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                navigate(href);
              }
            }
          : undefined
      }
      role={href ? "link" : undefined}
      tabIndex={href ? 0 : undefined}
    >
      <div className="pitch-stripes h-1.5 w-full opacity-70" />
      <div className="space-y-4 p-5 lg:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
            <Trophy className="h-3 w-3" aria-hidden />
            Resultado
          </div>
          <p className="text-[11px] text-muted-foreground">{formatFeedTimestamp(item.occurredAt)}</p>
        </div>

        {tournamentName ? (
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
            {tournamentId ? (
              <EntityLink
                to={entityPaths.tournament(tournamentId)}
                className="hover:text-primary"
                onClick={(event) => event.stopPropagation()}
              >
                {tournamentName}
              </EntityLink>
            ) : (
              tournamentName
            )}
          </p>
        ) : null}

        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 lg:gap-6">
          <div className="text-right">
            <p className="truncate font-display text-sm font-bold lg:text-base">{teamAName}</p>
            <ScoreValue value={teamAScore} isWinner={teamAWins} />
          </div>
          <span className="font-display text-lg font-bold text-muted-foreground">×</span>
          <div>
            <p className="truncate font-display text-sm font-bold lg:text-base">{teamBName}</p>
            <ScoreValue value={teamBScore} isWinner={teamBWins} />
          </div>
        </div>

        <p className="text-center text-sm font-semibold text-foreground lg:text-base">{headline}</p>
      </div>
    </article>
  );
}
