import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/shared/utils";

type EntityNavCardProps = {
  readonly to?: string;
  readonly className?: string;
  readonly children: ReactNode;
};

export function EntityNavCard({ to, className, children }: EntityNavCardProps) {
  if (!to) {
    return <div className={className}>{children}</div>;
  }

  return (
    <Link to={to} className={cn("block transition-all hover:-translate-y-0.5", className)}>
      {children}
    </Link>
  );
}
