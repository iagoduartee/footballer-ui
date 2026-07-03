import { AppBrandIcon } from "@/components/AppBrandIcon";
import { cn } from "@/shared/utils";

type AppBrandProps = {
  readonly size?: "sm" | "md";
  readonly className?: string;
  readonly textClassName?: string;
};

export function AppBrand({
  size = "md",
  className,
  textClassName,
}: AppBrandProps) {
  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <AppBrandIcon className={size === "sm" ? "h-9 w-9" : "h-9 w-9"} />
      <div className={cn("flex flex-col leading-tight", textClassName)}>
        <span
          className={cn(
            "font-brand font-extrabold italic tracking-wide",
            size === "sm" ? "text-lg" : "text-base",
          )}
        >
          Footballer<span className="text-primary">+</span>
        </span>
      </div>
    </div>
  );
}
