import { Activity, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { APP_ROUTE_PATHS } from "@/core/auth/role-config";

export function FeedPageHeader() {
  return (
    <header className="mb-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
            <Activity className="h-3 w-3" aria-hidden />
            Atividade
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight">Feed</h1>
          <p className="text-sm text-muted-foreground">
            Os acontecimentos mais importantes da rede Footballer+ — resultados, MVPs e destaques.
          </p>
        </div>
        <Link
          to={APP_ROUTE_PATHS.discover}
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
        >
          <Sparkles className="h-4 w-4 text-primary" aria-hidden />
          Descobrir
        </Link>
      </div>
    </header>
  );
}
