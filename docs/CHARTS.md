# Charts

Product-facing name: **Charts**. Internal code: still largely named
"Scanner" (`src/features/scanner/*`, `ScannerPage`, `scanner-ui-store`).
**This is intentional and retained** — the route/metadata/user-facing copy
was renamed; the internal feature folder was not. Do not "fix" this by
renaming files wholesale; do use "Charts" in any new user-facing copy.

## Canonical route

`/charts` → `src/app/(app)/charts/page.tsx` → `ScannerPage`
(`src/features/scanner/components/ScannerPage.tsx`). Has its own
toolbar — not wrapped in `AppShell`/`AppHeader`. Legacy `/scanner`
308-redirects here (`next.config.ts`). Still `noindex` (the `(app)` group).

## Signed-out visitors

`/charts` has no `AuthGuard`: a signed-out visitor gets the free chart
view. What each session state gets:

| | Signed out (`guest`) | Signed in |
|---|---|---|
| Daily/weekly/monthly candles, history range, chart types, range tabs, auto/% scale | Yes — `GET /charts/:symbol/candles` and `/history-range` are public, database-only routes | Yes |
| Drawing tools, snapshot, share, full screen, theme, stock search | Yes (drawings are local only, never saved) | Yes (drawings auto-save) |
| Harvest scan bands, backtest stats, lookback (1x/3x/5x), Stats/highlight toggles | No — hidden; the scanner hooks only run when authenticated | Yes |
| Current-day delayed candle, candle ensure-fresh, Refresh button, live market stream | No — these reach GlobalDataFeeds, so anonymous traffic must not trigger them (`useCurrentDayCandle`, the `ensureFresh` option of `useCandles`/`useProgressiveCandles`, and `useMarketStream` are gated on `authenticated`) | Yes |
| Watchlist sidebar/toggle, price alerts, account menu | No — a "Log in" button replaces the account menu | Yes |

`ScannerGuestPrompt` (a bar under the toolbar) invites guests to sign up
for Harvest signals, backtest stats and saved drawings. For guests the
chart is never blurred waiting on scanner analysis (`scannerAnalysisReady`
is true for `guest`).

## Bare `/charts` behavior

**No default stock is ever picked.** `hasStockInUrl = Boolean(symbolParam) && Boolean(exchangeParam)`
— both `?symbol=` and `?exchange=` must be present, or `ScannerEmptyState`
renders ("Search for a stock to open its chart") instead of a chart. A
URL with only one of the two params is treated identically to having
neither. See [REGRESSION_RULES.md](./REGRESSION_RULES.md).

## URL symbol + exchange authority

The URL is the **only** source of truth for which stock is open —
`useScannerUiStore`'s `persist` middleware explicitly excludes
`selectedSymbol`/`selectedExchange`/`selectedStock` from what's saved to
`localStorage`, specifically so a bare `/charts` visit can never reopen a
stale previously-selected stock.

Sync is bidirectional with loop prevention (`symbolSyncOriginRef`, values
`"url" | "user" | null`):

- **URL → store**: no stock in URL clears the store selection; a URL
  stock differing from the store writes it in.
- **Store → URL**: any in-app selection (search, watchlist click) calls
  `setStockParams()` → `router.replace(...)`, always writing **both**
  params together, never symbol-only, never for an empty selection.

If the URL names a stock not yet in the app's metadata cache (direct
link, external nav, back/forward), a minimal placeholder `Stock` is built
via `buildEmptyStock(exchange)` keyed to the URL's symbol; real
metadata/candles fill in once queries resolve.

## Global Search integration

`StockSearchCombobox.tsx` (in-toolbar) and the global
`GlobalStockSearchModal` (Ctrl/Cmd+K, navbar) both resolve to the same
symbol-selection path, which writes through the store→URL sync above.

## Candle loading / freshness

See [MARKET_DATA.md](./MARKET_DATA.md) for the full `getChartCandles`
freshness/backfill logic (empty/split/missing-range → full backfill;
stale-only → incremental refresh; fresh → no provider call). Charts is the
primary consumer of this path.

## Timeframe derivation

1W/1M are derived **in-process from stored daily rows**
(`deriveChartCandlesFromDailyRows` → `aggregateWeeklyCandles`/
`aggregateMonthlyCandles`, `backend/src/modules/market-data/candle-aggregation.ts`)
— not fetched independently per timeframe from the provider. A legacy
fallback path reads pre-stored `1W`/`1M` rows only if a symbol has zero
daily rows at all (pre-dates the derive-on-read change). See
[REGRESSION_RULES.md](./REGRESSION_RULES.md): 1W/1M must not independently
trigger a years-of-history provider fetch.

A 1W candle's displayed `time` is that week's **Friday** (both the
derived and legacy-fallback paths — see
[MARKET_DATA.md](./MARKET_DATA.md) "Why weekly candles aren't
Friday-keyed"), not the internal Monday bucket identity. OHLC/volume are
unaffected — only the display label. 1D stays real trading dates; 1M is
unaffected.

## Drawings

Per `(userId, exchange, symbol, timeframe)`, table `scanner_drawings`.
Components: `DrawingOverlay.tsx` (render/edit on canvas),
`DrawingStyleToolbar.tsx` (style picker), `ChartToolsBar.tsx` (tool
palette, a rail from `sm` up; phones use `mobile/MobileDrawBar.tsx`). Config lives in
`src/features/scanner/tools/*`. Frontend save flow: debounced 900ms
auto-save via `useSaveScannerDrawings`, only when authenticated; hydrated
once via `useScannerWorkspaceDrawings`. API:
`GET/PUT /api/scanner/workspaces/:symbol/:timeframe`,
`PATCH/DELETE /api/scanner/drawings/:id`.

## Alerts

`ScannerPriceAlertMenu` (a **separate top-level feature**,
`src/features/price-alerts/*`, not nested under scanner) is embedded into
`TopToolbar.tsx`. See [FEATURE_REGISTRY.md](./FEATURE_REGISTRY.md).

## Watchlist sidebar

Two independent surfaces, both in `src/features/scanner/components/`:
`ScannerWatchlistSidebar.tsx` (persistent, toolbar-toggled, resizable,
state in `scanner-ui-store.ts`) and `ScannerWatchlistWidget.tsx`
(floating, opens only via `?watchlist=<id>` — the deep link from the
standalone Watchlists page's "Open in Charts" action). See
[WATCHLISTS.md](./WATCHLISTS.md).

## Snapshots/share

**Client-side only.** `ChartSnapshotMenu.tsx` queues a capture request;
`ScannerChartStage.tsx`'s `captureStageImage` composites the chart's
canvases + a watermark + brand logo onto an offscreen canvas and produces
a PNG (download via `src/utils/download-blob.ts`, or copy/open-tab/share).
**Nothing is persisted server-side.** `ShareMenu.tsx` is unrelated — it
builds a social-share link back to `/charts?symbol=...&exchange=...`
(`src/features/scanner/lib/share-links.ts`), no image involved. Do not
confuse either with `dashboard_metric_snapshots` (a completely different,
backend-only concept — see [DASHBOARD.md](./DASHBOARD.md)).

## Realtime

`useMarketStream` (`src/features/market-stream/hooks/use-market-stream.ts`)
— raw WebSocket to `/ws/market`, authenticated with the USER-portal access
token. On a `market.candle.update` event matching the open
exchange/symbol/timeframe, it directly mutates the React Query cache for
that candle query: same `time` as the last cached candle → merge
high/low/close/volume in place (updates the in-progress candle); new
`time` → append. **It only ever extends the tail of an already-fetched
series — it never replaces the whole series and never clears history.**

On disconnect, the hook auto-reconnects after 2.5s indefinitely while
mounted. **Note**: `ScannerPage`/`ScannerChart` currently discard the
hook's returned `status`/`lastEvent` — nothing in the UI surfaces a
"disconnected" indicator today; the chart just silently stops receiving
live updates until reconnection succeeds, still showing the last
successfully-fetched candles. This satisfies the regression rule ("realtime
failure must not blank stored history") but is a UX gap worth knowing
about — see [KNOWN_ISSUES.md](./KNOWN_ISSUES.md).

## Internal Scanner-named files, intentionally retained

`ScannerPage.tsx`, `ScannerChart.tsx`, `ScannerChartStage.tsx`,
`scanner-ui-store.ts`, `src/features/scanner/*` generally, backend
`backend/src/modules/scanner/*` (a **different** thing — scan
rules/runs/results, not the Charts page itself). When writing new
user-facing copy, always say "Charts." When navigating the codebase for
the charting workspace, look under `scanner`.

## Phone layout

Below `sm` (640px) Charts has its own chrome in
`src/features/scanner/components/mobile/*`; from `sm` up nothing in it
renders. Both layouts share the same chart, stores, drawing controller and
storage, so a drawing made on one shows on the other.

- `MobileChartHeader` is three short rows: symbol, name, harvest-status
  chip (opens the performance sheet) and the Draw/tools buttons; the latest
  close (never the touched candle's) with its change; and the touched
  candle's date, OHLC and volume on one scrolling line.
- `MobileChartControls` is two short rows: the quick ranges plus "More"
  above the candle-size segmented control. `MobileChartToolsSheet` holds every other
  toolbar control. The performance sheet's open state lives in
  `ScannerPage` because both the header chip and the tools sheet open it.
- Draw mode (`MobileDrawHeader`, `MobileDrawBar`) replaces the bottom
  navigation. Its tabs come from `createToolbarGroups`, so a tool added
  there appears on phones too. Tapping an active tab lists all its tools.
- Colours: `.scanner-shell.scanner-light` / `.scanner-dark` in
  `globals.css` carry the same palette as the rest of the app (the
  `harvest-ui` block), with white (dark: `#191916`) chart and panels on the
  page background, at every width. Phones only collapse the gutter colour
  into the chart colour. `scanner-chart-config.ts` repeats the chart canvas
  colours for the chart library, so change both together.
- The current measurement lives in the drawing controller (still not
  persisted) so the phone bar can style and remove it.
