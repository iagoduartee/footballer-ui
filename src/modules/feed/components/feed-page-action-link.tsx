import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/shared/utils";

type FeedPageActionLinkProps = {
  readonly to: string;
  readonly label: string;
  readonly variant?: "primary" | "muted";
};

export function FeedPageActionLink({ to, label, variant = "primary" }: FeedPageActionLinkProps) {
  return (
    <Link
      to={to}
      className={cn(
        "inline-flex items-center text-xs font-medium hover:underline",
        variant === "primary"
          ? "text-primary"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      {label}
      {variant === "primary" ? <ArrowRight className="ml-1 h-3 w-3" aria-hidden /> : null}
    </Link>
  );
}
