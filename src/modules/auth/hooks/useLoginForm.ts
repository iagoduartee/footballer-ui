import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { normalizeApiError } from "@/core/api/errors";
import { useAuth } from "@/core/auth/AuthContext";
import { loginUser } from "@/modules/auth/services/auth.service";

type LoginFormState = {
  email: string;
  password: string;
};

const initialForm: LoginFormState = {
  email: "",
  password: "",
};

export function useLoginForm() {
  const navigate = useNavigate();
  const { startSession } = useAuth();
  const [form, setForm] = useState<LoginFormState>(initialForm);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setField = (field: keyof LoginFormState) => (value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!form.email.trim() || !form.password) {
      setError("Informe email e senha.");
      return;
    }

    setIsSubmitting(true);

    try {
      const session = await loginUser({
        email: form.email.trim(),
        password: form.password,
      });
      startSession(session);
      const destination =
        session.user.defaultRole === null
          ? "/onboarding"
          : session.user.defaultRole === "PLATFORM_ADMIN"
            ? "/backoffice"
            : "/";
      navigate(destination, { replace: true });
    } catch (submitError) {
      setError(normalizeApiError(submitError).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    form,
    setField,
    error,
    isSubmitting,
    handleSubmit,
  };
}
