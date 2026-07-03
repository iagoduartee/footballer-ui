import type { SocialCardType } from "@/modules/media-studio/types/social-card.types";

export type MediaCardDefinition = {
  readonly id: SocialCardType;
  readonly title: string;
  readonly subtitle: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly gradient: string;
  readonly accent: string;
  readonly section: "player" | "team";
};

type MediaCardTileSharedProps = {
  readonly card: MediaCardDefinition;
  readonly disabled: boolean;
  readonly loading: boolean;
  readonly onOpen: () => void;
};

export function MediaCardGridTile({ card, disabled, loading, onOpen }: MediaCardTileSharedProps) {
  const Icon = card.icon;

  return (
    <button
      type="button"
      disabled={disabled || loading}
      onClick={onOpen}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card text-left transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
    >
      <div className={`relative aspect-[3/4] w-full bg-gradient-to-br ${card.gradient}`}>
        <div className="pitch-stripes absolute inset-0 opacity-30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center">
          <div
            className={`mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-background/70 ring-1 ring-border ${card.accent}`}
          >
            <Icon className="h-4 w-4" aria-hidden />
          </div>
          <p className="font-display text-xs font-bold uppercase leading-tight tracking-wide">
            {card.title}
          </p>
        </div>
        <span className="absolute right-1.5 top-1.5 rounded-full border border-border/70 bg-background/75 px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-muted-foreground">
          9:16 / 4:5
        </span>
      </div>
      <div className="border-t border-border px-2.5 py-2">
        <p className="truncate text-[11px] font-medium">{card.title}</p>
        <p className="truncate text-[10px] text-muted-foreground">
          {loading ? "..." : disabled ? "Indisponível" : "Visualizar"}
        </p>
      </div>
    </button>
  );
}
