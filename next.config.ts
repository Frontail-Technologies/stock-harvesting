import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a phone or another machine on the LAN load the dev server
  // (e.g. DEV_ALLOWED_ORIGINS=192.168.1.8 in .env.local). Dev-only; Next
  // ignores it in production builds.
  allowedDevOrigins: process.env.DEV_ALLOWED_ORIGINS?.split(",").map((origin) => origin.trim()).filter(Boolean) ?? [],
  // Scanner -> Charts product rename. A framework-level redirect (not a
  // page-level `redirect()` call) so it's the canonical, permanent (308)
  // migration path: checked before the filesystem/page resolution, works
  // for every old /scanner?... link regardless of how it was reached
  // (bookmark, shared URL, browser history), and - per Next's own
  // documented behavior - automatically forwards every query param not
  // named in `source` (symbol, exchange, watchlist, any future
  // share/tracking param) through to the destination untouched. No
  // application code needs to parse/reconstruct the query string for
  // this to work correctly.
  async redirects() {
    return [
      {
        source: "/scanner",
        destination: "/charts",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
