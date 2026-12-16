import { useState, type FormEvent } from "react";
import { onboardingFieldClassName } from "@/modules/auth/components/onboarding-form-styles";
import { FieldLabel, SubmitProfileButton } from "@/modules/auth/components/onboarding-form.shared";

type OrganizerProfileFormProps = {
  isSubmitting: boolean;
  onSubmit: (payload: { name: string }) => void;
};

export function OrganizerProfileForm({ isSubmitting, onSubmit }: OrganizerProfileFormProps) {
  const [name, setName] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();

    if (!trimmedName) {
      return;
    }

    onSubmit({ name: trimmedName });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <FieldLabel>Nome da organização</FieldLabel>
        <input
          className={onboardingFieldClassName}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Ex.: Liga Municipal de Futsal"
          required
        />
      </div>

      <SubmitProfileButton label="Criar perfil de organizador" isSubmitting={isSubmitting} />
    </form>
  );
}
