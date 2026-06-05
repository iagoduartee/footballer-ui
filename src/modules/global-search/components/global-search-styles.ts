import type { CSSProperties } from "react";
import { cn } from "@/shared/utils";

export const GLOBAL_SEARCH_PANEL_MAX_HEIGHT = "max-h-[440px]";

export const globalSearchInputShellClass = (isOpen: boolean) =>
  cn(
    "relative flex h-10 items-center rounded-xl border bg-card/70 backdrop-blur transition-all",
    isOpen
      ? "border-primary/50 shadow-[0_0_0_4px_color-mix(in_oklab,var(--primary)_12%,transparent)]"
      : "border-border hover:border-border/80",
  );

export const globalSearchInputClass = cn(
  "h-full w-full bg-transparent pl-9 pr-16 text-sm placeholder:text-muted-foreground focus:outline-none",
);

export const globalSearchPanelClass = cn(
  "absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden",
  "rounded-2xl border border-border/80 bg-popover/95 backdrop-blur-xl",
  "shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6),0_0_0_1px_color-mix(in_oklab,var(--primary)_8%,transparent)]",
  "animate-in fade-in-0 duration-150",
);

export const globalSearchPanelGradientStyle: CSSProperties = {
  background:
    "linear-gradient(90deg, transparent, color-mix(in oklab, var(--primary) 60%, transparent), transparent)",
};

export const globalSearchScrollAreaClass = cn(
  GLOBAL_SEARCH_PANEL_MAX_HEIGHT,
  "global-search-scroll overflow-y-auto overflow-x-hidden",
);

export function globalSearchRowClass(active: boolean): string {
  return cn(
    "group flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-all",
    active
      ? "bg-primary/10 ring-1 ring-primary/30 shadow-[0_0_0_1px_color-mix(in_oklab,var(--primary)_25%,transparent)]"
      : "hover:bg-accent/40",
  );
}
