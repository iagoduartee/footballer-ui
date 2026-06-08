import { EntityLink } from "@/shared/components/navigation/entity-link";
import { entityPaths } from "@/shared/navigation/entity-paths";

type FeedPlayerProfileLinkProps = {
  readonly playerId: string;
};

export function FeedPlayerProfileLink({ playerId }: FeedPlayerProfileLinkProps) {
  return (
    <EntityLink
      to={entityPaths.player(playerId)}
      className="text-[11px] font-semibold hover:underline"
      onClick={(event) => event.stopPropagation()}
    >
      Ver perfil →
    </EntityLink>
  );
}
