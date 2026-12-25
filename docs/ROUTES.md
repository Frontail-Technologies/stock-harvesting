# Routes

Route inventory as of this audit. Hostname routing is handled entirely by
`src/proxy.ts` — see [AUTH_ARCHITECTURE.md](./AUTH_ARCHITECTURE.md) §1 and
below for its exact rewrite/redirect logic.

## PUBLIC (no auth)

| Path | File | Notes |
|---|---|---|
| `/` | `src/app/page.tsx` | Landing page. Indexable, sitemap-listed |
| `/about` | `src/app/(public)/about/page.tsx` | `AboutPage` (`src/features/company`), in the landing look with its own navbar/footer shell (not `PublicPageShell`): hero + update stack, facts, "Why we built it" (three `SpotArt` cards), the six feature cards (`FeatureCards`), principles 2×2, the landing `MarketsSection` and final CTA. Indexable |
| `/features` | `src/app/(public)/features/page.tsx` | `FeaturesIndexPage` (`src/features/feature-pages`): one card per feature with its product visual. Indexable, in the sitemap |
| `/features/[slug]` | `src/app/(public)/features/[slug]/page.tsx` | `FeatureDetailPage` for `charts`, `sector-strength`, `weekly-standouts`, `backtest`, `alerts`, `snapshots` (static params, `dynamicParams = false`, anything else 404s). Sections: hero with product visual; "What it takes off your plate" bento (three cards + one wide dark card, each with a purpose-built `FeatureVignette`: list, mini chart, past-weeks bars, notifications, share or search card, described in the data file); "Everything it does" capability list; "Who it's for" (four audiences with `SpotArt` and checklists); "Works with" (three related features with page-specific text); "What it is not" 2×2 limits card + disclaimer link; FAQ (+ FAQPage JSON-LD); final CTA. Public navbars show a Features menu (`FeaturesMenu`) with a preview of each feature. Indexable, in the sitemap |
| `/contact` | `src/app/(public)/contact/page.tsx` | `ContactPage` — mailto links to `SUPPORT_EMAIL` (no backend form). Indexable |
| `/privacy` | `src/app/(public)/privacy/page.tsx` | Privacy Policy (`LegalDocument` + `PRIVACY_POLICY`, `src/features/legal`). Indexable |
| `/terms` | `src/app/(public)/terms/page.tsx` | Terms of Use (`TERMS_OF_USE`). Indexable |
| `/disclaimer` | `src/app/(public)/disclaimer/page.tsx` | Not-investment-advice disclaimer (`DISCLAIMER`). Indexable |
| `/stocks/[exchange]/[symbol]` | `src/app/(public)/stocks/[exchange]/[symbol]/page.tsx` | Server-rendered public stock page (`StockDetailPage`), free without signup. See "Public stock pages" below. Indexable only for BSE 500 members; every other stock renders `noindex, follow` |
| `/login` | `src/app/(app)/login/page.tsx` | `LoginScreen`, USER portal login (noindex via the `(app)` layout). `AuthLayout` (shared with forgot/reset password): desktop splits into a tinted panel over the animated `HarvestField` dot field (back-to-home button, logo, "Thousands of stocks, sorted." and `AuthShowcase`: floating example-data cards — weekly standouts with labelled "1W price move" values, price alert, sector strength and backtest — whose contents rotate every 4.5 s, paused for reduced motion) and a plain white form column with Terms/Privacy links; phones show only the form column with a back button and the logo |

## Public pages: shell, legal content and footer

- `/about`, `/contact`, `/privacy`, `/terms` and `/disclaimer` render inside
  `PublicPageShell` (`src/features/landing/components`): the landing
  `Navbar` with absolute links (`/charts`, `/#workflow`, `/#stocks`,
  `/about`) and the shared `Footer`.
- Legal text lives as data in `src/features/legal/content/*.ts`, rendered by
  `LegalDocument`. `LEGAL_LAST_UPDATED` and `SUPPORT_EMAIL` are in
  `src/features/legal/constants.ts` — bump the date whenever a policy text
  changes. The Privacy Policy lists the third parties the code actually
  uses (Google Sign-In, Cloudflare Turnstile, Google Analytics, Google
  AdSense, Google Gemini for AI chart review, push notifications); keep it
  in step when one is added or removed.
- The `Footer` (landing, stock pages and public pages) has Product,
  Company and Legal groups and a one-line not-investment-advice notice.
  Its product links are absolute (`/#workflow`), so they work from any page.

## Search indexing

- `src/app/(app)/layout.tsx` sets `robots: noindex, nofollow` for the whole
  `(app)` group: login, password reset, charts, dashboard, watchlists,
  widget, billing and admin. Pages in that group don't need to repeat it.
- The root layout sets **no** `alternates.canonical`. A parent canonical
  is inherited by every page that doesn't override it, so each indexable
  page sets its own.
- `src/app/sitemap.ts` lists only indexable pages: `/`, `/about`, `/contact`,
  `/privacy`, `/terms`, `/disclaimer` plus every BSE 500 stock page, from
  `GET /api/market-data/public/stocks/indexable`. It is `force-dynamic` so
  `next build` never needs the API; the backend caches the list for an hour.
  `src/app/robots.ts` disallows `/admin`, `/dashboard` and `/api/`. Other
  private pages rely on `noindex` instead, because a robots.txt disallow
  would stop crawlers from ever seeing the tag.
- In production, Cloudflare's managed robots.txt block is prepended to
  this file's output (it blocks AI-training crawlers).

## Public stock pages

`/stocks/[exchange]/[symbol]` is the SEO entry point for every listed
stock. Data comes from two public, **database-only** backend routes, so
crawlers and anonymous traffic never trigger a GlobalDataFeeds call (that
would spend the hourly quota the daily candle sync depends on):

- `GET /api/market-data/public/stocks/:symbol/summary?exchange=` — name,
  sector/industry, latest session and change, 52-week high/low with dates
  and distance from the high, 1W/1M/3M/6M/1Y change, the last ten
  sessions, public index memberships (the internal `BSE-CLASSIFIED`
  universe is excluded), up to six same-industry peers, and `indexable`.
  Every derived number comes from the backend (`summarizeDailyRows`); the
  frontend only formats it into sentences (`stock-detail-copy.ts`).
  404 for an instrument outside the active universe.
- `GET /api/market-data/public/candles/:symbol?exchange=` — the daily chart.

The page must not use `/api/market-data/stocks/search`: that route can
hydrate unknown symbols from the provider. The page follows the landing
section design (`.landing-root` tokens, `.landing-section` bands that
alternate with `.landing-tint`, `LandingSectionHeading` eyebrow + heading with
a gold-highlighted phrase, IBM Plex Mono for numbers). Order: a hero band
(faded `HarvestField` dots, header with name, chips, price and change pill,
then the chart beside a sidebar with `StockKeyStats` and index memberships,
and for guests a full-width black sign-up strip `StockAnalysisUnlock` under
both; on phones the sidebar follows the chart); "Overview" (generated "share price today" text
beside the performance tiles on a dotted stage); "Price history" (tinted,
recent sessions table); "Similar stocks" (linked peer cards); "FAQ" (tinted,
the landing `FaqAccordion` with its `items` prop and an "Open full chart"
button); then the landing `FinalCtaSection`. BreadcrumbList + FAQPage JSON-LD.
No fundamentals/financials are shown (there is no data source for them),
and no Weekly Strong/Harvest output appears — the signed-out call to action
points to signup for that instead. `indexable` (and the sitemap) is BSE 500
only for the first rollout (`PUBLIC_INDEXABLE_COLLECTION_CODE` in
`backend/src/modules/market-data/market-data.public-stock.ts`). Responses
are cached: 15 min in the backend, 30 min in Next's fetch cache.

## USER PORTAL (main host, `AuthGuard`-gated)

| Path | File | Notes |
|---|---|---|
| `/charts` | `src/app/(app)/charts/page.tsx` | Renders `ScannerPage` — the canonical charting workspace. **Open to signed-out visitors** (chart only; Harvest signals, backtest, saved drawings and watchlists need login — see [CHARTS.md](./CHARTS.md) "Signed-out visitors"). Has its own toolbar, not wrapped in `AppShell` |
| `/dashboard` | `src/app/(app)/dashboard/page.tsx` | Live in all environments (the `NODE_ENV=production` redirect that used to gate this was removed — see `docs/KNOWN_ISSUES.md`) |
| `/dashboard/collections/[code]` | `.../dashboard/collections/[code]/page.tsx` | Always `redirect(`/dashboard?segment=${code}`)` — no independent rendering |
| `/watchlists` | `src/app/(app)/watchlists/page.tsx` | `WatchlistsPage`, wrapped in `AppShell` |

### Dead-implementation redirect stubs (route kept as a cheap compat redirect; the feature code behind it was deleted)

| Path | Redirects to | Status |
|---|---|---|
| `/stocks` | `/charts` | `StocksTable`/`StockTableToolbar`/`use-live-stock-prices` deleted (confirmed zero importers). `StockQuickChartPreview` — the one component that lived in the same feature folder — was **kept**; it's actively used by `WeeklyStrongStockTable` on the live Dashboard, not part of this dead route |
| `/profile` | `/charts` | `src/features/profile/*` deleted entirely (confirmed zero importers) |

No evidence either was ever a real, externally-linked page. If reviving
either, it's a real feature-reactivation task starting from nothing, not
a bug fix.

### Legacy redirect

`/scanner` → `/charts` — framework-level, `next.config.ts`'s `redirects()`
(308 permanent, forwards all query params automatically), not a page.
`src/app/(app)/scanner/page.tsx` no longer exists (deleted).

## ADMIN PORTAL (`/admin/**` internally; bare paths on the real admin host)

| Internal path | Admin-host path | File | Notes |
|---|---|---|---|
| `/admin` | `/` | `admin/page.tsx` | If no admin host configured, `redirect("/admin/users")`; on the real admin host, renders `AdminUsersPage` directly |
| `/admin/login` | `/login` | `admin/login/page.tsx` | `AdminLoginScreen` — **not** wrapped in `AdminShell` |
| `/admin/users` | `/users` | `admin/users/page.tsx` | |
| `/admin/ai-settings` | `/ai-settings` | `admin/ai-settings/page.tsx` | |
| `/admin/ads` | `/ads` | `admin/ads/page.tsx` | Renders `AdminMonetizationPage` — route says "ads", component says "monetization" |
| `/admin/data-providers` | `/data-providers` | `admin/data-providers/page.tsx` | |
| `/admin/data-provider` | `/data-provider` | `admin/data-provider/page.tsx` | **Dead** — always `redirect(adminPath("/admin/data-providers"))`, legacy singular→plural |
| `/admin/jobs` | `/jobs` | `admin/jobs/page.tsx` | Redirect stub — always `redirect(adminPath("/admin/users"))`. `AdminJobsPage` component (formerly orphaned) was deleted |
| `/admin/market-collections` | `/market-collections` | `admin/market-collections/page.tsx` | |
| `/admin/market-collections/[id]` | `/market-collections/[id]` | `admin/market-collections/[id]/page.tsx` | |

Every admin page except `/admin/login` is wrapped in `AdminShell`
(session-gate + `AdminSidebar`).

## Hostname-sensitive routing — `src/proxy.ts`

`ADMIN_HOST = getAdminHost()` (`NEXT_PUBLIC_ADMIN_HOST` env var; `null` ⇒
proxy is a no-op, `/admin/**` stays on the main host).

- **Request host === `ADMIN_HOST`**: any path already starting with
  `/admin` passes through unchanged (only hit by a stale bookmark — every
  real admin link already uses the stripped form via `adminPath()`).
  Everything else is **rewritten** (URL bar unchanged) to
  `/admin${pathname === "/" ? "" : pathname}`. So `admin.host/users` serves
  `admin/users/page.tsx` while the browser still shows `admin.host/users`.
- **Request host is the main host** and path starts with `/admin`:
  **308-redirected** (URL bar changes) to `ADMIN_HOST`, with `/admin`
  stripped. `stockharvesting.com/admin/users` → `admin.stockharvesting.com/users`.
- Matcher excludes `_next/static`, `_next/image`, and any path containing a
  dot (static files) — only route-like paths hit the proxy.
- **File location matters**: this file must live at `src/proxy.ts` (this
  project uses a `src/` dir), not the repo root — see
  [AUTH_ARCHITECTURE.md](./AUTH_ARCHITECTURE.md) §12 for the regression
  this caused when misplaced.

## BACKEND / API

All mounted in `backend/src/app.ts`. Prefix constants live in
`backend/src/shared/constants/routes.ts` (`API_ROUTES`).

| Prefix | Router | Auth |
|---|---|---|
| `/api/health` | inline | none |
| `/api/auth` | `authRouter` | mixed (see [AUTH_ARCHITECTURE.md](./AUTH_ARCHITECTURE.md)) |
| `/api/admin-auth` | `adminAuthRouter` | mixed, ADMIN portal only |
| `/api/users` | `usersRouter` | `requireAuth` |
| `/api/market-data` | `marketDataRouter` | `requireAuth` |
| `/api/market-collections` | `marketCollectionsRouter` | `requireAuth` |
| `/api/scanner` | `scannerRouter` **and** `drawingsRouter` | `requireAuth` (both share this one prefix) |
| `/api/admin` | `adminRouter` | `requireAdminAuth` + `requireAdmin` |
| `/api/ai` | `aiRouter` | `requireAuth` |
| `/api/price-alerts` | `priceAlertsRouter` | `requireAuth` |
| `/api/push-subscriptions` | `pushSubscriptionsRouter` | mixed (public-key GET is open) |
| `/api/watchlists` | `watchlistsRouter` | `requireAuth` |
| `/api/monetization` | `monetizationRouter` | mixed (public config GET is open) |
| `/api/weekly-strong-backtest` | `weeklyStrongBacktestRouter` | `requireAuth` |
| `/ws/market` | market-stream gateway (not in `app.ts` — attached directly to the HTTP server in `backend/src/server.ts`) | JWT via query param or `Sec-WebSocket-Protocol` |

`/api/scanner` carries **two** routers (scan rules/runs and drawings) —
don't assume every route under that prefix belongs to `scanner.routes.ts`.

## Search and sharing metadata

- `src/app/opengraph-image.tsx` (and `twitter-image.tsx`, which re-exports it)
  generates the 1200×630 share image for every page that doesn't have its own:
  dark card, logo, "Thousands of stocks. We do the sorting." File-based images
  override `openGraph.images` in config, so pages don't set images by hand.
- Home (`src/app/page.tsx`) title starts with the brand ("Stock Harvesting |
  …") and its JSON-LD `@graph` holds `WebSite` (with `alternateName`),
  `Organization` (square 512px logo, optional `sameAs` from
  `NEXT_PUBLIC_SOCIAL_PROFILES`), `SoftwareApplication` (free offer) and
  `FAQPage` (the landing FAQ, shared from `src/features/landing/lib/landing-faq.ts`).
- Feature pages add `BreadcrumbList` + `FAQPage`; `/about` adds `AboutPage` +
  `BreadcrumbList`; stock pages keep their own `BreadcrumbList` + `FAQPage`.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` adds the Search Console verification tag.
