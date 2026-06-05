import { Shield, Trophy, User as UserIcon, Users as UsersIcon } from "lucide-react";
import type { DiscoverEntityCounts, DiscoverTab } from "@/modules/discover/types/discover.types";
import { cn } from "@/shared/utils";

const TAB_ITEMS = [
  { key: "players", label: "Jogadores", icon: UserIcon },
  { key: "coaches", label: "Técnicos", icon: Shield },
  { key: "teams", label: "Times", icon: UsersIcon },
  { key: "tournaments", label: "Campeonatos", icon: Trophy },
] as const satisfies ReadonlyArray<{
  readonly key: DiscoverTab;
  readonly label: string;
  readonly icon: typeof UserIcon;
}>;

type DiscoverTabsProps = {
  readonly activeTab: DiscoverTab;
  readonly counts: DiscoverEntityCounts;
  readonly onTabChange: (tab: DiscoverTab) => void;
};

export function DiscoverTabs({ activeTab, counts, onTabChange }: DiscoverTabsProps) {
  return (
    <div className="mt-5 flex flex-wrap gap-1.5 rounded-2xl border border-border bg-card/60 p-1 backdrop-blur sm:inline-flex">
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
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 text-[10px] font-bold tracking-normal",
                active ? "bg-primary-foreground/20" : "bg-muted text-muted-foreground",
              )}
            >
              {counts[key]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
