import type { ReactNode } from "react";
import {
  Award,
  Crown,
  Flame,
  Hand,
  Sparkles,
  Star,
  Target,
  Trophy,
} from "lucide-react";
import type { FeedEventType } from "@/modules/feed/types/feed.types";

export type FeedPageCardHeaderMeta = {
  readonly icon: ReactNode;
  readonly tone: string;
  readonly label: string;
};

export function getFeedPageCardHeader(eventType: FeedEventType): FeedPageCardHeaderMeta {
  switch (eventType) {
    case "MATCH_RESULT":
      return {
        icon: <Trophy className="h-5 w-5 text-primary" />,
        tone: "bg-primary/10 text-primary",
        label: "Resultado",
      };
    case "MVP_EARNED":
      return {
        icon: <Star className="h-5 w-5 text-amber-400" />,
        tone: "bg-amber-400/10 text-amber-400",
        label: "MVP",
      };
    case "ACHIEVEMENT_UNLOCKED":
      return {
        icon: <Award className="h-5 w-5 text-fuchsia-400" />,
        tone: "bg-fuchsia-400/10",
        label: "Conquista",
      };
    case "PLAYER_RATING_HIGHLIGHT":
      return {
        icon: <Sparkles className="h-5 w-5 text-sky-400" />,
        tone: "bg-sky-400/10",
        label: "Destaque",
      };
    case "WINNING_STREAK":
      return {
        icon: <Flame className="h-5 w-5 text-orange-400" />,
        tone: "bg-orange-400/10",
        label: "Sequência",
      };
    case "TOURNAMENT_CHAMPION":
      return {
        icon: <Crown className="h-5 w-5 text-amber-400" />,
        tone: "bg-amber-400/10",
        label: "Campeão",
      };
    case "TOURNAMENT_BEST_PLAYER":
      return {
        icon: <Crown className="h-5 w-5 text-primary" />,
        tone: "bg-primary/10",
        label: "Craque",
      };
    case "TOURNAMENT_TOP_SCORER":
      return {
        icon: <Target className="h-5 w-5 text-primary" />,
        tone: "bg-primary/10",
        label: "Artilheiro",
      };
    case "TOURNAMENT_TOP_ASSIST":
      return {
        icon: <Hand className="h-5 w-5 text-sky-400" />,
        tone: "bg-sky-400/10",
        label: "Garçom",
      };
    default:
      return {
        icon: <Sparkles className="h-5 w-5 text-primary" />,
        tone: "bg-primary/10",
        label: "Destaque",
      };
  }
}
