import { differenceInYears, parseISO } from "date-fns";
import { Loader2, Search, UserPlus } from "lucide-react";
import { PositionBadge } from "@/components/PositionBadge";
import type { PlayerProfileSearchApiItem } from "@/modules/discover/services/discover-player-search.service";
import { cn } from "@/shared/utils";
import type { Position } from "@/shared/types";

const POSITION_SET = new Set<string>(["Goleiro", "Fixo", "Ala Esquerda", "Ala Direita", "Pivo"]);

function toPosition(value: string): Position | null {
  return POSITION_SET.has(value) ? (value as Position) : null;
}

function ageFromBirthdate(birthdate: string): number | null {
  try {
    const d = parseISO(birthdate);
    if (Number.isNaN(d.getTime())) return null;
    return differenceInYears(new Date(), d);
  } catch {
    return null;
  }
}

function initials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("");
}

type PlayerSearchResultsProps = {
  query: string;
  results: PlayerProfileSearchApiItem[];
  onSelect: (item: PlayerProfileSearchApiItem) => void;
  maxResults?: number;
  isLoading?: boolean;
  errorMessage?: string | null;
};

export function PlayerSearchResults({
  query,
  results,
  onSelect,
  maxResults = 6,
  isLoading = false,
  errorMessage = null,
}: PlayerSearchResultsProps) {
  if (!query.trim()) return null;

  const visible = results.slice(0, maxResults);
  const positionColumn = (item: PlayerProfileSearchApiItem) => {
    const pos = toPosition(String(item.player.position));
    if (pos) {
      return <PositionBadge position={pos} />;
    }
    return (
      <span className="inline-flex h-6 max-w-[7rem] shrink-0 items-center justify-center truncate rounded-md border border-border bg-muted/50 px-1.5 text-[11px] font-semibold text-muted-foreground">
        {item.player.position}
      </span>
    );
  };

  const secondaryLine = (item: PlayerProfileSearchApiItem) => {
    const parts: string[] = [];
    parts.push(item.team?.name ?? "Sem clube");
    const age = ageFromBirthdate(item.player.user.birthdate);
    if (age !== null) parts.push(`${age} anos`);
    const handle = item.player.user.username?.trim() ?? "";
    if (handle) parts.push(handle);
    else if (item.player.user.email) parts.push(item.player.user.email);
    return parts.join(" · ");
  };

  return (
    <div className="absolute left-0 right-0 top-full z-20 mt-1 overflow-hidden rounded-md border border-border bg-popover shadow-lg">
      <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-3 py-1.5">
        <Search className="h-3 w-3 text-muted-foreground" aria-hidden />
        <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          {isLoading
            ? "Buscando..."
            : `${results.length} ${results.length === 1 ? "resultado" : "resultados"} para "${query}"`}
        </span>
      </div>

      {errorMessage ? (
        <div className="px-3 py-4 text-center text-xs text-destructive">{errorMessage}</div>
      ) : isLoading ? (
        <div className="flex items-center justify-center gap-2 px-3 py-6 text-xs text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          Carregando jogadores...
        </div>
      ) : visible.length === 0 ? (
        <div className="px-3 py-4 text-center text-xs text-muted-foreground">
          Nenhum jogador encontrado para esta busca.
        </div>
      ) : (
        <ul className="max-h-72 divide-y divide-border overflow-y-auto">
          {visible.map((item) => (
            <li key={item.player.id}>
              <button
                type="button"
                onClick={() => onSelect(item)}
                className="flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-accent/60 focus:bg-accent focus:outline-none"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-semibold">
                  {initials(item.player.user.name)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{item.player.user.name}</div>
                  <div className="mt-0.5 truncate text-[11px] text-muted-foreground">
                    {secondaryLine(item)}
                  </div>
                </div>
                <div className={cn("flex shrink-0 items-center gap-2")}>
                  {positionColumn(item)}
                  <UserPlus className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}

      {!isLoading && !errorMessage && results.length > maxResults && (
        <div className="border-t border-border bg-muted/30 px-3 py-1.5 text-center text-[10px] uppercase tracking-widest text-muted-foreground">
          + {results.length - maxResults} a mais
        </div>
      )}
    </div>
  );
}
