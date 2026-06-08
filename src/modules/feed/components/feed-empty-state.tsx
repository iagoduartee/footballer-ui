import { Activity, Loader2 } from "lucide-react";
import { Button } from "@/shared/components/ui/button";

type FeedEmptyStateProps = {
  readonly variant: "loading" | "empty" | "error";
  readonly message?: string | null;
  readonly onRetry?: () => void;
};

export function FeedEmptyState({ variant, message, onRetry }: FeedEmptyStateProps) {
  if (variant === "loading") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 px-6 py-20 text-center lg:py-24">
        <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden />
        <p className="mt-4 text-sm text-muted-foreground">Carregando atividade…</p>
      </div>
    );
  }

  if (variant === "error") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-destructive/30 bg-destructive/5 px-6 py-20 text-center lg:py-24">
        <p className="text-sm text-destructive">
          {message ?? "Não foi possível carregar o feed. Tente novamente."}
        </p>
        {onRetry ? (
          <Button onClick={onRetry} className="mt-4 rounded-full" size="sm" variant="outline">
            Tentar novamente
          </Button>
        ) : null}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 px-6 py-20 text-center lg:py-24">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 ring-1 ring-primary/20">
        <Activity className="h-6 w-6 text-primary" aria-hidden />
      </div>
      <h3 className="mt-4 font-display text-lg font-bold">Nenhuma atividade ainda</h3>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        Quando partidas forem finalizadas, resultados, MVPs e grandes performances aparecerão aqui.
      </p>
    </div>
  );
}
