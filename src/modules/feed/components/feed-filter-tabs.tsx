import { Sparkles, Star, Trophy, Zap } from "lucide-react";
import type { FeedListCategory } from "@/modules/feed/types/feed.types";
import { cn } from "@/shared/utils";

const TAB_ITEMS = [
  { key: "ALL", label: "Todos", icon: Zap },
  { key: "RESULTS", label: "Resultados", icon: Trophy },
  { key: "MVPS", label: "MVPs", icon: Star },
  { key: "HIGHLIGHTS", label: "Destaques", icon: Sparkles },
  { key: "TOURNAMENTS", label: "Campeonatos", icon: Trophy },
] as const satisfies ReadonlyArray<{
  readonly key: FeedListCategory;
  readonly label: string;
  readonly icon: typeof Trophy;
}>;

type FeedFilterTabsProps = {
  readonly activeCategory: FeedListCategory;
  readonly onCategoryChange: (category: FeedListCategory) => void;
};

export function FeedFilterTabs({ activeCategory, onCategoryChange }: FeedFilterTabsProps) {
  return (
    <div className="mt-5 flex flex-wrap gap-1.5 rounded-2xl border border-border bg-card/60 p-1 backdrop-blur sm:inline-flex">
      {TAB_ITEMS.map(({ key, label, icon: Icon }) => {
        const active = activeCategory === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onCategoryChange(key)}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold uppercase tracking-[0.15em] transition-all",
              active
                ? "bg-primary text-primary-foreground shadow-[0_8px_24px_-8px_color-mix(in_oklab,var(--primary)_60%,transparent)]"
                : "text-muted-foreground hover:bg-accent/40 hover:text-foreground",
            )}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden />
            {label}
          </button>
        );
      })}
    </div>
  );
}
