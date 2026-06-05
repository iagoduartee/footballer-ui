import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type GlobalSearchSectionProps = {
  readonly label: string;
  readonly icon: LucideIcon;
  readonly count: number;
  readonly children: ReactNode;
};

export function GlobalSearchSection({
  label,
  icon: Icon,
  count,
  children,
}: GlobalSearchSectionProps) {
  return (
    <div className="py-1">
      <div className="flex items-center gap-2 px-3 pb-1 pt-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
        <Icon className="h-3 w-3 text-primary/80" aria-hidden />
        <span>{label}</span>
        <span className="rounded-full bg-muted px-1.5 py-0.5 text-[9px] font-semibold tracking-normal text-muted-foreground">
          {count}
        </span>
      </div>
      <ul className="px-1.5">{children}</ul>
    </div>
  );
}
