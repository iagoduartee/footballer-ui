import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Mail,
  UserCircle2,
  Trophy,
  LogOut,
  Medal,
  Sparkles,
  Newspaper,
} from "lucide-react";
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
import { APP_ROUTE_PATHS } from "@/core/auth/role-config";
import { useAuth } from "@/core/auth/AuthContext";
import type { UserRole } from "@/core/auth/types";
import { usePendingInvitationCountQuery } from "@/modules/invitation/queries/use-pending-invitation-count-query";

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
  {
    title: "Feed",
    url: APP_ROUTE_PATHS.feed,
    icon: Newspaper,
    roles: ["player", "coach", "organization"],
  },
  { title: "Campeonatos", url: "/tournaments", icon: Trophy, roles: ["organization"] },
  { title: "Campeonatos", url: "/championships", icon: Medal, roles: ["coach"] },
  {
    title: "Descobrir",
    url: APP_ROUTE_PATHS.discover,
    icon: Sparkles,
    roles: ["player", "coach", "organization"],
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
  const { user, role, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const pathname = location.pathname;
  const pendingCountQuery = usePendingInvitationCountQuery(role === "player");
  const pendingCount = pendingCountQuery.data ?? 0;
  const displayName = user?.name ?? "Usuário";
  const roleLabel =
    role === "coach"
      ? "Técnico"
      : role === "player"
        ? "Jogador"
        : role === "team"
          ? "Equipe"
          : role === "organization"
            ? "Organizador"
            : "Usuário";
  const avatarInitials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");

  const isActive = (url: string) => (url === "/" ? pathname === "/" : pathname.startsWith(url));

  const visibleItems = role == null ? items : items.filter((item) => item.roles.includes(role));
  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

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
          <div className="flex min-w-0 flex-1 flex-col leading-tight group-data-[collapsible=icon]:hidden">
            <span className="truncate text-sm font-medium">{displayName}</span>
            <span className="truncate text-xs text-muted-foreground">
              {user?.email ?? roleLabel}
            </span>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Sair"
            className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground group-data-[collapsible=icon]:hidden"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
