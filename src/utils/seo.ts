export const SITE_NAME = "Stock Harvesting";
export const SITE_DESCRIPTION =
  "Stock Harvesting is a stock research workspace for Indian investors: free charts for every stock, sector and index strength, weekly standouts, backtest history, watchlists and price alerts.";

export const SITE_ALTERNATE_NAMES = [
  "StockHarvesting",
  "Stock Harvesting India",
];

export const SITE_LOGO_PATH = "/web-app-manifest-512x512.png";

export function getSocialProfiles(): string[] {
  return (process.env.NEXT_PUBLIC_SOCIAL_PROFILES ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter((value) => value.startsWith("https://"));
}

export function getGoogleSiteVerification(): string | undefined {
  return process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined;
}

export function getSiteUrl() {
  const rawUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!rawUrl) return new URL("http://localhost:3000");

  try {
    return new URL(rawUrl);
  } catch {
    return new URL("http://localhost:3000");
  }
}

export function absoluteUrl(path = "/") {
  return new URL(path, getSiteUrl()).toString();
}

export function getAdminHost() {
  return process.env.NEXT_PUBLIC_ADMIN_HOST?.trim() || null;
}

export function getAdminOrigin() {
  const adminHost = getAdminHost();
  return adminHost ? `${getSiteUrl().protocol}//${adminHost}` : null;
}

export function adminPath(internalPath: string): string {
  if (!getAdminHost()) return internalPath;
  if (internalPath === "/admin") return "/";
  if (internalPath.startsWith("/admin/"))
    return internalPath.slice("/admin".length);
  return internalPath;
}
