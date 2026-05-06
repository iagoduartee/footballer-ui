import { CheckCircle2, AlertTriangle, Info, XCircle, X } from "lucide-react";
import { cn } from "@/shared/utils";

export type FeedbackVariant = "success" | "error" | "warning" | "info";

const variantStyles: Record<
  FeedbackVariant,
  { container: string; icon: string; Icon: typeof CheckCircle2 }
> = {
  success: {
    container: "border-primary/40 bg-primary/10 text-foreground",
    icon: "text-primary",
    Icon: CheckCircle2,
  },
  error: {
    container: "border-destructive/40 bg-destructive/10 text-foreground",
    icon: "text-destructive",
    Icon: XCircle,
  },
  warning: {
    container: "border-yellow-500/40 bg-yellow-500/10 text-foreground",
    icon: "text-yellow-500",
    Icon: AlertTriangle,
  },
  info: {
    container: "border-border bg-card text-foreground",
    icon: "text-muted-foreground",
    Icon: Info,
  },
};

export interface FeedbackBoxProps {
  variant?: FeedbackVariant;
  title: string;
  description?: string;
  onDismiss?: () => void;
  className?: string;
}

export function FeedbackBox({
  variant = "info",
  title,
  description,
  onDismiss,
  className,
}: FeedbackBoxProps) {
  const { container, icon, Icon } = variantStyles[variant];

  return (
    <div
      role="status"
      className={cn("flex items-start gap-3 rounded-xl border p-4 shadow-sm", container, className)}
    >
      <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", icon)} />
      <div className="min-w-0 flex-1">
        <p className="font-display text-sm font-semibold leading-tight">{title}</p>
        {description && <p className="mt-1 text-xs text-muted-foreground">{description}</p>}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Fechar"
          className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
