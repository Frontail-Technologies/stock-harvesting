# Feature Registry

Status + location of every major feature. "Status" is `live`, `disabled in
production`, or `dead/orphaned` (route exists but always redirects and no
other code imports its components).

## Charts (product name; internal folders still say "scanner")

- **Status**: live, primary USER-portal surface.
- **Frontend**: `src/features/scanner/*` (~35 components), route
  `/charts` (`src/app/(app)/charts/page.tsx`).
- **Backend**: `backend/src/modules/market-data/*` (candles),
  `backend/src/modules/scanner/*` (scan rules/runs/results),
  `backend/src/modules/drawings/*`, `backend/src/modules/price-alerts/*`,
  `backend/src/modules/market-stream/*` (realtime).
- **Main hooks**: URL↔store sync in `ScannerPage.tsx`,
  `useScannerUiStore`, `useMarketStream`.
- **Main APIs**: `/api/market-data/*`, `/api/scanner/*` (scans + drawings),
  `/api/price-alerts/*`, `/ws/market`.
- **Depends on**: Global Search (symbol selection), Watchlists (in-chart
  panel), PWA/Push (alert notifications).
- **Detail**: [CHARTS.md](./CHARTS.md).

## Dashboard

- **Status**: live in development, **redirects to `/charts` in
  production** (`IS_PRODUCTION_LOCKDOWN`). See
  [KNOWN_ISSUES.md](./KNOWN_ISSUES.md).
- **Frontend**: `src/features/dashboard/*`, route `/dashboard`.
- **Backend**: `backend/src/modules/market-data/*`
  (`computeAllRelativeStrengthMetrics`, dashboard-snapshot store),
  `backend/src/modules/market-collections/*`,
  `backend/src/modules/weekly-strong-backtest/*`.
- **Main hooks**: `useCollectionRelativeStrength`, `useIndexRelativeStrength`,
  `useCollectionWeeklyStrongStocks`, `useWeeklyStrongBacktestStacked`.
- **Main APIs**: `/api/market-collections/:code/relative-strength`,
  `/api/market-data/index-relative-strength`,
  `/api/weekly-strong-backtest/*`.
- **Depends on**: Market Collections (membership), Backtest (its own
  section within the page).
- **Detail**: [DASHBOARD.md](./DASHBOARD.md).

## Watchlists

- **Status**: live.
- **Frontend**: `src/features/watchlists/*` (standalone `/watchlists`
  page) **plus** two independent in-Charts surfaces under
  `src/features/scanner/components/` (`ScannerWatchlistSidebar`,
  `ScannerWatchlistWidget`).
- **Backend**: `backend/src/modules/watchlists/*`.
- **Main hooks**: `src/features/watchlists/hooks/use-watchlists.ts`.
- **Main APIs**: `/api/watchlists/*`.
- **Depends on**: Global stock search (add-symbol input).
- **Detail**: [WATCHLISTS.md](./WATCHLISTS.md).

## Global Search

- **Status**: live.
- **Frontend**: `src/features/global-search/*` — one modal, mounted once
  in root layout, opened via navbar field / mobile sheet / Ctrl-Cmd-K.
- **Backend**: `/api/market-data/stocks/search` (via `market-data`
  module).
- **Main hooks/state**: `useSearchModalStore`, `useGlobalStockSearch`,
  `useSearchSuggestions`, `useRecentStocksStore`, `useStockDestination`.
- **Before typing**: the last 4 stocks opened from search (per browser,
  `localStorage`; prices are fetched, never stored) and the biggest day
  moves among stocks in harvest in the first segment. Signed-out visitors
  only get recents.
- **Gold dot and sector** come from that same segment's harvest list, so a
  stock in harvest only in another segment shows neither. The search API
  returns no sector, which is why there is no sector filter.
- **Colours**: the popup carries `.harvest-surface`, so it looks the same
  over any page without changing the page behind it.
- **Depends on**: nothing feature-specific; consumed by Charts,
  Watchlists, landing/app navbars.

## Auth

- **Status**: live — strict two-portal architecture (recently completed).
- **Frontend**: `src/features/auth/*`.
- **Backend**: `backend/src/modules/auth/*`, `backend/src/modules/security/*`.
- **Main APIs**: `/api/auth/*`, `/api/admin-auth/*`.
- **Detail**: [AUTH_ARCHITECTURE.md](./AUTH_ARCHITECTURE.md) (read this
  one in full before touching any auth code — it's dense but everything
  matters).

## Admin

- **Status**: live.
- **Frontend**: `src/features/admin/*`, routes under `/admin/**`.
- **Backend**: `backend/src/modules/admin/*` (plus it reaches into
  market-collections, data-provider, ai, monetization services).
- **Main APIs**: `/api/admin/*`.
- **Detail**: [ADMIN_PORTAL.md](./ADMIN_PORTAL.md).

## Market Data

- **Status**: live — the data backbone under Charts/Dashboard/Stocks.
- **Backend**: `backend/src/modules/market-data/*`,
  `backend/src/modules/data-provider/*`.
- **Frontend**: `src/features/market-data/*` (stocks/candles/exchange-rate
  queries + paint cache), `src/features/market/*` (exchange selector).
- **Main APIs**: `/api/market-data/*`.
- **Detail**: [MARKET_DATA.md](./MARKET_DATA.md), [PROVIDERS.md](./PROVIDERS.md).

## Price Alerts

- **Status**: live.
- **Frontend**: `src/features/price-alerts/*` (a top-level feature, not
  nested under Scanner, despite being surfaced only inside Charts'
  toolbar via `ScannerPriceAlertMenu`).
- **Backend**: `backend/src/modules/price-alerts/*`,
  `backend/src/modules/push-subscriptions/*` (alert-triggered push
  notifications).
- **Main APIs**: `/api/price-alerts/*`, `/api/push-subscriptions/*`.
- **Depends on**: PWA/Push for delivery.
- **Shared domain types**: `PriceAlertCondition`/`PriceAlertStatus` live in
  `price-alerts.types.ts`, not `price-alerts.service.ts` — this is what lets
  `push-subscriptions.service.ts` depend only on that types file
  (`PriceAlertCondition`, for `sendPriceAlertNotification`'s input) without
  importing `price-alerts.service.ts` itself, avoiding a
  price-alerts ↔ push-subscriptions service cycle.

## Drawings

- **Status**: live.
- **Frontend**: no standalone feature folder — lives inside
  `src/features/scanner/{tools,components}` (`DrawingOverlay.tsx`,
  `DrawingStyleToolbar.tsx`, `ChartToolsBar.tsx`, `tools/drawing-*.ts`).
- **Backend**: `backend/src/modules/drawings/*`, table `scanner_drawings`.
- **Main APIs**: `/api/scanner/workspaces/:symbol/:timeframe`,
  `/api/scanner/drawings/:id`.
- **Detail**: [CHARTS.md](./CHARTS.md).

## Snapshots/Share

- **Status**: live, but **not what the name might suggest** — this is
  client-side chart-image capture (canvas → PNG, download/copy/share),
  not a persisted server-side shareable snapshot. There is a separate,
  unrelated backend concept also called "snapshot"
  (`dashboard_metric_snapshots` — persisted computed *metrics*, see
  [DASHBOARD.md](./DASHBOARD.md)) — do not confuse the two.
- **Frontend**: `ChartSnapshotMenu.tsx` (menu) +
  `ScannerChartStage.tsx`'s `captureStageImage` (actual capture),
  `src/utils/download-blob.ts`. `ShareMenu.tsx` is a separate,
  image-free social-link-share feature (`src/features/scanner/lib/share-links.ts`).
- **Backend**: none — entirely client-side.

## Backtest

- **Status**: live.
- **Frontend**: `src/features/weekly-strong-backtest/*` +
  `src/features/dashboard/components/WeeklyStrongBacktestSection.tsx`
  (the actual chart/detail UI, embedded in Dashboard).
- **Backend**: `backend/src/modules/weekly-strong-backtest/*`.
- **Main APIs**: `/api/weekly-strong-backtest/:code`,
  `/api/weekly-strong-backtest/:code/:weekEnding`, plus admin
  generate/rebuild endpoints under `/api/admin/market-collections/:id/weekly-strong-backtest/*`.
- **Detail**: [BACKTEST.md](./BACKTEST.md).

## PWA/Push

- **Status**: live.
- **Frontend**: `src/features/pwa/*` (service-worker registration only —
  `PwaProvider`, `PwaInstallButton`). Actual push-subscription
  registration (`ensureBrowserPushSubscription`) lives in
  `src/features/price-alerts/api/push-client.ts` — **there is no
  `src/features/push-subscriptions` frontend folder**, despite the
  backend module being named that.
- **Backend**: `backend/src/modules/push-subscriptions/*` (uses the
  `web-push` package, VAPID keys via env).
- **Main APIs**: `/api/push-subscriptions/*`.

## Dead/orphaned (route exists, feature does not)

| Route | Feature folder | Component(s) |
|---|---|---|
| `/stocks` | `src/features/stocks/*` | `StocksTable`, `StockQuickChartPreview`, `StockTableToolbar` |
| `/profile` | `src/features/profile/*` | `ProfileOverview`, `ProfilePageContent`, `PlanCard`, `UsageOverview` |

Both routes unconditionally redirect to `/charts`; nothing else in `src`
imports these components. Treat reviving either as a real feature task.

## Public company and legal pages

- `src/features/legal` — `LegalDocument`, the Privacy Policy, Terms of Use
  and Disclaimer content, `SUPPORT_EMAIL`, `LEGAL_LINKS`/`COMPANY_LINKS`
  (used by the footer) and `buildPublicPageMetadata`.
- `src/features/company` — `AboutPage` (landing-style sections, reuses `FeatureCards`, `SpotArt`, `MarketsSection`, `FinalCtaSection`), `ContactPage`. Public pages with their own shell share `PUBLIC_NAV_LINKS` (`src/features/landing/lib/public-nav-links.ts`).
- `src/features/feature-pages` — public feature detail pages. All copy and
  structure lives in `lib/feature-pages.ts` (`FEATURE_PAGES`, one entry per
  slug); `FeatureDetailPage` / `FeaturesIndexPage` render it with the landing
  pieces (`LandingSectionHeading`, `FaqAccordion`, `FinalCtaSection`,
  `HarvestField`). `FeatureVisual` maps a visual key to a
  `marketing-visuals` replica for each page hero; each feature also has a `preview`
  vignette used on the `/features` cards and in the menu;
  `FeatureVignette` renders the small bento visuals from `lib/vignettes.ts` specs;
  `FeaturesMenu` is the navbar dropdown with a live preview; `SpotArt` holds
  the 24 small audience illustrations (one SVG kit, colours from the `.spot-art` CSS variables so
  they follow the theme). Rules: plain words, "Example data" under product
  visuals; real stock names (RELIANCE, TCS, INFY, HDFCBANK, ICICIBANK, SBIN)
  only where no price, % move, level or standout status is shown, fictional
  Indian-sounding names (NILGIRIINF, SAHYADRI, KONKANPH…) wherever numbers or
  standout/alert status appear; no Weekly Strong method or thresholds, no return or hit-ratio
  figures, and every page states what the feature is not. Linked from the
  landing feature list ("Learn more"), the navbar on public pages and the
  footer.
- `LandingSectionHeading` / `LandingTitleText` (`src/features/landing/components`)
  — the one heading shape for landing sections: a mono eyebrow label (no numbers;
  sections are not a sequence) and a
  title given as `[before, phrase, after]`; the phrase sits in a solid gold highlight block (`.landing-mark`); headings are left-aligned by default; only the hero keeps yellow text and adds
  the dashed gold "price line" underline (`.landing-mark-line`, draws in on
  scroll). Centred by default, `align="left"` beside other content (Market
  coverage).
- Landing page (`src/features/landing/LandingPage.tsx`) is positioned as
  "we take the research burden off you" — the weekly standouts are one feature
  among six, never the headline. Order: `HeroSection` (centred headline, "Open free
  charts" + account CTA; `HeroShowcase` = a large `PlatformChartVisual` over the
  `HarvestField` dot-field canvas, with example update notes floating around
  it), `NoiseVsListSection`, `FeatureTabsSection` (left: a vertical list of features, the active
  one a card with a gold left edge; the first feature starts open and clicking the
  open item toggles its text, no auto-advance and no "Free" badges; mobile is an
  accordion that also starts on the first item and toggles; right: a dotted stage showing that feature's product view: charts, sectors, weekly standouts, backtest, alerts, share —
  each with a burden → relief line),
  `WorkflowSection` (three simple cards on a tinted band: a scaled product visual on top — segment picker, updates feed, watchlist — and the step text below),
  `MarketsSection` (fact list beside a dotted India map, `IndiaDotMap`), `FaqSection` (tinted band, like `WorkflowSection`), `FinalCtaSection`
  (short black banner in both themes: white heading with a gold phrase, a gold and an outline button, and a small custom gold
  SVG of rising candles topped with wheat). Rules: no outer card around a visual (wrap replicas in `.landing-unframed`),
  one page background (no section bands), numbers only for the real steps.
  Landing type: headings in Archivo (`--font-archivo`)
  (normal width, `font-stretch: 100%`) via `.landing-hero-title` / `.landing-section-heading` /
  `.landing-feature-title`; body Manrope; prices and labels IBM Plex Mono.
  `.landing-root` re-tints the app colour tokens (`--background`, `--card`,
  `--popover`, `--muted`, `--border`) to the landing field palette so the
  product replicas sit on it naturally.
- `src/features/landing/lib/market-coverage.ts` — `LANDING_COVERAGE`
  (stock count, exchanges with `live`/`soon`), `DEFAULT_EXCHANGE`,
  `POPULAR_STOCKS`. Marketing copy never names an exchange directly ("Indian
  stocks"); anything that needs one reads it from here, so adding an exchange
  is a one-line change. Used by the landing page and `AboutPage`.
- `Footer` (`src/features/landing/components`) opens with `FooterHorizon`: a
  gold price line that draws in over a dot field, a "Happy harvesting" pill at
  its end and a scrolling ticker of fictional example stocks (paused for
  reduced motion).
- `PublicPageShell` (`src/features/landing/components`) — navbar + footer
  wrapper for these pages. See [ROUTES.md](./ROUTES.md).
- `src/features/marketing-visuals` — marketing illustrations that are
  HTML + inline SVG replicas of the real platform screens (no images), so
  the landing and About pages show what the product actually looks like:
  `PlatformChartVisual` (the Charts workspace: toolbar, tool rail, weekly
  candles with the yellow scan bands, Performance panel, range tabs;
  `compact` drops the outer chrome), `PlatformWidgetsVisual` (the four
  dashboard Harvest widgets, colours from `colorForDashboardLabel`),
  `PlatformHarvestTableVisual` (the Harvest Results card; `rows`, and
  `compact` hides Stock Name / In Since for narrow slots),
  `PlatformSegmentVisual` (dashboard Country/Segment picker open over the
  widgets), `PlatformBacktestVisual` (the Harvest Backtest stacked-by-sector
  chart with legend, period tabs and a hover tooltip),
  `PlatformWeeklyChangesVisual` (Stocks In / Stocks Out This Week) and
  `PlatformWatchlistVisual` (watchlist, price alert, share link),
  `PlatformShareVisual` (a saved snapshot thumbnail plus a copied share link) and
  `UpdatesStackVisual` (a feed of example updates: sector strength, weekly
  standouts, backtest ready, price alert). Data
  lives in `lib/platform-example-data.ts` and seeded candles in
  `lib/example-candles.ts` (`buildExampleCandles`), so every render is the
  same. Stocks are fictional and every visual is labelled "Example data";
  only a "Signal"/qualified marker is shown — never screening thresholds or
  logic. When a platform screen changes, update its replica. Do not copy
  layouts, copy structure or artwork from other products (including
  VakilMaster). Used by `AboutPage` and the landing page (`HeroShowcase`,
  `FeatureTabsSection`, `WorkflowSection`, `FinalCtaSection`). Scan-band colours come from the `--marketing-scan-band` /
  `--marketing-scan-edge` tokens in `globals.css`. The Performance panel in
  `PlatformChartVisual` shows its labels with blank value bars on purpose:
  marketing must not show return / hit-ratio figures (SEBI advertising rules
  on past performance).
