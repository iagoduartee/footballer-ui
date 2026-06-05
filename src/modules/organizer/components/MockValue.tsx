import type { ReactNode } from "react";
import { cn } from "@/shared/utils";

type MockValueProps = {
  readonly children: ReactNode;
  readonly className?: string;
};

export function MockValue({ children, className }: MockValueProps) {
  return <span className={cn("text-destructive", className)}>{children}</span>;
}
