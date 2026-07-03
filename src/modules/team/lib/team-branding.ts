import type { CSSProperties } from "react";

export type TeamBrandingColors = {
  readonly primaryColor?: string | null;
  readonly secondaryColor?: string | null;
  readonly accentColor?: string | null;
};

export type ResolvedTeamBranding = {
  readonly primary: string;
  readonly secondary: string | null;
  readonly accent: string;
  readonly hasCustom: boolean;
  readonly usesSecondary: boolean;
};

export type TeamBrandingDraft = {
  readonly primaryColor: string;
  readonly secondaryColor: string | null;
  readonly accentColor: string;
};

export const DEFAULT_TEAM_BRANDING = {
  primary: "#16A34A",
  secondary: "#14532D",
  accent: "#FFFFFF",
} as const;

function hasAnyCustomColor(source?: TeamBrandingColors | null): boolean {
  return Boolean(
    source?.primaryColor || source?.secondaryColor || source?.accentColor,
  );
}

function shadeHex(hex: string, amount: number): string {
  const normalized = hex.replace("#", "");
  if (normalized.length !== 6) {
    return hex;
  }

  const channels = [0, 2, 4].map((index) =>
    Number.parseInt(normalized.slice(index, index + 2), 16),
  );
  const factor = 1 + amount;

  const shaded = channels.map((channel) =>
    Math.max(0, Math.min(255, Math.round(channel * factor))),
  );

  return `#${shaded.map((value) => value.toString(16).padStart(2, "0")).join("")}`;
}

export function getTeamBranding(
  source?: TeamBrandingColors | null,
): ResolvedTeamBranding {
  if (!hasAnyCustomColor(source)) {
    return {
      primary: DEFAULT_TEAM_BRANDING.primary,
      secondary: DEFAULT_TEAM_BRANDING.secondary,
      accent: DEFAULT_TEAM_BRANDING.accent,
      hasCustom: false,
      usesSecondary: true,
    };
  }

  const primary = source?.primaryColor ?? DEFAULT_TEAM_BRANDING.primary;
  const usesSecondary = source?.secondaryColor != null && source.secondaryColor !== "";
  const secondary = usesSecondary ? source!.secondaryColor! : null;
  const accent = source?.accentColor ?? DEFAULT_TEAM_BRANDING.accent;

  return {
    primary,
    secondary,
    accent,
    hasCustom: true,
    usesSecondary,
  };
}

export function teamBannerCoverStyle(branding: ResolvedTeamBranding): CSSProperties {
  if (branding.usesSecondary && branding.secondary) {
    return {
      background: `linear-gradient(90deg, ${branding.secondary} 0%, ${branding.primary} 60%, ${branding.accent} 140%)`,
    };
  }

  const darkerPrimary = shadeHex(branding.primary, -0.18);
  return {
    background: `linear-gradient(90deg, ${darkerPrimary} 0%, ${branding.primary} 55%, ${branding.accent} 140%)`,
  };
}

export function teamBadgeStyle(branding: ResolvedTeamBranding): CSSProperties {
  return {
    background: branding.primary,
    color: branding.accent,
    border: `2px solid ${branding.accent}`,
  };
}

export function teamAvatarStyle(branding: ResolvedTeamBranding): CSSProperties {
  if (branding.usesSecondary && branding.secondary) {
    return {
      background: `linear-gradient(135deg, ${branding.secondary}, ${branding.primary})`,
      color: branding.accent,
      border: `2px solid ${branding.accent}`,
    };
  }

  const darkerPrimary = shadeHex(branding.primary, -0.15);
  return {
    background: `linear-gradient(135deg, ${darkerPrimary}, ${branding.primary})`,
    color: branding.accent,
    border: `2px solid ${branding.accent}`,
  };
}

const HEX_COLOR_PATTERN = /^#[0-9A-Fa-f]{6}$/;

export function isValidHexColor(value: string): boolean {
  return HEX_COLOR_PATTERN.test(value.trim());
}

export function normalizeHexColor(value: string): string {
  const trimmed = value.trim();
  if (!trimmed.startsWith("#")) {
    return `#${trimmed}`;
  }
  return trimmed;
}

export function colorsToDraft(source?: TeamBrandingColors | null): TeamBrandingDraft {
  if (!hasAnyCustomColor(source)) {
    return createDefaultBrandingDraft();
  }

  return {
    primaryColor: source?.primaryColor ?? DEFAULT_TEAM_BRANDING.primary,
    secondaryColor: source?.secondaryColor ?? null,
    accentColor: source?.accentColor ?? DEFAULT_TEAM_BRANDING.accent,
  };
}

export function createDefaultBrandingDraft(): TeamBrandingDraft {
  return {
    primaryColor: DEFAULT_TEAM_BRANDING.primary,
    secondaryColor: null,
    accentColor: DEFAULT_TEAM_BRANDING.accent,
  };
}

export function draftToColors(draft: TeamBrandingDraft): TeamBrandingColors {
  return {
    primaryColor: draft.primaryColor,
    secondaryColor: draft.secondaryColor,
    accentColor: draft.accentColor,
  };
}

export function isBrandingDraftValid(draft: TeamBrandingDraft): boolean {
  if (!isValidHexColor(draft.primaryColor)) {
    return false;
  }
  if (!isValidHexColor(draft.accentColor)) {
    return false;
  }
  if (draft.secondaryColor != null && !isValidHexColor(draft.secondaryColor)) {
    return false;
  }
  return true;
}

export function brandingDraftsEqual(
  left: TeamBrandingDraft,
  right: TeamBrandingDraft,
): boolean {
  return (
    left.primaryColor === right.primaryColor &&
    left.secondaryColor === right.secondaryColor &&
    left.accentColor === right.accentColor
  );
}
