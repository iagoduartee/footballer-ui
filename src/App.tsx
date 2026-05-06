import { Navigate, Route, Routes } from "react-router-dom";
import { RequireRole } from "@/core/auth/RequireRole";
import { APP_ROUTE_PATHS, ROUTE_ALLOWED_ROLES } from "@/core/auth/role-config";
import { AppLayout } from "@/layouts/AppLayout";
import { DashboardPage } from "@/modules/dashboard/pages/DashboardPage";
import { TeamPage } from "@/modules/team/pages/TeamPage";
import { ProfilePage } from "@/modules/profile/pages/ProfilePage";
import { InvitationsPage } from "@/modules/invitation/pages/InvitationsPage";
import { NotFoundPage } from "@/pages/NotFoundPage";

export function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route
          index
          element={
            <RequireRole allowedRoles={ROUTE_ALLOWED_ROLES.dashboard}>
              <DashboardPage />
            </RequireRole>
          }
        />
        <Route
          path={APP_ROUTE_PATHS.team}
          element={
            <RequireRole allowedRoles={ROUTE_ALLOWED_ROLES.team}>
              <TeamPage />
            </RequireRole>
          }
        />
        <Route
          path={APP_ROUTE_PATHS.profile}
          element={
            <RequireRole allowedRoles={ROUTE_ALLOWED_ROLES.profile}>
              <ProfilePage />
            </RequireRole>
          }
        />
        <Route
          path={APP_ROUTE_PATHS.invitations}
          element={
            <RequireRole allowedRoles={ROUTE_ALLOWED_ROLES.invitations}>
              <InvitationsPage />
            </RequireRole>
          }
        />
        <Route path="/home" element={<Navigate to={APP_ROUTE_PATHS.dashboard} replace />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
