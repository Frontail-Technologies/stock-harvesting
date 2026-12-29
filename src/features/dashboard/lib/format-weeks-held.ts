const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export function formatWeeksHeld(
  inSince: string | null | undefined,
  weekEnding: string | null | undefined,
): string {
  if (!inSince || !weekEnding) return "";
  const elapsed = Date.parse(`${weekEnding}T00:00:00Z`) - Date.parse(`${inSince}T00:00:00Z`);
  if (Number.isNaN(elapsed)) return "";
  const weeks = Math.round(elapsed / WEEK_MS);
  if (weeks <= 0) return "New this week";
  return weeks === 1 ? "1 week" : `${weeks} weeks`;
}
