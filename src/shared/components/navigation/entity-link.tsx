import { Link, type LinkProps } from "react-router-dom";
import { cn } from "@/shared/utils";

type EntityLinkProps = LinkProps;

export function EntityLink({ className, ...props }: EntityLinkProps) {
  return (
    <Link
      className={cn(
        "text-inherit transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm",
        className,
      )}
      {...props}
    />
  );
}
