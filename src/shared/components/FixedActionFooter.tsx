import type { ReactNode } from "react";
import { useSidebar } from "@/shared/components/ui/sidebar";

type FixedActionFooterProps = {
  children: ReactNode;
};

export function FixedActionFooter({ children }: FixedActionFooterProps) {
  const { isMobile, state } = useSidebar();

  const left = isMobile
    ? "0px"
    : state === "collapsed"
      ? "var(--sidebar-width-icon)"
      : "var(--sidebar-width)";

  return (
    <div
      className="fixed bottom-0 right-0 z-20 border-t border-border bg-background/95 backdrop-blur transition-[left] duration-200 ease-linear"
      style={{ left }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {children}
      </div>
    </div>
  );
}
