import type { FeedListCategory } from "@/modules/feed/types/feed.types";
import { cn } from "@/shared/utils";

const FILTERS = [
  { key: "ALL", label: "Todos" },
  { key: "RESULTS", label: "Resultados" },
  { key: "MVPS", label: "MVPs" },
  { key: "HIGHLIGHTS", label: "Destaques" },
  { key: "TOURNAMENTS", label: "Campeonatos" },
] as const satisfies ReadonlyArray<{ readonly key: FeedListCategory; readonly label: string }>;

type FeedPageFilterPillsProps = {
  readonly activeCategory: FeedListCategory;
  readonly onCategoryChange: (category: FeedListCategory) => void;
};

export function FeedPageFilterPills({
  activeCategory,
  onCategoryChange,
}: FeedPageFilterPillsProps) {
  return (
    <div className="mb-6 flex flex-wrap gap-2">
      {FILTERS.map((filter) => (
        <button
          key={filter.key}
          type="button"
          onClick={() => onCategoryChange(filter.key)}
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
            activeCategory === filter.key
              ? "border-primary bg-primary text-primary-foreground shadow-[0_8px_24px_-8px_color-mix(in_oklab,var(--primary)_60%,transparent)]"
              : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
          )}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
