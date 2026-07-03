import { Link2, Share2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/shared/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { entityPaths } from "@/shared/navigation/entity-paths";

type PlayerProfileShareActionProps = {
  readonly playerId: string;
  readonly playerName: string;
};

function buildPublicPlayerProfileUrl(playerId: string): string {
  const path = entityPaths.player(playerId);
  if (typeof window === "undefined") {
    return path;
  }
  return `${window.location.origin}${path}`;
}

function canUseNativeShare(): boolean {
  return typeof navigator !== "undefined" && typeof navigator.share === "function";
}

export function PlayerProfileShareAction({
  playerId,
  playerName,
}: PlayerProfileShareActionProps) {
  const profileUrl = buildPublicPlayerProfileUrl(playerId);
  const nativeShareAvailable = canUseNativeShare();

  const handleCopyUrl = async () => {
    if (typeof navigator === "undefined" || !navigator.clipboard) {
      toast.error("Não foi possível copiar o link");
      return;
    }

    try {
      await navigator.clipboard.writeText(profileUrl);
      toast.success("Copiado para a área de transferência");
    } catch {
      toast.error("Não foi possível copiar o link");
    }
  };

  const handleShare = async () => {
    if (!nativeShareAvailable) {
      toast.error("Compartilhamento nativo não disponível neste dispositivo");
      return;
    }

    try {
      await navigator.share({
        title: `${playerName} · Footballer+`,
        url: profileUrl,
      });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }
      toast.error("Não foi possível compartilhar o perfil");
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="sm" variant="ghost" className="w-full rounded-full sm:w-auto">
          <Share2 className="mr-1.5 h-3.5 w-3.5" />
          Compartilhar perfil
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuItem
          onClick={() => void handleShare()}
          disabled={!nativeShareAvailable}
        >
          <Share2 className="h-4 w-4" />
          Compartilhar
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => void handleCopyUrl()}>
          <Link2 className="h-4 w-4" />
          Copiar URL
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
