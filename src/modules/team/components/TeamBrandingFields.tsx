import { Plus, X } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import {
  DEFAULT_TEAM_BRANDING,
  draftToColors,
  getTeamBranding,
  isValidHexColor,
  normalizeHexColor,
  teamAvatarStyle,
  teamBannerCoverStyle,
  type TeamBrandingDraft,
} from "@/modules/team/lib/team-branding";

type TeamBrandingFieldsProps = {
  readonly draft: TeamBrandingDraft;
  readonly onChange: (draft: TeamBrandingDraft) => void;
  readonly teamName: string;
  readonly shortName: string;
  readonly playerCount?: number;
  readonly compact?: boolean;
  readonly showPreview?: boolean;
};

export function TeamBrandingFields({
  draft,
  onChange,
  teamName,
  shortName,
  playerCount = 0,
  compact = false,
  showPreview = true,
}: TeamBrandingFieldsProps) {
  const previewBranding = getTeamBranding(draftToColors(draft));
  const hasSecondary = draft.secondaryColor != null;

  return (
    <div className="space-y-4">
      <div className={compact ? "grid grid-cols-1 gap-3" : "grid grid-cols-1 gap-3 sm:grid-cols-2"}>
        <ColorField
          label="Cor primária"
          value={draft.primaryColor}
          onChange={(primaryColor) => onChange({ ...draft, primaryColor })}
        />
        <ColorField
          label="Cor de destaque"
          value={draft.accentColor}
          onChange={(accentColor) => onChange({ ...draft, accentColor })}
        />
      </div>

      {hasSecondary ? (
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <ColorField
              label="Cor secundária"
              value={draft.secondaryColor ?? DEFAULT_TEAM_BRANDING.secondary}
              onChange={(secondaryColor) => onChange({ ...draft, secondaryColor })}
            />
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="mb-0.5 shrink-0 text-xs text-muted-foreground"
            onClick={() => onChange({ ...draft, secondaryColor: null })}
          >
            <X className="mr-1 h-3.5 w-3.5" aria-hidden />
            Remover
          </Button>
        </div>
      ) : (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-8 text-xs"
          onClick={() =>
            onChange({
              ...draft,
              secondaryColor: DEFAULT_TEAM_BRANDING.secondary,
            })
          }
        >
          <Plus className="mr-1.5 h-3.5 w-3.5" aria-hidden />
          Adicionar cor secundária
        </Button>
      )}

      {showPreview ? (
        <TeamBrandingPreview
          branding={previewBranding}
          teamName={teamName}
          shortName={shortName}
          playerCount={playerCount}
          compact={compact}
        />
      ) : null}
    </div>
  );
}

type TeamBrandingPreviewProps = {
  readonly branding: ReturnType<typeof getTeamBranding>;
  readonly teamName: string;
  readonly shortName: string;
  readonly playerCount: number;
  readonly compact?: boolean;
};

export function TeamBrandingPreview({
  branding,
  teamName,
  shortName,
  playerCount,
  compact = false,
}: TeamBrandingPreviewProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <div className={compact ? "h-10 w-full" : "h-14 w-full"} style={teamBannerCoverStyle(branding)} />
      <div className={compact ? "space-y-2 p-3" : "space-y-3 p-4"}>
        <div className="flex items-center gap-3">
          <div
            className={
              compact
                ? "flex h-10 w-10 shrink-0 items-center justify-center rounded-md font-display text-xs font-bold tracking-wider shadow-inner"
                : "flex h-12 w-12 shrink-0 items-center justify-center rounded-md font-display text-sm font-bold tracking-wider shadow-inner"
            }
            style={teamAvatarStyle(branding)}
          >
            {shortName}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-sm font-bold">{teamName || "Seu clube"}</p>
            {!compact ? (
              <p className="text-xs text-muted-foreground">
                <span style={{ color: branding.accent }}>{playerCount} jogadores</span>
                <span className="text-muted-foreground"> · </span>
                <span style={{ color: branding.accent }}>11 vitórias</span>
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const normalized = normalizeHexColor(value);
  const pickerValue = isValidHexColor(normalized) ? normalized : DEFAULT_TEAM_BRANDING.primary;

  return (
    <label className="block">
      <span className="mb-1 block text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      <div className="flex items-center gap-2 rounded-md border border-border bg-background/40 p-1.5">
        <input
          type="color"
          value={pickerValue}
          onChange={(event) => onChange(event.target.value)}
          className="h-7 w-7 shrink-0 cursor-pointer rounded border-0 bg-transparent"
          style={{ padding: 0 }}
        />
        <input
          type="text"
          value={value}
          onChange={(event) => onChange(normalizeHexColor(event.target.value))}
          className="w-full bg-transparent font-mono text-xs uppercase outline-none"
          maxLength={7}
        />
      </div>
    </label>
  );
}
