import type { CSSProperties, KeyboardEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Flag, MapPin, Target, Trophy } from "lucide-react";
import { FutsalPositionBadge } from "@/components/PositionBadge";
import { RatingBadge } from "@/components/RatingBadge";
import { APP_ROUTE_PATHS } from "@/core/auth/role-config";
import { DiscoverPlayerCardMini } from "@/modules/discover/components/discover-player-card-mini";
import type { DiscoverPlayer } from "@/modules/discover/types/discover.types";

type DiscoverPlayerCardProps = {
  readonly player: DiscoverPlayer;
};

const cardGlowStyle: CSSProperties = {
  background: "color-mix(in oklab, var(--primary) 30%, transparent)",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function buildSubtitle(player: DiscoverPlayer): string {
  const parts: string[] = [player.teamName];
  if (player.age != null) parts.push(`${player.age} anos`);
  const location = [player.city, player.state].filter(Boolean).join(", ");
  if (location) parts.push(location);
  return parts.join(" · ");
}

export function DiscoverPlayerCard({ player }: DiscoverPlayerCardProps) {
  const navigate = useNavigate();

  const handleViewProfile = () => {
    navigate(`${APP_ROUTE_PATHS.playerPublicProfile}/${player.id}`);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleViewProfile();
    }
  };

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={handleViewProfile}
      onKeyDown={handleKeyDown}
      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_20px_50px_-20px_color-mix(in_oklab,var(--primary)_40%,transparent)]"
    >
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity group-hover:opacity-100"
        style={cardGlowStyle}
      />
      <div className="relative flex items-start gap-3">
        <div className="relative">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/30 to-primary/5 font-display text-base font-bold ring-1 ring-primary/30">
            {getInitials(player.name)}
          </div>
          {player.averageRating != null && (
            <RatingBadge
              rating={player.averageRating}
              className="absolute -bottom-1.5 -right-1.5"
            />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate font-display text-base font-bold">{player.name}</h3>
            <FutsalPositionBadge value={player.position} />
          </div>
          <div className="mt-0.5 flex items-center gap-1 truncate text-xs text-muted-foreground">
            <MapPin className="h-3 w-3 shrink-0" aria-hidden />
            {buildSubtitle(player)}
          </div>
        </div>
      </div>

      <div className="relative mt-4 grid grid-cols-3 gap-2">
        <DiscoverPlayerCardMini icon={Target} value={player.totalGoals} label="Gols" />
        <DiscoverPlayerCardMini icon={Flag} value={player.totalAssists} label="Assist." />
        <DiscoverPlayerCardMini icon={Trophy} value={player.mvpCount} label="MVPs" />
      </div>

      <div className="relative mt-3 flex items-center justify-between">
        {player.isAvailableForOffers ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_6px_currentColor]" />
            Aberto a propostas
          </span>
        ) : (
          <span className="text-[10px] text-muted-foreground">—</span>
        )}
        <span className="text-[11px] font-semibold text-primary group-hover:underline">
          Ver perfil →
        </span>
      </div>
    </article>
  );
}
