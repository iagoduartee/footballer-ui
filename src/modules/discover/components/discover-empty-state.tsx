import { Filter, Loader2, Search } from "lucide-react";
import { Button } from "@/shared/components/ui/button";

type DiscoverEmptyStateProps = {
  readonly variant: "loading" | "empty" | "error" | "idle";
  readonly message?: string | null;
  readonly onReset?: () => void;
};

export function DiscoverEmptyState({ variant, message, onReset }: DiscoverEmptyStateProps) {
  if (variant === "loading") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 px-6 py-20 text-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden />
        <p className="mt-4 text-sm text-muted-foreground">Buscando jogadores…</p>
      </div>
    );
  }

  if (variant === "error") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-destructive/30 bg-destructive/5 px-6 py-20 text-center">
        <p className="text-sm text-destructive">{message ?? "Erro ao buscar jogadores."}</p>
        {onReset ? (
          <Button onClick={onReset} className="mt-4 rounded-full" size="sm" variant="outline">
            Limpar filtros
          </Button>
        ) : null}
      </div>
    );
  }

  if (variant === "idle") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 px-6 py-20 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 ring-1 ring-primary/20">
          <Search className="h-6 w-6 text-primary" aria-hidden />
        </div>
        <h3 className="mt-4 font-display text-lg font-bold">Encontre o próximo reforço</h3>
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
          Busque por nome ou ajuste os filtros ao lado para descobrir jogadores na rede.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 px-6 py-20 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 ring-1 ring-primary/20">
        <Filter className="h-6 w-6 text-primary" aria-hidden />
      </div>
      <h3 className="mt-4 font-display text-lg font-bold">Nenhum jogador encontrado</h3>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        Ajuste os filtros para descobrir mais talentos na rede.
      </p>
      {onReset ? (
        <Button onClick={onReset} className="mt-4 rounded-full" size="sm">
          Limpar filtros
        </Button>
      ) : null}
    </div>
  );
}
