import { LayoutGrid, Newspaper } from "lucide-react";
import { cn } from "@/shared/utils";

export type PlayerProfileTab = "overview" | "feed";

const TAB_ITEMS = [
  { key: "overview", label: "Visão geral", icon: LayoutGrid },
  { key: "feed", label: "Feed", icon: Newspaper },
] as const satisfies ReadonlyArray<{
  readonly key: PlayerProfileTab;
  readonly label: string;
  readonly icon: typeof LayoutGrid;
}>;

type PlayerProfileTabsProps = {
  readonly activeTab: PlayerProfileTab;
  readonly onTabChange: (tab: PlayerProfileTab) => void;
};

export function PlayerProfileTabs({ activeTab, onTabChange }: PlayerProfileTabsProps) {
  return (
    <div className="mt-6 flex flex-wrap gap-1.5 rounded-2xl border border-border bg-card/60 p-1 backdrop-blur sm:inline-flex">
      {TAB_ITEMS.map(({ key, label, icon: Icon }) => {
        const active = activeTab === key;

        return (
          <button
            key={key}
            type="button"
            onClick={() => onTabChange(key)}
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
