import { Compass, Sparkles, UserCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { APP_ROUTE_PATHS } from "@/core/auth/role-config";
import { Button } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";

export function FeedPageContextPanel() {
  return (
    <aside className="hidden lg:block">
      <Card className="sticky top-6 space-y-4 rounded-2xl border-border/60 bg-card/60 p-5 backdrop-blur">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" aria-hidden />
            <h2 className="font-display text-sm font-semibold tracking-wide">Feed curado</h2>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Mostramos apenas eventos relevantes da rede. Conquistas menores ficam no perfil de
            cada jogador.
          </p>
        </div>
        <div className="space-y-2 border-t border-border/60 pt-4">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            Aparece aqui
          </p>
          <ul className="space-y-1.5 text-xs text-muted-foreground">
            <li>· Resultados de partidas</li>
            <li>· MVPs eleitos</li>
            <li>· Hat-tricks e grandes números</li>
            <li>· Conquistas raras</li>
            <li>· Premiações de campeonato</li>
          </ul>
        </div>
        <div className="flex flex-col gap-2 border-t border-border/60 pt-4">
          <Button asChild variant="ghost" size="sm" className="justify-start">
            <Link to={APP_ROUTE_PATHS.discover}>
              <Compass className="mr-2 h-3.5 w-3.5" aria-hidden />
              Descobrir jogadores
            </Link>
          </Button>
          <Button asChild variant="ghost" size="sm" className="justify-start">
            <Link to={APP_ROUTE_PATHS.profile}>
              <UserCircle2 className="mr-2 h-3.5 w-3.5" aria-hidden />
              Meu perfil
            </Link>
          </Button>
        </div>
      </Card>
    </aside>
  );
}
