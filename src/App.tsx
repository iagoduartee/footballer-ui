import { Navigate, Route, Routes } from "react-router-dom";
import {
  PublicOnlyRoute,
  RequireAuthenticated,
  RequireOnboarding,
} from "@/core/auth/AuthRouteGuards";
import { RequireBackofficeEnabled } from "@/core/auth/RequireBackofficeEnabled";
import { RequireRole } from "@/core/auth/RequireRole";
import { APP_ROUTE_PATHS, ROUTE_ALLOWED_ROLES } from "@/core/auth/role-config";
import { AppLayout } from "@/layouts/AppLayout";
import { BackofficeLayout } from "@/modules/backoffice/layouts/BackofficeLayout";
import { BackofficeDashboardPage } from "@/modules/backoffice/pages/BackofficeDashboardPage";
import { BackofficeTournamentDetailPage } from "@/modules/backoffice/pages/BackofficeTournamentDetailPage";
import { BackofficeTournamentsPage } from "@/modules/backoffice/pages/BackofficeTournamentsPage";
import { BackofficeUserDetailPage } from "@/modules/backoffice/pages/BackofficeUserDetailPage";
import { BackofficeUsersPage } from "@/modules/backoffice/pages/BackofficeUsersPage";
import { LoginPage } from "@/modules/auth/pages/LoginPage";
import { OnboardingPage } from "@/modules/auth/pages/OnboardingPage";
import { RegisterPage } from "@/modules/auth/pages/RegisterPage";
import { DashboardPage } from "@/modules/dashboard/pages/DashboardPage";
import { TeamPage } from "@/modules/team/pages/TeamPage";
import { TeamPublicProfilePage } from "@/modules/team/pages/TeamPublicProfilePage";
import { CoachPublicProfilePage } from "@/modules/profile/pages/CoachPublicProfilePage";
import { PlayerPublicProfilePage } from "@/modules/profile/pages/PlayerPublicProfilePage";
import { ProfilePage } from "@/modules/profile/pages/ProfilePage";
import { InvitationsPage } from "@/modules/invitation/pages/InvitationsPage";
import { OrganizerMatchDetailsPage } from "@/modules/organizer/pages/OrganizerMatchDetailsPage";
import { TournamentDetailsPage } from "@/modules/organizer/pages/TournamentDetailsPage";
import { TournamentsPage } from "@/modules/organizer/pages/TournamentsPage";
import { CoachChampionshipsPage } from "@/modules/coach/pages/CoachChampionshipsPage";
import { CoachEvaluationsPage } from "@/modules/evaluation/pages/CoachEvaluationsPage";
import { CoachMatchEvaluationPage } from "@/modules/evaluation/pages/CoachMatchEvaluationPage";
import { MatchDetailsPage } from "@/modules/match/pages/MatchDetailsPage";
import { DiscoverPage } from "@/modules/discover/pages/DiscoverPage";
import { FeedPage } from "@/modules/feed/pages/FeedPage";
import { TournamentHubPage } from "@/modules/tournament-hub/pages/TournamentHubPage";
import { MediaStudioPage } from "@/modules/media-studio/pages/MediaStudioPage";
import { NotFoundPage } from "@/pages/NotFoundPage";

export function App() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicOnlyRoute>
            <LoginPage />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicOnlyRoute>
            <RegisterPage />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/onboarding"
        element={
          <RequireOnboarding>
            <OnboardingPage />
          </RequireOnboarding>
        }
      />
      <Route
        element={
          <RequireAuthenticated>
            <AppLayout />
          </RequireAuthenticated>
        }
      >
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
          path={`${APP_ROUTE_PATHS.playerPublicProfile}/:playerId`}
          element={
            <RequireRole allowedRoles={ROUTE_ALLOWED_ROLES.playerPublicProfile}>
              <PlayerPublicProfilePage />
            </RequireRole>
          }
        />
        <Route
          path={`${APP_ROUTE_PATHS.coachPublicProfile}/:coachId`}
          element={
            <RequireRole allowedRoles={ROUTE_ALLOWED_ROLES.coachPublicProfile}>
              <CoachPublicProfilePage />
            </RequireRole>
          }
        />
        <Route
          path={`${APP_ROUTE_PATHS.teamPublicProfile}/:teamId`}
          element={
            <RequireRole allowedRoles={ROUTE_ALLOWED_ROLES.teamPublicProfile}>
              <TeamPublicProfilePage />
            </RequireRole>
          }
        />
        <Route
          path={APP_ROUTE_PATHS.discover}
          element={
            <RequireRole allowedRoles={ROUTE_ALLOWED_ROLES.discover}>
              <DiscoverPage />
            </RequireRole>
          }
        />
        <Route
          path={APP_ROUTE_PATHS.feed}
          element={
            <RequireRole allowedRoles={ROUTE_ALLOWED_ROLES.feed}>
              <FeedPage />
            </RequireRole>
          }
        />
        <Route
          path={APP_ROUTE_PATHS.mediaStudio}
          element={
            <RequireRole allowedRoles={ROUTE_ALLOWED_ROLES.mediaStudio}>
              <MediaStudioPage />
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
        <Route
          path={APP_ROUTE_PATHS.tournaments}
          element={
            <RequireRole allowedRoles={ROUTE_ALLOWED_ROLES.tournaments}>
              <TournamentsPage />
            </RequireRole>
          }
        />
        <Route
          path={APP_ROUTE_PATHS.championships}
          element={
            <RequireRole allowedRoles={ROUTE_ALLOWED_ROLES.championships}>
              <CoachChampionshipsPage />
            </RequireRole>
          }
        />
        <Route
          path={APP_ROUTE_PATHS.evaluations}
          element={
            <RequireRole allowedRoles={ROUTE_ALLOWED_ROLES.evaluations}>
              <CoachEvaluationsPage />
            </RequireRole>
          }
        />
        <Route
          path={`${APP_ROUTE_PATHS.evaluations}/:evaluationId`}
          element={
            <RequireRole allowedRoles={ROUTE_ALLOWED_ROLES.evaluations}>
              <CoachMatchEvaluationPage />
            </RequireRole>
          }
        />
        <Route
          path={`${APP_ROUTE_PATHS.matches}/:matchId`}
          element={
            <RequireRole allowedRoles={ROUTE_ALLOWED_ROLES.matches}>
              <MatchDetailsPage />
            </RequireRole>
          }
        />
        <Route
          path={`${APP_ROUTE_PATHS.tournaments}/:tournamentId/hub`}
          element={
            <RequireRole allowedRoles={ROUTE_ALLOWED_ROLES.tournamentHub}>
              <TournamentHubPage />
            </RequireRole>
          }
        />
        <Route
          path={`${APP_ROUTE_PATHS.tournaments}/:tournamentId`}
          element={
            <RequireRole allowedRoles={ROUTE_ALLOWED_ROLES.tournaments}>
              <TournamentDetailsPage />
            </RequireRole>
          }
        />
        <Route
          path={`${APP_ROUTE_PATHS.tournaments}/:tournamentId/matches/:matchId`}
          element={
            <RequireRole allowedRoles={ROUTE_ALLOWED_ROLES.tournaments}>
              <OrganizerMatchDetailsPage />
            </RequireRole>
          }
        />
        <Route
          path={`${APP_ROUTE_PATHS.tournaments}/match-stats-preview`}
          element={
            <RequireRole allowedRoles={ROUTE_ALLOWED_ROLES.tournaments}>
              <OrganizerMatchDetailsPage />
            </RequireRole>
          }
        />
        <Route path="/home" element={<Navigate to={APP_ROUTE_PATHS.dashboard} replace />} />
      </Route>
      <Route
        element={
          <RequireAuthenticated>
            <RequireBackofficeEnabled>
              <RequireRole allowedRoles={ROUTE_ALLOWED_ROLES.backoffice}>
                <BackofficeLayout />
              </RequireRole>
            </RequireBackofficeEnabled>
          </RequireAuthenticated>
        }
      >
        <Route path={APP_ROUTE_PATHS.backoffice} element={<BackofficeDashboardPage />} />
        <Route path={APP_ROUTE_PATHS.backofficeUsers} element={<BackofficeUsersPage />} />
        <Route
          path={`${APP_ROUTE_PATHS.backofficeUserDetail}/:id`}
          element={<BackofficeUserDetailPage />}
        />
        <Route
          path={APP_ROUTE_PATHS.backofficeTournaments}
          element={<BackofficeTournamentsPage />}
        />
        <Route
          path={`${APP_ROUTE_PATHS.backofficeTournamentDetail}/:id`}
          element={<BackofficeTournamentDetailPage />}
        />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
