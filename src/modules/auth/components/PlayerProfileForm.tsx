import { useState, type FormEvent } from "react";
import type { Position } from "@/shared/types";
import {
  onboardingCheckboxClassName,
  onboardingFieldClassName,
} from "@/modules/auth/components/onboarding-form-styles";
import {
  FieldLabel,
  FormRow,
  SubmitProfileButton,
} from "@/modules/auth/components/onboarding-form.shared";

type PlayerProfileFormState = {
  position: Position;
  foot: string;
  height: string;
  isAvailableForOffers: boolean;
};

type PlayerProfileFormProps = {
  isSubmitting: boolean;
  onSubmit: (payload: {
    position: Position;
    foot: string;
    height: number;
    isAvailableForOffers: boolean;
  }) => void;
};

const positions: Position[] = ["Goleiro", "Fixo", "Ala Esquerda", "Ala Direita", "Pivo"];
const feet: readonly { value: string; label: string }[] = [
  { value: "direita", label: "Direito" },
  { value: "esquerda", label: "Esquerdo" },
  { value: "ambas", label: "Ambos" },
];

export function PlayerProfileForm({ isSubmitting, onSubmit }: PlayerProfileFormProps) {
  const [form, setForm] = useState<PlayerProfileFormState>({
    position: "Pivo",
    foot: "direita",
    height: "178",
    isAvailableForOffers: true,
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit({
      position: form.position,
      foot: form.foot,
      height: Number(form.height),
      isAvailableForOffers: form.isAvailableForOffers,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormRow>
        <div>
          <FieldLabel>Posição</FieldLabel>
          <select
            className={onboardingFieldClassName}
            value={form.position}
            onChange={(event) => setForm({ ...form, position: event.target.value as Position })}
          >
            {positions.map((position) => (
              <option key={position} value={position}>
                {position}
              </option>
            ))}
          </select>
        </div>
        <div>
          <FieldLabel>Pé preferido</FieldLabel>
          <select
            className={onboardingFieldClassName}
            value={form.foot}
            onChange={(event) => setForm({ ...form, foot: event.target.value })}
          >
            {feet.map((foot) => (
              <option key={foot.value} value={foot.value}>
                {foot.label}
              </option>
            ))}
          </select>
        </div>
      </FormRow>

      <div>
        <FieldLabel>Altura (cm)</FieldLabel>
        <input
          className={onboardingFieldClassName}
          type="number"
          min={120}
          max={230}
          value={form.height}
          onChange={(event) => setForm({ ...form, height: event.target.value })}
          placeholder="Ex.: 178"
        />
      </div>

      <label className="flex items-center gap-2 rounded-md border border-border bg-input/50 px-3 py-2.5 text-sm">
        <input
          type="checkbox"
          checked={form.isAvailableForOffers}
          onChange={(event) => setForm({ ...form, isAvailableForOffers: event.target.checked })}
          className={onboardingCheckboxClassName}
        />
        <span>Disponível para propostas</span>
        <span className="ml-auto text-xs text-muted-foreground">Clubes podem te encontrar</span>
      </label>

      <SubmitProfileButton label="Criar perfil de jogador" isSubmitting={isSubmitting} />
    </form>
  );
}
