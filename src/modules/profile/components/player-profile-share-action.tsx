import { Share2 } from "lucide-react";
import { Button } from "@/shared/components/ui/button";

type PlayerProfileShareActionProps = {
  readonly playerName: string;
};

async function copyProfileLink(url: string): Promise<void> {
  if (typeof navigator !== "undefined" && navigator.clipboard) {
    await navigator.clipboard.writeText(url);
  }
}

export function PlayerProfileShareAction({ playerName }: PlayerProfileShareActionProps) {
  const handleShare = () => {
    const url = typeof window !== "undefined" ? window.location.href : "";

    if (typeof navigator !== "undefined" && navigator.share) {
      navigator
        .share({ title: `${playerName} · Footballer+`, url })
        .catch(() => {
          void copyProfileLink(url);
        });
      return;
    }

    void copyProfileLink(url);
  };

  return (
    <Button size="sm" variant="ghost" onClick={handleShare} className="rounded-full">
      <Share2 className="mr-1.5 h-3.5 w-3.5" />
      Compartilhar perfil
    </Button>
  );
}
