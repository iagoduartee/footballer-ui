import { Filter, Loader2, Search } from "lucide-react";
import type { DiscoverTab } from "@/modules/discover/types/discover.types";
import { Button } from "@/shared/components/ui/button";

type DiscoverEmptyStateProps = {
  readonly variant: "loading" | "empty" | "error" | "idle";
  readonly tab?: DiscoverTab;
  readonly message?: string | null;
  readonly onReset?: () => void;
};

const ENTITY_LABELS: Record<DiscoverTab, string> = {
  players: "jogador",
  coaches: "técnico",
  teams: "time",
  tournaments: "campeonato",
};

const IDLE_MESSAGES: Record<DiscoverTab, { title: string; description: string }> = {
  players: {
    title: "Encontre o próximo reforço",
    description: "Busque por nome ou ajuste os filtros ao lado para descobrir jogadores na rede.",
  },
  coaches: {
    title: "Encontre técnicos",
    description: "Digite um termo de busca para encontrar técnicos na rede Footballer+.",
  },
  teams: {
    title: "Encontre times",
    description: "Digite um termo de busca para encontrar times na rede Footballer+.",
  },
  tournaments: {
    title: "Encontre campeonatos",
    description: "Digite um termo de busca para encontrar campeonatos na rede Footballer+.",
  },
};

export function DiscoverEmptyState({
  variant,
  tab = "players",
  message,
  onReset,
}: DiscoverEmptyStateProps) {
  const entityLabel = ENTITY_LABELS[tab];
  const idleCopy = IDLE_MESSAGES[tab];

  if (variant === "loading") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 px-6 py-20 text-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden />
        <p className="mt-4 text-sm text-muted-foreground">Buscando…</p>
      </div>
    );
  }

  if (variant === "error") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-destructive/30 bg-destructive/5 px-6 py-20 text-center">
        <p className="text-sm text-destructive">{message ?? "Erro ao buscar."}</p>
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
        <h3 className="mt-4 font-display text-lg font-bold">{idleCopy.title}</h3>
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">{idleCopy.description}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 px-6 py-20 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 ring-1 ring-primary/20">
        <Filter className="h-6 w-6 text-primary" aria-hidden />
      </div>
      <h3 className="mt-4 font-display text-lg font-bold">
        Nenhum {entityLabel} encontrado
      </h3>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        Ajuste os filtros ou tente outro termo de busca.
      </p>
      {onReset ? (
        <Button onClick={onReset} className="mt-4 rounded-full" size="sm">
          Limpar filtros
        </Button>
      ) : null}
    </div>
  );
}
