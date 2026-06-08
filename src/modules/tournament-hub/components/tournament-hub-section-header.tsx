import type { ComponentType } from "react";

type TournamentHubSectionHeaderProps = {
  readonly icon: ComponentType<{ className?: string }>;
  readonly title: string;
  readonly subtitle?: string;
  readonly badge?: string;
};

export function TournamentHubSectionHeader({
  icon: Icon,
  title,
  subtitle,
  badge,
}: TournamentHubSectionHeaderProps) {
  return (
    <div className="mb-3 flex items-end justify-between gap-2">
      <div>
        <h2 className="inline-flex items-center gap-1.5 font-display text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          <Icon className="h-3.5 w-3.5 text-primary" aria-hidden />
          {title}
        </h2>
        {subtitle ? <p className="text-[11px] text-muted-foreground/70">{subtitle}</p> : null}
      </div>
      {badge ? (
        <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-bold text-primary">
          {badge}
        </span>
      ) : null}
    </div>
  );
}
