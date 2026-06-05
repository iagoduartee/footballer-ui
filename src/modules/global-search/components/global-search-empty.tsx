import { Sparkles } from "lucide-react";

type GlobalSearchEmptyProps = {
  readonly query: string;
};

export function GlobalSearchEmpty({ query }: GlobalSearchEmptyProps) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 ring-1 ring-primary/20">
        <Sparkles className="h-5 w-5 text-primary" aria-hidden />
      </div>
      <p className="mt-3 text-sm font-semibold text-foreground">
        Nenhum resultado para &quot;{query}&quot;
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        Tente buscar pelo nome do jogador, time ou competição.
      </p>
    </div>
  );
}
