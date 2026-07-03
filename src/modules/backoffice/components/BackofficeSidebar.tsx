import { NavLink } from "react-router-dom";
import { LayoutDashboard, LogOut, Shield, Trophy, Users } from "lucide-react";
import { useAuth } from "@/core/auth/AuthContext";
import { APP_ROUTE_PATHS } from "@/core/auth/role-config";
import { cn } from "@/shared/utils";

const navItems = [
  {
    to: APP_ROUTE_PATHS.backoffice,
    label: "Painel",
    icon: LayoutDashboard,
    end: true,
  },
  {
    to: APP_ROUTE_PATHS.backofficeUsers,
    label: "Usuários",
    icon: Users,
    end: false,
  },
  {
    to: APP_ROUTE_PATHS.backofficeTournaments,
    label: "Campeonatos",
    icon: Trophy,
    end: false,
  },
] as const;

export function BackofficeSidebar() {
  const { logout, user } = useAuth();

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-border bg-card">
      <div className="border-b border-border px-5 py-5">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" aria-hidden />
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Footballer+</p>
            <h1 className="font-display text-lg font-bold">Backoffice</h1>
          </div>
        </div>
        {user && (
          <p className="mt-3 truncate text-sm text-muted-foreground" title={user.email}>
            {user.name}
          </p>
        )}
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground",
              )
            }
          >
            <item.icon className="h-4 w-4" aria-hidden />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-border p-3">
        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <LogOut className="h-4 w-4" aria-hidden />
          Sair
        </button>
      </div>
    </aside>
  );
}
