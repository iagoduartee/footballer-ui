import { Compass } from "lucide-react";
import { Link } from "react-router-dom";
import { APP_ROUTE_PATHS } from "@/core/auth/role-config";
import { Button } from "@/shared/components/ui/button";

export function FeedPageHeader() {
  return (
    <div className="mb-6 flex flex-col gap-3 md:mb-8 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Feed</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground md:text-base">
          Feed de atividade da rede — resultados, MVPs e grandes destaques de jogadores e
          campeonatos.
        </p>
      </div>
      <Button asChild variant="outline" size="sm" className="rounded-full">
        <Link to={APP_ROUTE_PATHS.discover}>
          <Compass className="mr-1.5 h-3.5 w-3.5" aria-hidden />
          Explorar
        </Link>
      </Button>
    </div>
  );
}
