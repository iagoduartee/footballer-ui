import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { normalizeApiError } from "@/core/api/errors";
import { useAuth } from "@/core/auth/AuthContext";
import { registerUser } from "@/modules/auth/services/auth.service";

type RegisterFormState = {
  name: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  birthdate: string;
};

const initialForm: RegisterFormState = {
  name: "",
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
  birthdate: "",
};

function validateForm(form: RegisterFormState): string | null {
  if (!form.name.trim() || !form.username.trim() || !form.email.trim() || !form.birthdate) {
    return "Preencha todos os dados da conta.";
  }

  if (form.password.length < 6) {
    return "A senha precisa ter pelo menos 6 caracteres.";
  }

  if (form.password !== form.confirmPassword) {
    return "As senhas nao conferem.";
  }

  return null;
}

export function useRegisterForm() {
  const navigate = useNavigate();
  const { startSession } = useAuth();
  const [form, setForm] = useState<RegisterFormState>(initialForm);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setField = (field: keyof RegisterFormState) => (value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const validationError = validateForm(form);
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);

    try {
      const session = await registerUser({
        name: form.name.trim(),
        username: form.username.trim(),
        email: form.email.trim(),
        password: form.password,
        birthdate: form.birthdate,
      });
      startSession(session);
      navigate(session.user.defaultRole === null ? "/onboarding" : "/", { replace: true });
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
