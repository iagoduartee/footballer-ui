import type { LucideIcon } from "lucide-react";

type DiscoverPlayerCardMiniProps = {
  readonly icon: LucideIcon;
  readonly value: number;
  readonly label: string;
};

export function DiscoverPlayerCardMini({ icon: Icon, value, label }: DiscoverPlayerCardMiniProps) {
  return (
    <div className="rounded-xl border border-border bg-background/40 px-2 py-1.5 text-center">
      <Icon className="mx-auto h-3 w-3 text-primary" aria-hidden />
      <div className="mt-0.5 font-display text-sm font-extrabold tabular-nums">{value}</div>
      <div className="text-[9px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
        {label}
      </div>
    </div>
  );
}
