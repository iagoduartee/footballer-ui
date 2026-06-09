import { DashboardShell } from "@/modules/dashboard/DashboardShell";

export function OrganizationDashboardComingSoon() {
  return (
    <DashboardShell>
      <div className="rounded-xl border border-dashed border-border bg-card/50 p-10 text-center">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">Dashboard</p>
        <h1 className="mt-2 font-display text-3xl font-bold">Dashboard de organização em breve</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Estamos preparando uma experiência específica para organizações.
        </p>
      </div>
    </DashboardShell>
  );
}
