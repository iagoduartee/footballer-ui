import { FutsalPositionBadge } from "@/components/PositionBadge";
import { RatingBadge } from "@/components/RatingBadge";
import {
  EntityInitials,
  toInitials,
} from "@/modules/global-search/components/results/entity-initials";
import type { GlobalSearchPlayer } from "@/modules/global-search/types/global-search.types";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/components/ui/avatar";

type PlayerSearchResultRowProps = {
  readonly player: GlobalSearchPlayer;
};

export function PlayerSearchResultRow({ player }: PlayerSearchResultRowProps) {
  const avatarUrl = player.avatarUrl?.trim();

  return (
    <>
      {avatarUrl ? (
        <Avatar className="h-10 w-10 shrink-0 ring-1 ring-primary/30">
          <AvatarImage src={avatarUrl} alt={player.name} />
          <AvatarFallback className="bg-gradient-to-br from-primary/30 to-primary/5 text-xs font-bold">
            {toInitials(player.name)}
          </AvatarFallback>
        </Avatar>
      ) : (
        <EntityInitials name={player.name} size="lg" tone="gradient" />
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="truncate text-sm font-semibold text-foreground">{player.name}</span>
          <FutsalPositionBadge value={player.position} />
        </div>
        <div className="mt-0.5 truncate text-[11px] text-muted-foreground">{player.teamName}</div>
      </div>
      <RatingBadge rating={player.averageRating} />
    </>
  );
}
