import {
  buildCareerStatsCaption,
  createCareerStatsCardImage,
} from "@/modules/media-studio/services/career-stats-card.service";
import {
  buildTeamPerformanceCaption,
  createTeamPerformanceCardImage,
  type TeamCardLayout,
} from "@/modules/media-studio/services/team-performance-card.service";
import type {
  SocialCardFormat,
  SocialCardPayload,
} from "@/modules/media-studio/types/social-card.types";
import {
  buildMatchShareCaption,
  createMatchShareImage,
} from "@/modules/match/services/match-share-image.service";

export type { TeamCardLayout };

export async function createSocialCardImage(
  payload: SocialCardPayload,
  format: SocialCardFormat,
  options?: { readonly teamLayout?: TeamCardLayout },
): Promise<Blob> {
  switch (payload.type) {
    case "career-stats":
      return createCareerStatsCardImage(payload.data, format);
    case "last-match":
      return createMatchShareImage(payload.data, format);
    case "team-performance":
      return createTeamPerformanceCardImage(
        payload.data,
        format,
        options?.teamLayout ?? "narrative",
      );
  }
}

export function buildSocialCardCaption(
  payload: SocialCardPayload,
  options?: { readonly teamLayout?: TeamCardLayout },
): string {
  switch (payload.type) {
    case "career-stats":
      return buildCareerStatsCaption(payload.data);
    case "last-match":
      return buildMatchShareCaption(payload.data);
    case "team-performance":
      return buildTeamPerformanceCaption(
        payload.data,
        options?.teamLayout ?? "narrative",
      );
  }
}

export function buildSocialCardFileName(payload: SocialCardPayload): string {
  const slug = (value: string) => value.toLowerCase().replace(/\s+/g, "-");

  switch (payload.type) {
    case "career-stats":
      return `footballer-carreira-${slug(payload.data.playerName)}.png`;
    case "last-match":
      return `footballer-partida-${slug(payload.data.playerName)}.png`;
    case "team-performance":
      return `footballer-time-${slug(payload.data.teamName)}.png`;
  }
}
