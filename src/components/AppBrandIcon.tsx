import { cn } from "@/shared/utils";

type AppBrandIconProps = {
  readonly className?: string;
};

export function AppBrandIcon({ className }: AppBrandIconProps) {
  return (
    <img
      src="/favicon.png"
      alt=""
      className={cn("h-9 w-9 shrink-0 rounded-md object-cover", className)}
    />
  );
}
