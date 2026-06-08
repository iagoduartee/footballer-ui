import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import type { FeedCardTone, FeedCardVariant } from "@/modules/feed/types/feed.types";
import { cn } from "@/shared/utils";

const TONE_CLASSES: Record<FeedCardTone, string> = {
  gold: "from-amber-400/25 to-amber-400/5 text-amber-300 ring-amber-400/30",
  primary: "from-primary/25 to-primary/5 text-primary ring-primary/30",
  info: "from-sky-400/25 to-sky-400/5 text-sky-300 ring-sky-400/30",
  destructive: "from-rose-400/25 to-rose-400/5 text-rose-300 ring-rose-400/30",
  success: "from-emerald-400/25 to-emerald-400/5 text-emerald-300 ring-emerald-400/30",
};

const VARIANT_CLASSES: Record<FeedCardVariant, string> = {
  featured:
    "px-5 py-5 lg:px-6 lg:py-6 hover:shadow-[0_24px_60px_-24px_color-mix(in_oklab,var(--primary)_50%,transparent)]",
  highlight: "px-5 py-4 lg:px-5 lg:py-5",
  standard: "px-4 py-3.5 lg:px-5 lg:py-4",
};

type FeedCardShellProps = {
  readonly icon: LucideIcon;
  readonly tone: FeedCardTone;
  readonly variant?: FeedCardVariant;
  readonly title: string;
  readonly subtitle?: string;
  readonly timestamp: string;
  readonly action?: ReactNode;
  readonly children?: ReactNode;
  readonly href?: string | null;
};

export function FeedCardShell({
  icon: Icon,
  tone,
  variant = "standard",
  title,
  subtitle,
  timestamp,
  action,
  children,
  href,
}: FeedCardShellProps) {
  const navigate = useNavigate();
  const isClickable = Boolean(href);

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-r ring-1 transition-all hover:-translate-y-0.5 hover:border-primary/40",
        TONE_CLASSES[tone],
        VARIANT_CLASSES[variant],
        isClickable && "cursor-pointer",
      )}
      onClick={
        isClickable
          ? () => {
              navigate(href!);
            }
          : undefined
      }
      onKeyDown={
        isClickable
          ? (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                navigate(href!);
              }
            }
          : undefined
      }
      role={isClickable ? "link" : undefined}
      tabIndex={isClickable ? 0 : undefined}
    >
      <div className="flex items-start gap-3 lg:gap-4">
        <div
          className={cn(
            "flex shrink-0 items-center justify-center rounded-xl bg-background/60 backdrop-blur",
            variant === "featured" ? "h-12 w-12 lg:h-14 lg:w-14" : "h-10 w-10 lg:h-11 lg:w-11",
          )}
        >
          <Icon
            className={cn("h-4 w-4", variant === "featured" && "h-5 w-5 lg:h-6 lg:w-6")}
            aria-hidden
          />
        </div>
        <div className="min-w-0 flex-1">
          <p
            className={cn(
              "font-semibold leading-snug text-foreground",
              variant === "featured"
                ? "text-base lg:text-lg"
                : variant === "highlight"
                  ? "text-sm lg:text-base"
                  : "text-sm lg:text-base",
            )}
          >
            {title}
          </p>
          {subtitle ? (
            <p className="mt-1 text-xs text-muted-foreground lg:text-sm">{subtitle}</p>
          ) : null}
          {children}
          {action ? (
            <div className="mt-2 lg:hidden" onClick={(event) => event.stopPropagation()}>
              {action}
            </div>
          ) : null}
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] text-muted-foreground">{timestamp}</p>
            {action ? (
              <div className="hidden shrink-0 lg:block" onClick={(event) => event.stopPropagation()}>
                {action}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
