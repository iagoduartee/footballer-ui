function startOfLocalDay(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

function isSameLocalDay(a: Date, b: Date): boolean {
  return startOfLocalDay(a) === startOfLocalDay(b);
}

function calendarDaysBetween(from: Date, to: Date): number {
  return Math.floor((startOfLocalDay(to) - startOfLocalDay(from)) / 86_400_000);
}

function formatMinutesAgo(minutes: number): string {
  return minutes === 1 ? "há 1 minuto" : `há ${minutes} minutos`;
}

function formatHoursAgo(hours: number): string {
  return hours === 1 ? "há 1 hora" : `há ${hours} horas`;
}

function formatDaysAgo(days: number): string {
  return days === 1 ? "há 1 dia" : `há ${days} dias`;
}

export function formatFeedRelativeTime(iso: string, now: Date = new Date()): string {
  const parsed = new Date(iso);
  const parsedTime = parsed.getTime();

  if (Number.isNaN(parsedTime)) {
    return "—";
  }

  const diff = now.getTime() - parsedTime;

  // Display-only: a future occurredAt should not render as a fixed date for recent events.
  if (diff < 0) {
    if (isSameLocalDay(parsed, now)) {
      return "agora";
    }
    const daysUntil = calendarDaysBetween(now, parsed);
    if (daysUntil < 7) {
      return "agora";
    }
    return parsed.toLocaleDateString("pt-BR");
  }

  if (isSameLocalDay(parsed, now)) {
    const minutes = Math.floor(diff / 60_000);
    if (minutes < 1) {
      return "agora";
    }
    if (minutes < 60) {
      return formatMinutesAgo(minutes);
    }
    const hours = Math.floor(minutes / 60);
    return formatHoursAgo(hours);
  }

  const days = calendarDaysBetween(parsed, now);
  if (days < 7) {
    return formatDaysAgo(days);
  }

  return parsed.toLocaleDateString("pt-BR");
}
