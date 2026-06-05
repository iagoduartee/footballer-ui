import { ArrowUpDown, Search, Sparkles } from "lucide-react";
import { DiscoverSelectField } from "@/modules/discover/components/discover-select-field";
import type { DiscoverSort } from "@/modules/discover/types/discover.types";

const SORT_OPTIONS = [
  { value: "rating_desc", label: "Nota ↓" },
  { value: "rating_asc", label: "Nota ↑" },
  { value: "name_asc", label: "Nome A–Z" },
] as const;

type DiscoverPageHeaderProps = {
  readonly total: number;
  readonly isTruncated: boolean;
  readonly playersCount: number;
  readonly query: string;
  readonly sort: DiscoverSort | "";
  readonly onQueryChange: (value: string) => void;
  readonly onSortChange: (sort: DiscoverSort | "") => void;
};

export function DiscoverPageHeader({
  total,
  isTruncated,
  playersCount,
  query,
  sort,
  onQueryChange,
  onSortChange,
}: DiscoverPageHeaderProps) {
  const truncationHint =
    isTruncated && playersCount > 0
      ? ` · mostrando até ${playersCount} de ${total}`
      : "";

  return (
    <header className="mb-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
            <Sparkles className="h-3 w-3" aria-hidden />
            Scouting
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight">
            Descobrir Jogadores
          </h1>
          <p className="text-sm text-muted-foreground">
            {total} {total === 1 ? "resultado" : "resultados"}
            {truncationHint} · filtros para encontrar o próximo reforço.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <input
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Buscar jogadores ou times"
              className="h-10 w-full rounded-xl border border-border bg-card pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:w-72"
            />
          </div>
          <DiscoverSelectField
            variant="header"
            value={sort}
            onValueChange={(next) => onSortChange(next as DiscoverSort | "")}
            options={[...SORT_OPTIONS]}
            ariaLabel="Ordenar resultados"
            allowEmpty
            emptyLabel="Padrão"
            placeholder="Ordenar"
            leadingIcon={<ArrowUpDown className="h-4 w-4" aria-hidden />}
            className="sm:min-w-[9.5rem]"
          />
        </div>
      </div>
    </header>
  );
}
