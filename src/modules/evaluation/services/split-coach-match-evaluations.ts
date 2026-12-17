import type { CoachMatchEvaluationListItem } from "@/modules/evaluation/types/evaluation.types";

export const DASHBOARD_PENDING_PREVIEW_LIMIT = 3;

type SortDirection = "asc" | "desc";

function matchTime(item: CoachMatchEvaluationListItem): number | null {
  if (!item.date) return null;
  const time = new Date(item.date).getTime();
  return Number.isNaN(time) ? null : time;
}

function compareEvaluations(
  left: CoachMatchEvaluationListItem,
  right: CoachMatchEvaluationListItem,
  direction: SortDirection,
): number {
  const leftTime = matchTime(left);
  const rightTime = matchTime(right);
  const leftMissing = leftTime == null;
  const rightMissing = rightTime == null;
  if (leftMissing !== rightMissing) return leftMissing ? 1 : -1;
  if (leftTime !== rightTime) {
    const diff = (leftTime as number) - (rightTime as number);
    return direction === "asc" ? diff : -diff;
  }
  const createdDiff = new Date(left.createdAt).getTime() - new Date(right.createdAt).getTime();
  return direction === "asc" ? createdDiff : -createdDiff;
}

export function splitCoachMatchEvaluations(items: readonly CoachMatchEvaluationListItem[]): {
  readonly pending: readonly CoachMatchEvaluationListItem[];
  readonly past: readonly CoachMatchEvaluationListItem[];
} {
  const pending = items
    .filter((item) => !item.isSubmitted)
    .sort((left, right) => compareEvaluations(left, right, "asc"));
  const past = items
    .filter((item) => item.isSubmitted)
    .sort((left, right) => compareEvaluations(left, right, "desc"));
  return { pending, past };
}
