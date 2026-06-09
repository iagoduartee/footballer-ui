import { useState, type FormEvent } from "react";
import { onboardingFieldClassName } from "@/modules/auth/components/onboarding-form-styles";
import { FieldLabel, SubmitProfileButton } from "@/modules/auth/components/onboarding-form.shared";

type CoachProfileFormProps = {
  isSubmitting: boolean;
  onSubmit: (payload: { licenseLevel: string }) => void;
};

const licenseLevels = ["FGS", "CBF A", "CBF B", "CBF C", "UEFA A", "UEFA B"];

export function CoachProfileForm({ isSubmitting, onSubmit }: CoachProfileFormProps) {
  const [licenseLevel, setLicenseLevel] = useState("FGS");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit({ licenseLevel });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <FieldLabel>Nivel da licenca</FieldLabel>
        <select
          className={onboardingFieldClassName}
          value={licenseLevel}
          onChange={(event) => setLicenseLevel(event.target.value)}
        >
          {licenseLevels.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </div>

      <SubmitProfileButton label="Criar perfil de técnico" isSubmitting={isSubmitting} />
    </form>
  );
}
