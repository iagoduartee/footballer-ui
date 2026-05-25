import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Users, Mail, UserCircle2, Trophy } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/shared/components/ui/sidebar";
import { useAuth } from "@/core/auth/AuthContext";
import type { UserRole } from "@/core/auth/types";
import { invitations } from "@/shared/lib/mock-data";

type NavItem = {
  title: string;
  url: string;
  icon: typeof LayoutDashboard;
  roles: UserRole[];
};

const items: NavItem[] = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
    roles: ["player", "coach", "team", "organization"],
  },
  { title: "Meu Time", url: "/team", icon: Users, roles: ["player", "coach"] },
  { title: "Convites", url: "/invitations", icon: Mail, roles: ["player", "coach"] },
  {
    title: "Perfil",
    url: "/profile",
    icon: UserCircle2,
    roles: ["player", "coach", "team", "organization"],
  },
];

export function AppSidebar() {
  const { user, role } = useAuth();
  const location = useLocation();
  const pathname = location.pathname;
  const pendingCount = invitations.filter((i) => i.status === "Pending").length;
  const displayName = user?.name ?? "Usuario";
  const roleLabel =
    role === "coach"
      ? "Tecnico"
      : role === "player"
        ? "Jogador"
        : role === "team"
          ? "Equipe"
          : role === "organization"
            ? "Organizacao"
            : "Usuario";
  const avatarInitials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");

  const isActive = (url: string) => (url === "/" ? pathname === "/" : pathname.startsWith(url));

  const visibleItems = role == null ? items : items.filter((item) => item.roles.includes(role));

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2 px-2 py-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Trophy className="h-5 w-5" />
          </div>
          <div className="flex flex-col leading-tight group-data-[collapsible=icon]:hidden">
            <span className="font-display text-base font-semibold tracking-wide">
              Footballer<span className="text-primary">+</span>
            </span>
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
              Rede de Futebol
            </span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navegação</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {visibleItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)} tooltip={item.title}>
                    <Link to={item.url} className="flex items-center gap-2">
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                      {item.title === "Convites" && role === "player" && pendingCount > 0 && (
                        <span className="ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-semibold text-primary-foreground group-data-[collapsible=icon]:hidden">
                          {pendingCount}
                        </span>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold">
            {avatarInitials || "U"}
          </div>
          <div className="flex min-w-0 flex-col leading-tight group-data-[collapsible=icon]:hidden">
            <span className="truncate text-sm font-medium">{displayName}</span>
            <span className="truncate text-xs text-muted-foreground">{roleLabel}</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
