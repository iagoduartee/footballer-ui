import { Link } from "react-router-dom";
import { Activity, Sparkles } from "lucide-react";
import { APP_ROUTE_PATHS } from "@/core/auth/role-config";

const CURATED_EVENTS = [
  "Resultados de partidas",
  "MVPs do jogo",
  "Hat-tricks e grandes números",
  "Conquistas raras",
] as const;

export function FeedContextPanel() {
  return (
    <aside className="sticky top-20 h-fit space-y-5 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center gap-2">
        <Activity className="h-4 w-4 text-primary" aria-hidden />
        <h2 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">
          Feed curado
        </h2>
      </div>

      <p className="text-sm leading-relaxed text-muted-foreground">
        Apenas acontecimentos relevantes da rede: resultados, MVPs, grandes performances e
        conquistas importantes. Achievements menores ficam no perfil do jogador.
      </p>

      <div>
        <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
          O que aparece aqui
        </div>
        <ul className="space-y-2">
          {CURATED_EVENTS.map((label) => (
            <li
              key={label}
              className="flex items-center gap-2 text-sm text-foreground"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
              {label}
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-border pt-4">
        <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
          Explorar
        </div>
        <div className="space-y-2">
          <Link
            to={APP_ROUTE_PATHS.discover}
            className="block text-sm font-semibold text-primary hover:underline"
          >
            Descobrir jogadores →
          </Link>
          <Link
            to={APP_ROUTE_PATHS.profile}
            className="block text-sm font-semibold text-primary hover:underline"
          >
            Meu perfil →
          </Link>
        </div>
      </div>
    </aside>
  );
}
