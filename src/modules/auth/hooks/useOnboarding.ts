import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { normalizeApiError } from "@/core/api/errors";
import { useAuth } from "@/core/auth/AuthContext";
import { backendRoleByUserRole } from "@/core/auth/types";
import {
  createCoachProfile,
  createOrganizerProfile,
  createPlayerProfile,
  type CreateCoachProfilePayload,
  type CreateOrganizerProfilePayload,
  type CreatePlayerProfilePayload,
} from "@/modules/auth/services/onboarding.service";

export type OnboardingRole = "player" | "coach" | "organization";

export type OnboardingStep = "select" | "form";

export function useOnboarding() {
  const navigate = useNavigate();
  const { user, completeOnboardingRole, logout } = useAuth();
  const [step, setStep] = useState<OnboardingStep>("select");
  const [selectedRole, setSelectedRole] = useState<OnboardingRole | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectRole = (role: OnboardingRole) => {
    setSelectedRole(role);
    setError(null);
    setStep("form");
  };

  const goBack = () => {
    setSelectedRole(null);
    setError(null);
    setStep("select");
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const completeRole = (
    role: OnboardingRole,
    createdProfile: Parameters<typeof completeOnboardingRole>[1],
  ) => {
    completeOnboardingRole(backendRoleByUserRole[role], createdProfile);
    navigate("/", { replace: true });
  };

  const submitPlayerProfile = async (payload: CreatePlayerProfilePayload) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const created = await createPlayerProfile(payload);
      if (!created.id) {
        throw new Error("Perfil de jogador criado sem identificador.");
      }

      completeRole("player", {
        role: "PLAYER",
        profile: { id: created.id, ...payload },
      });
    } catch (submitError) {
      setError(normalizeApiError(submitError).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const submitCoachProfile = async (payload: CreateCoachProfilePayload) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const created = await createCoachProfile(payload);
      if (!created.id) {
        throw new Error("Perfil de técnico criado sem identificador.");
      }

      completeRole("coach", {
        role: "COACH",
        profile: {
          id: created.id,
          licenseLevel: payload.licenseLevel,
          isAvailableForOffers: true,
        },
      });
    } catch (submitError) {
      setError(normalizeApiError(submitError).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const submitOrganizerProfile = async (payload: CreateOrganizerProfilePayload) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const created = await createOrganizerProfile(payload);
      if (!created.id) {
        throw new Error("Perfil de organizador criado sem identificador.");
      }

      completeRole("organization", {
        role: "COMPETITION_ORGANIZER",
        profile: { id: created.id },
      });
    } catch (submitError) {
      setError(normalizeApiError(submitError).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    user,
    step,
    selectedRole,
    error,
    isSubmitting,
    selectRole,
    goBack,
    handleLogout,
    submitPlayerProfile,
    submitCoachProfile,
    submitOrganizerProfile,
  };
}
