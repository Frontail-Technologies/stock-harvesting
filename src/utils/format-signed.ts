const MINUS_SIGN = "\u2212";

export function formatSigned(value: number, suffix = ""): string {
  const magnitude = Math.abs(value).toFixed(2);
  if (Number(magnitude) === 0) return `${magnitude}${suffix}`;
  return `${value < 0 ? MINUS_SIGN : "+"}${magnitude}${suffix}`;
}

export function toneClassForValue(value: number | null | undefined): string {
  if (typeof value !== "number" || Number(value.toFixed(2)) === 0) return "text-muted-foreground";
  return value > 0 ? "text-success" : "text-danger";
}
