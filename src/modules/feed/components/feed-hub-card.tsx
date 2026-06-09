import {
  Award,
  Flame,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  Zap,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { FeedItem } from "@/modules/feed/types/feed.types";
import {
  buildFeedAchievementHeadline,
  formatFeedAchievementSubtitle,
} from "@/modules/feed/utils/format-feed-achievement-message";
import { formatFeedMvpSubtitle } from "@/modules/feed/utils/format-feed-mvp-subtitle";
import { getFeedItemHref } from "@/modules/feed/utils/get-feed-item-href";
import { readFeedNumber, readFeedString } from "@/modules/feed/utils/feed-payload.utils";
import { useRelativeNow } from "@/modules/feed/hooks/use-relative-now";
import { formatFeedRelativeTime } from "@/modules/feed/utils/format-feed-relative-time";
import { cn } from "@/shared/utils";

type FeedHubCardProps = {
  readonly item: FeedItem;
};

export function FeedHubCard({ item }: FeedHubCardProps) {
  const navigate = useNavigate();
  const now = useRelativeNow();
  const href = getFeedItemHref(item);

  const handleNavigate = () => {
    if (href) {
      navigate(href);
    }
  };

  const content = buildHubContent(item, now);
  if (!content) {
    return null;
  }

  return (
    <article
      className={cn(
        "group flex items-center gap-3 rounded-2xl border p-3 transition-all",
        content.containerClass,
        href && "cursor-pointer",
      )}
      onClick={href ? handleNavigate : undefined}
      onKeyDown={
        href
          ? (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                handleNavigate();
              }
            }
          : undefined
      }
      role={href ? "link" : undefined}
      tabIndex={href ? 0 : undefined}
    >
      <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl", content.iconClass)}>
        <content.icon className="h-4 w-4" aria-hidden />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{content.title}</p>
        <p className="truncate text-[11px] text-muted-foreground">{content.subtitle}</p>
      </div>
    </article>
  );
}

type HubContent = {
  readonly icon: typeof Trophy;
  readonly containerClass: string;
  readonly iconClass: string;
  readonly title: string;
  readonly subtitle: string;
};

function buildHubContent(item: FeedItem, now: Date): HubContent | null {
  const timestamp = formatFeedRelativeTime(item.occurredAt, now);

  if (item.eventType === "MATCH_RESULT") {
    const teamA = readFeedString(item.payload, "teamAName") ?? "Time A";
    const teamB = readFeedString(item.payload, "teamBName") ?? "Time B";
    const scoreA = readFeedNumber(item.payload, "teamAScore") ?? 0;
    const scoreB = readFeedNumber(item.payload, "teamBScore") ?? 0;

    return {
      icon: Trophy,
      containerClass: "border-border bg-card hover:border-primary/30",
      iconClass: "bg-success/15 text-success",
      title: `${teamA} ${scoreA} × ${scoreB} ${teamB}`,
      subtitle: `Resultado final · ${timestamp}`,
    };
  }

  if (item.eventType === "MVP_EARNED") {
    const playerName = item.actorPlayer?.name ?? readFeedString(item.payload, "playerName") ?? "Jogador";
    const rating = readFeedNumber(item.payload, "rating") ?? 0;
    const team = item.actorTeam?.name ?? readFeedString(item.payload, "teamName") ?? "";
    const matchLabel = readFeedString(item.payload, "matchLabel") ?? formatFeedMvpSubtitle(
      item.payload,
      rating.toFixed(1),
      { actorTeamName: team || null },
    );

    return {
      icon: Star,
      containerClass: "border-amber-400/30 bg-gradient-to-r from-amber-400/10 to-transparent",
      iconClass: "bg-amber-400/15 text-amber-300",
      title: `${playerName} foi MVP — nota ${rating.toFixed(1)}`,
      subtitle: [team, matchLabel].filter(Boolean).join(" · "),
    };
  }

  if (item.eventType === "ACHIEVEMENT_UNLOCKED") {
    const playerName = item.actorPlayer?.name ?? readFeedString(item.payload, "playerName") ?? "Jogador";
    const headline = buildFeedAchievementHeadline(playerName, item.payload);
    const matchContext = formatFeedAchievementSubtitle(item.payload);
    const presentation = resolveAchievementHubPresentation(item.payload);

    return {
      icon: presentation.icon,
      containerClass: presentation.containerClass,
      iconClass: presentation.iconClass,
      title: `${headline.lead}${headline.highlight}`,
      subtitle: [matchContext, timestamp].filter(Boolean).join(" · "),
    };
  }

  if (item.eventType === "TOURNAMENT_BEST_PLAYER") {
    const tournamentName = readFeedString(item.payload, "tournamentName") ?? "Campeonato";
    const statValue = readFeedNumber(item.payload, "statValue");
    const statLabel = statValue != null ? `Nota ${statValue.toFixed(1)}` : null;

    return {
      icon: Trophy,
      containerClass: "border-primary/30 bg-gradient-to-r from-primary/10 to-transparent",
      iconClass: "bg-primary/15 text-primary",
      title: `Craque do campeonato — ${tournamentName}`,
      subtitle: [statLabel, timestamp].filter(Boolean).join(" · "),
    };
  }

  if (item.eventType === "TOURNAMENT_TOP_SCORER") {
    const tournamentName = readFeedString(item.payload, "tournamentName") ?? "Campeonato";
    const goals = readFeedNumber(item.payload, "statValue") ?? readFeedNumber(item.payload, "goals") ?? 0;

    return {
      icon: Flame,
      containerClass: "border-rose-400/30 bg-gradient-to-r from-rose-400/10 to-transparent",
      iconClass: "bg-rose-400/15 text-rose-300",
      title: `Artilheiro — ${tournamentName}`,
      subtitle: [`${goals} gols`, timestamp].filter(Boolean).join(" · "),
    };
  }

  if (item.eventType === "TOURNAMENT_TOP_ASSIST") {
    const tournamentName = readFeedString(item.payload, "tournamentName") ?? "Campeonato";
    const assists =
      readFeedNumber(item.payload, "statValue") ?? readFeedNumber(item.payload, "assists") ?? 0;

    return {
      icon: Zap,
      containerClass: "border-sky-400/30 bg-gradient-to-r from-sky-400/10 to-transparent",
      iconClass: "bg-sky-400/15 text-sky-300",
      title: `Líder de assistências — ${tournamentName}`,
      subtitle: [`${assists} assistências`, timestamp].filter(Boolean).join(" · "),
    };
  }

  return null;
}

function resolveAchievementHubPresentation(payload: Record<string, unknown>): {
  icon: typeof Trophy;
  containerClass: string;
  iconClass: string;
} {
  const achievementType = readFeedString(payload, "achievementType");

  switch (achievementType) {
    case "HAT_TRICK":
      return {
        icon: Flame,
        containerClass: "border-rose-400/30 bg-gradient-to-r from-rose-400/10 to-transparent",
        iconClass: "bg-rose-400/15 text-rose-300",
      };
    case "PLAYMAKER":
      return {
        icon: Zap,
        containerClass: "border-sky-400/30 bg-gradient-to-r from-sky-400/10 to-transparent",
        iconClass: "bg-sky-400/15 text-sky-300",
      };
    case "CLEAN_SHEET":
      return {
        icon: ShieldCheck,
        containerClass: "border-emerald-400/30 bg-gradient-to-r from-emerald-400/10 to-transparent",
        iconClass: "bg-emerald-400/15 text-emerald-300",
      };
    case "ELITE_PERFORMANCE":
      return {
        icon: Sparkles,
        containerClass: "border-sky-400/30 bg-gradient-to-r from-sky-400/10 to-transparent",
        iconClass: "bg-sky-400/15 text-sky-300",
      };
    default:
      return {
        icon: Award,
        containerClass: "border-fuchsia-400/30 bg-gradient-to-r from-fuchsia-400/10 to-transparent",
        iconClass: "bg-fuchsia-400/15 text-fuchsia-300",
      };
  }
}
