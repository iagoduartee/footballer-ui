import { formatMatchDate } from "@/shared/utils";

export function formatFeedTimestamp(iso: string): string {
  return formatMatchDate(iso);
}
