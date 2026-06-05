import { Loader2 } from "lucide-react";

export function GlobalSearchSkeleton() {
  return (
    <div className="space-y-1.5 p-3" aria-busy="true" aria-label="Buscando resultados">
      <div className="flex items-center gap-2 px-1 pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
        <Loader2 className="h-3 w-3 animate-spin text-primary" aria-hidden />
        Buscando…
      </div>
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 rounded-lg px-2.5 py-2">
          <div className="h-10 w-10 animate-pulse rounded-full bg-muted/60" />
          <div className="flex-1 space-y-1.5">
            <div className="h-3 w-1/2 animate-pulse rounded bg-muted/60" />
            <div className="h-2.5 w-1/3 animate-pulse rounded bg-muted/40" />
          </div>
          <div className="h-6 w-10 animate-pulse rounded bg-muted/50" />
        </div>
      ))}
    </div>
  );
}
