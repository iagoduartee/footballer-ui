import type { ReactNode } from "react";
import { Outlet } from "react-router-dom";
import { BackofficeSidebar } from "@/modules/backoffice/components/BackofficeSidebar";

type BackofficeLayoutProps = {
  children?: ReactNode;
};

export function BackofficeLayout({ children }: BackofficeLayoutProps) {
  return (
    <div className="flex min-h-screen bg-background">
      <BackofficeSidebar />
      <div className="min-w-0 flex-1 overflow-x-hidden">
        <main className="mx-auto max-w-7xl px-6 py-8">{children ?? <Outlet />}</main>
      </div>
    </div>
  );
}
