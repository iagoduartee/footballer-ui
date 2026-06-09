import { Sparkles } from "lucide-react";
import { Card } from "@/shared/components/ui/card";

export function FeedPageEmptyState() {
  return (
    <Card className="flex flex-col items-center gap-2 rounded-2xl border-dashed border-border/60 bg-card/40 p-10 text-center">
      <Sparkles className="h-6 w-6 text-muted-foreground" aria-hidden />
      <p className="text-sm font-medium">Nada por aqui ainda</p>
      <p className="text-xs text-muted-foreground">
        Tente outro filtro ou volte mais tarde — novos destaques aparecem em tempo real.
      </p>
    </Card>
  );
}
