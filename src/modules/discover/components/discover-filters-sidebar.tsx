import { SlidersHorizontal } from "lucide-react";
import { formatPositionLabel } from "@/components/PositionBadge";
import { DiscoverSelectField } from "@/modules/discover/components/discover-select-field";
import {
  BRAZILIAN_STATES,
  DISCOVER_INITIAL_MIN_RATING,
  DISCOVER_MAX_AGE_SLIDER,
  DISCOVER_MAX_ASSISTS,
  DISCOVER_MAX_GOALS,
  DISCOVER_MAX_RATING,
  DISCOVER_MIN_AGE,
  DISCOVER_POSITIONS,
} from "@/modules/discover/types/discover.types";
import type { BrazilianStateApi } from "@/modules/discover/types/discover-players.api.types";
import { Checkbox } from "@/shared/components/ui/checkbox";
import { Slider } from "@/shared/components/ui/slider";
import { cn } from "@/shared/utils";
import type { Position } from "@/shared/types";

type DiscoverFiltersSidebarProps = {
  readonly positions: readonly Position[];
  readonly minRating: number;
  readonly minGoals: number;
  readonly minAssists: number;
  readonly maxAge: number;
  readonly city: string;
  readonly state: BrazilianStateApi | "";
  readonly onlyAvailable: boolean;
  readonly onlyWithAchievements: boolean;
  readonly onTogglePosition: (position: Position) => void;
  readonly onMinRatingChange: (value: number) => void;
  readonly onMinGoalsChange: (value: number) => void;
  readonly onMinAssistsChange: (value: number) => void;
  readonly onMaxAgeChange: (value: number) => void;
  readonly onCityChange: (value: string) => void;
  readonly onStateChange: (value: BrazilianStateApi | "") => void;
  readonly onOnlyAvailableChange: (value: boolean) => void;
  readonly onOnlyWithAchievementsChange: (value: boolean) => void;
  readonly onReset: () => void;
};

export function DiscoverFiltersSidebar({
  positions,
  minRating,
  minGoals,
  minAssists,
  maxAge,
  city,
  state,
  onlyAvailable,
  onlyWithAchievements,
  onTogglePosition,
  onMinRatingChange,
  onMinGoalsChange,
  onMinAssistsChange,
  onMaxAgeChange,
  onCityChange,
  onStateChange,
  onOnlyAvailableChange,
  onOnlyWithAchievementsChange,
  onReset,
}: DiscoverFiltersSidebarProps) {
  return (
    <aside className="sticky top-20 h-fit space-y-5 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-primary" aria-hidden />
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Filtros
          </h2>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="text-[11px] font-semibold text-primary hover:underline"
        >
          Limpar
        </button>
      </div>

      <div>
        <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
          Posição
        </div>
        <div className="flex flex-wrap gap-1.5">
          {DISCOVER_POSITIONS.map((position) => {
            const isActive = positions.includes(position);
            return (
              <button
                key={position}
                type="button"
                onClick={() => onTogglePosition(position)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors",
                  isActive
                    ? "border-primary bg-primary/15 text-primary"
                    : "border-border text-muted-foreground hover:border-border/80",
                )}
              >
                {formatPositionLabel(position)}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Nota mínima
          </span>
          <span className="font-mono text-xs font-bold text-primary">
            {minRating <= DISCOVER_INITIAL_MIN_RATING ? "Qualquer" : minRating.toFixed(1)}
          </span>
        </div>
        <Slider
          min={DISCOVER_INITIAL_MIN_RATING}
          max={DISCOVER_MAX_RATING}
          step={0.1}
          value={[minRating]}
          onValueChange={([value]) => onMinRatingChange(value)}
        />
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Gols mínimos
          </span>
          <span className="font-mono text-xs font-bold text-primary">{minGoals}</span>
        </div>
        <Slider
          min={0}
          max={DISCOVER_MAX_GOALS}
          step={1}
          value={[minGoals]}
          onValueChange={([value]) => onMinGoalsChange(value)}
        />
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Assistências mín.
          </span>
          <span className="font-mono text-xs font-bold text-primary">{minAssists}</span>
        </div>
        <Slider
          min={0}
          max={DISCOVER_MAX_ASSISTS}
          step={1}
          value={[minAssists]}
          onValueChange={([value]) => onMinAssistsChange(value)}
        />
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Idade máx.
          </span>
          <span className="font-mono text-xs font-bold text-primary">
            {maxAge >= DISCOVER_MAX_AGE_SLIDER ? "Qualquer" : maxAge}
          </span>
        </div>
        <Slider
          min={DISCOVER_MIN_AGE}
          max={DISCOVER_MAX_AGE_SLIDER}
          step={1}
          value={[maxAge]}
          onValueChange={([value]) => onMaxAgeChange(value)}
        />
      </div>

      <div>
        <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
          Cidade
        </div>
        <input
          type="text"
          value={city}
          onChange={(e) => onCityChange(e.target.value)}
          placeholder="Ex.: São Paulo"
          className="h-9 w-full rounded-lg border border-border bg-background px-2 text-base focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary md:text-sm"
        />
      </div>

      <div>
        <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
          Estado (UF)
        </div>
        <DiscoverSelectField
          variant="sidebar"
          value={state}
          onValueChange={(next) => onStateChange(next as BrazilianStateApi | "")}
          options={BRAZILIAN_STATES.map((uf) => ({ value: uf, label: uf }))}
          allowEmpty
          emptyLabel="Todas"
          placeholder="Todas"
          ariaLabel="Filtrar por estado"
        />
      </div>

      <label className="flex items-center gap-2 text-xs text-foreground">
        <Checkbox
          checked={onlyAvailable}
          onCheckedChange={(checked) => onOnlyAvailableChange(checked === true)}
        />
        Disponível para propostas
      </label>
      <label className="flex items-center gap-2 text-xs text-foreground">
        <Checkbox
          checked={onlyWithAchievements}
          onCheckedChange={(checked) => onOnlyWithAchievementsChange(checked === true)}
        />
        Apenas com conquistas
      </label>
    </aside>
  );
}
