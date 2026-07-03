import { cn } from "@/shared/utils";

export const discoverSelectTriggerClass = (variant: "header" | "sidebar") =>
  cn(
    "w-full border-border text-foreground shadow-none",
    "focus:ring-1 focus:ring-primary focus:border-primary",
    "data-[placeholder]:text-muted-foreground",
    "[&>svg]:text-muted-foreground",
    variant === "header"
      ? "h-10 rounded-xl bg-card text-base md:text-sm"
      : "h-9 rounded-lg bg-background text-base md:text-sm",
  );

export const discoverSelectContentClass = cn(
  "rounded-xl border-border/80 bg-popover/95 text-popover-foreground backdrop-blur-xl",
);
