import { useState, type KeyboardEvent, type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { UserMinus } from "lucide-react";
import { PositionBadge } from "./PositionBadge";
import { Button } from "@/shared/components/ui/button";
import { EntityLink } from "@/shared/components/navigation/entity-link";
import { entityPaths } from "@/shared/navigation/entity-paths";
import type { TeamPageRosterPlayer } from "@/modules/team/types/team-page.types";
import { cn, formatPlayerFootLabel } from "@/shared/utils";

type MembersTableProps = {
  members: TeamPageRosterPlayer[];
  onRemovePlayer?: (rosterPlayerId: string) => void | Promise<void>;
  removingPlayerId?: string | null;
};

export function MembersTable({ members, onRemovePlayer, removingPlayerId }: MembersTableProps) {
  const navigate = useNavigate();
  const [confirmingRemoveId, setConfirmingRemoveId] = useState<string | null>(null);

  const handleRemoveClick = async (
    event: MouseEvent<HTMLButtonElement>,
    rosterPlayerId: string,
  ) => {
    event.stopPropagation();

    if (!onRemovePlayer) return;

    if (confirmingRemoveId !== rosterPlayerId) {
      setConfirmingRemoveId(rosterPlayerId);
      return;
    }

    setConfirmingRemoveId(null);
    await onRemovePlayer(rosterPlayerId);
  };

  const handleRowClick = (playerId: string) => {
    navigate(entityPaths.player(playerId));
  };

  const handleRowKeyDown = (event: KeyboardEvent<HTMLTableRowElement>, playerId: string) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleRowClick(playerId);
    }
  };

  const showActions = Boolean(onRemovePlayer);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="w-12 px-3 py-2.5 text-left font-medium">#</th>
              <th className="px-3 py-2.5 text-left font-medium">Jogador</th>
              <th className="px-3 py-2.5 text-left font-medium">Pos</th>
              <th className="hidden px-3 py-2.5 text-left font-medium sm:table-cell">Pé</th>
              <th className="hidden px-3 py-2.5 text-right font-medium md:table-cell">Altura</th>
              {showActions && (
                <th className="w-[1%] whitespace-nowrap px-3 py-2.5 text-right font-medium">
                  Acoes
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {members.map((m) => (
              <tr
                key={m.id}
                role="link"
                tabIndex={0}
                aria-label={`Ver perfil de ${m.user.name}`}
                onClick={() => handleRowClick(m.id)}
                onKeyDown={(event) => handleRowKeyDown(event, m.id)}
                className={cn(
                  "cursor-pointer transition-colors hover:bg-accent/40 focus-visible:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset",
                )}
              >
                <td className="px-3 py-3 font-mono text-sm font-semibold text-muted-foreground">
                  {m.id.slice(0, 2).toUpperCase()}
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-semibold">
                      {m.user.name
                        .split(" ")
                        .map((s) => s[0])
                        .slice(0, 2)
                        .join("")}
                    </div>
                    <EntityLink
                      to={entityPaths.player(m.id)}
                      className="font-medium"
                      onClick={(event) => event.stopPropagation()}
                    >
                      {m.user.name}
                    </EntityLink>
                  </div>
                </td>
                <td className="px-3 py-3">
                  <PositionBadge position={m.position} />
                </td>
                <td className="hidden px-3 py-3 text-xs text-muted-foreground sm:table-cell">
                  {formatPlayerFootLabel(m.foot)}
                </td>
                <td className="hidden px-3 py-3 text-right font-mono text-xs tabular-nums text-muted-foreground md:table-cell">
                  {m.height} cm
                </td>
                {showActions && onRemovePlayer && (
                  <td className="px-3 py-3 text-right">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={Boolean(removingPlayerId)}
                      onClick={(event) => void handleRemoveClick(event, m.id)}
                      className="border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive"
                    >
                      <UserMinus className="mr-1.5 h-3.5 w-3.5" />
                      {confirmingRemoveId === m.id ? "Confirmar?" : "Remover"}
                    </Button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
