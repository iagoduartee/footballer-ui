import { useState } from "react";
import { Award, Loader2, Star, Target, TrendingUp, Trophy } from "lucide-react";
import { PositionBadge, parseFutsalPosition } from "@/components/PositionBadge";
import { RatingBadge } from "@/components/RatingBadge";
import { EntityLink } from "@/shared/components/navigation/entity-link";
import { entityPaths } from "@/shared/navigation/entity-paths";
import { TournamentHubEmptyState } from "@/modules/tournament-hub/components/tournament-hub-empty-state";
import { TournamentHubSectionHeader } from "@/modules/tournament-hub/components/tournament-hub-section-header";
import type {
  TournamentHubRankingEntry,
  TournamentHubRankings,
  TournamentHubRankTab,
} from "@/modules/tournament-hub/types/tournament-hub.types";
import { cn } from "@/shared/utils";

const RANKING_VISIBLE_COUNT = 5;

const RANKING_LIST_SCROLL_CLASS = cn(
  "overflow-y-auto scroll-smooth overscroll-y-contain pr-0.5",
  "[scrollbar-width:thin] [scrollbar-color:color-mix(in_oklab,var(--border)_80%,transparent)_transparent]",
  "[&::-webkit-scrollbar]:w-1.5",
  "[&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent",
  "[&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border/80",
  "hover:[&::-webkit-scrollbar-thumb]:bg-muted-foreground/35",
);

const RANK_TABS: readonly {
  readonly id: TournamentHubRankTab;
  readonly label: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly suffix: string;
}[] = [
  { id: "scorers", label: "Artilheiros", icon: Target, suffix: "gols" },
  { id: "assists", label: "Assistências", icon: Award, suffix: "ass." },
  { id: "mvps", label: "MVPs", icon: Star, suffix: "MVPs" },
  { id: "ratings", label: "Nota", icon: TrendingUp, suffix: "média" },
];

type RankingRowItemProps = {
  readonly row: TournamentHubRankingEntry;
  readonly index: number;
  readonly suffix: string;
  readonly isRating: boolean;
};

function RankingRowItem({ row, index, suffix, isRating }: RankingRowItemProps) {
  const position = row.position ? parseFutsalPosition(row.position) : null;

  return (
    <li className="flex items-center gap-2 rounded-xl border border-border bg-background/40 p-2">
      <span
        className={cn(
          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold",
          index === 1
            ? "bg-amber-400/20 text-amber-300"
            : index === 2
              ? "bg-slate-300/15 text-slate-200"
              : index === 3
                ? "bg-orange-400/15 text-orange-300"
                : "bg-muted text-muted-foreground",
        )}
      >
        {index}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex min-w-0 items-center gap-1.5">
          <EntityLink
            to={entityPaths.player(row.playerId)}
            className="truncate text-xs font-semibold"
          >
            {row.playerName}
          </EntityLink>
          {position ? <PositionBadge position={position} /> : null}
        </div>
        <EntityLink
          to={entityPaths.team(row.teamId)}
          className="truncate text-[10px] text-muted-foreground"
        >
          {row.teamName}
        </EntityLink>
      </div>
      {isRating ? (
        <RatingBadge rating={row.value} />
      ) : (
        <span className="font-mono text-sm font-bold tabular-nums text-primary">
          {row.value}
          <span className="ml-1 text-[10px] font-medium text-muted-foreground">{suffix}</span>
        </span>
      )}
    </li>
  );
}

type TournamentHubRankingsSectionProps = {
  readonly rankings: TournamentHubRankings | undefined;
  readonly isLoading: boolean;
};

export function TournamentHubRankingsSection({
  rankings,
  isLoading,
}: TournamentHubRankingsSectionProps) {
  const [tab, setTab] = useState<TournamentHubRankTab>("scorers");
  const rows = rankings?.[tab] ?? [];
  const suffix = RANK_TABS.find((item) => item.id === tab)?.suffix ?? "";

  return (
    <section className="rounded-2xl border border-border bg-card p-4">
      <TournamentHubSectionHeader icon={Trophy} title="Rankings" subtitle="Destaques individuais" />
      <div
        role="tablist"
        aria-label="Categorias de ranking"
        className={cn(
          "flex flex-nowrap gap-1.5 overflow-x-auto scroll-smooth rounded-xl border border-border/60 bg-background/40 p-1 backdrop-blur-sm",
          "[scrollbar-width:thin] [scrollbar-color:color-mix(in_oklab,var(--border)_80%,transparent)_transparent]",
          "[&::-webkit-scrollbar]:h-1",
          "[&::-webkit-scrollbar-track]:mx-1 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent",
          "[&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border/80",
          "hover:[&::-webkit-scrollbar-thumb]:bg-muted-foreground/35",
        )}
      >
        {RANK_TABS.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={cn(
                "inline-flex shrink-0 snap-start items-center gap-1.5 rounded-lg px-3 py-2 text-[11px] font-bold uppercase tracking-[0.12em] transition-all",
                active
                  ? "bg-primary text-primary-foreground shadow-[0_6px_20px_-8px_color-mix(in_oklab,var(--primary)_55%,transparent)]"
                  : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
              )}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
              {item.label}
            </button>
          );
        })}
      </div>
      {isLoading ? (
        <div className="flex items-center justify-center py-6">
          <Loader2 className="h-5 w-5 animate-spin text-primary" aria-hidden />
        </div>
      ) : rows.length === 0 ? (
        <TournamentHubEmptyState text="Sem dados ainda." />
      ) : (
        <ol
          className={cn(
            "mt-3 space-y-1.5",
            RANKING_LIST_SCROLL_CLASS,
            rows.length > RANKING_VISIBLE_COUNT && "max-h-[17.75rem]",
          )}
          role="list"
          aria-label={`Top ${rows.length} do ranking`}
        >
          {rows.map((row, index) => (
            <RankingRowItem
              key={`${row.playerId}-${row.teamId}`}
              row={row}
              index={index + 1}
              suffix={suffix}
              isRating={tab === "ratings"}
            />
          ))}
        </ol>
      )}
    </section>
  );
}
