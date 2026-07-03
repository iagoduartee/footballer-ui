import type { LucideIcon } from "lucide-react";

type BackofficeStatCardProps = {
  label: string;
  value: number | string;
  icon: LucideIcon;
};

export function BackofficeStatCard({ label, value, icon: Icon }: BackofficeStatCardProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-2 font-display text-3xl font-bold">{value}</p>
        </div>
        <div className="rounded-lg bg-primary/10 p-2 text-primary">
          <Icon className="h-5 w-5" aria-hidden />
        </div>
      </div>
    </div>
  );
}
