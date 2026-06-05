import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { APP_ROUTE_PATHS } from "@/core/auth/role-config";

type KbdHintProps = {
  readonly k: string;
  readonly label: string;
};

function KbdHint({ k, label }: KbdHintProps) {
  return (
    <span className="inline-flex items-center gap-1">
      <kbd className="rounded border border-border bg-muted/60 px-1 font-mono text-[10px] font-semibold">
        {k}
      </kbd>
      <span>{label}</span>
    </span>
  );
}

type GlobalSearchFooterProps = {
  readonly onAdvancedSearch?: () => void;
};

export function GlobalSearchFooter({ onAdvancedSearch }: GlobalSearchFooterProps) {
  const navigate = useNavigate();

  const handleAdvancedSearch = () => {
    onAdvancedSearch?.();
    navigate(APP_ROUTE_PATHS.discover);
  };

  return (
    <div className="flex items-center justify-between border-t border-border/70 bg-card/60 px-3 py-2 text-[11px] text-muted-foreground">
      <div className="flex items-center gap-3">
        <KbdHint k="↑↓" label="navegar" />
        <KbdHint k="↵" label="abrir" />
        <KbdHint k="esc" label="fechar" />
      </div>
      <button
        type="button"
        onClick={handleAdvancedSearch}
        className="inline-flex items-center gap-1 font-medium text-primary transition-colors hover:text-primary/80"
      >
        Pesquisa avançada <ArrowRight className="h-3 w-3" aria-hidden />
      </button>
    </div>
  );
}
