import { Outlet } from "react-router-dom";
import { Bell } from "lucide-react";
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
            <button className="relative rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
              <Bell className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
            </button>
          </header>
          <main className="flex-1 overflow-x-hidden">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
