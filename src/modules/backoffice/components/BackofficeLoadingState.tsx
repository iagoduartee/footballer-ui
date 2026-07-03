import { Loader2 } from "lucide-react";

type BackofficeLoadingStateProps = {
  label?: string;
};

export function BackofficeLoadingState({ label = "Carregando..." }: BackofficeLoadingStateProps) {
  return (
    <div className="flex items-center gap-2 py-12 text-sm text-muted-foreground">
      <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
      {label}
    </div>
  );
}
