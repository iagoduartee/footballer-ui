import type { LucideIcon } from "lucide-react";
import { cn } from "@/shared/utils";

type PostMatchStatChipTone = "primary" | "gold" | "info";

type PostMatchStatChipProps = {
  readonly icon: LucideIcon;
  readonly label: string;
  readonly value: string | number;
  readonly tone: PostMatchStatChipTone;
};

const TONE_CLASSES: Record<PostMatchStatChipTone, string> = {
  gold: "ring-warning/30 from-warning/15 text-warning",
  info: "ring-info/30 from-info/15 text-info",
  primary: "ring-primary/30 from-primary/15 text-primary",
};

export function PostMatchStatChip({ icon: Icon, label, value, tone }: PostMatchStatChipProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-border bg-gradient-to-br to-transparent px-3 py-2.5 text-center ring-1",
        TONE_CLASSES[tone],
      )}
    >
      <Icon className="mx-auto h-4 w-4" aria-hidden />
      <div className="mt-1 font-display text-xl font-extrabold tabular-nums text-foreground">
        {value}
      </div>
      <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </div>
    </div>
  );
}
