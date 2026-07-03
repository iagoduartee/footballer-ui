import { Outlet } from "react-router-dom";
import { AppSidebar } from "@/components/AppSidebar";
import { GlobalSearchBar } from "@/modules/global-search/components/global-search-bar";
import { PostMatchModalGate } from "@/modules/post-match/components/post-match-modal-gate";
import { SidebarProvider, SidebarTrigger } from "@/shared/components/ui/sidebar";

export function AppLayout() {
  return (
    <SidebarProvider>
      <PostMatchModalGate />
      <div className="flex min-h-screen w-full bg-background">
        <AppSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur">
            <SidebarTrigger />
            <div className="flex-1">
              <GlobalSearchBar className="max-w-xl" />
            </div>
          </header>
          <main className="flex-1 overflow-x-hidden">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
