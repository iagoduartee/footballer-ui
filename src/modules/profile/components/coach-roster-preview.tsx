import { EntityLink } from "@/shared/components/navigation/entity-link";
import { entityPaths } from "@/shared/navigation/entity-paths";
import { PositionBadge } from "@/components/PositionBadge";
import type { ProfilePlayer } from "@/modules/profile/services/profile.service";

type CoachRosterPreviewProps = {
  readonly roster: readonly ProfilePlayer[];
};

function initialsFromName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function CoachRosterPreview({ roster }: CoachRosterPreviewProps) {
  if (roster.length === 0) {
    return (
      <p className="mt-3 text-sm text-muted-foreground">Nenhum jogador no elenco atual.</p>
    );
  }

  return (
    <ul className="mt-3 space-y-2">
      {roster.map((player) => (
        <li key={player.id}>
          <EntityLink
            to={entityPaths.player(player.id)}
            className="flex items-center gap-3 rounded-lg border border-border/60 px-3 py-2 hover:bg-accent/40"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold">
              {initialsFromName(player.user.name)}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">{player.user.name}</div>
              <div className="text-xs text-muted-foreground">
                {player.user.username ? `@${player.user.username}` : "Sem username"}
              </div>
            </div>
            <PositionBadge position={player.position} />
          </EntityLink>
        </li>
      ))}
    </ul>
  );
}
