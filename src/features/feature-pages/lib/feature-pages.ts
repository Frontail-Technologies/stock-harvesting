import {
  ArrowDownUp,
  BarChart3,
  BellRing,
  CalendarClock,
  CandlestickChart,
  Ban,
  Camera,
  CircleSlash,
  Clock,
  Copy,
  Download,
  Eye,
  Filter,
  FolderOpen,
  History,
  LayoutGrid,
  Link2,
  ListChecks,
  Lock,
  MousePointerClick,
  PenLine,
  Ruler,
  Search,
  Share2,
  ShieldCheck,
  Smartphone,
  Star,
  Timer,
  type LucideIcon,
} from "lucide-react";
import type { LandingTitle } from "@/features/landing/components/LandingSectionHeading";
import {
  LANDING_COVERAGE,
  liveExchangeLabels,
} from "@/features/landing/lib/market-coverage";
import type { Vignette } from "./vignettes";

export type FeatureSlug =
  | "charts"
  | "sector-strength"
  | "weekly-standouts"
  | "backtest"
  | "alerts"
  | "snapshots";

export type FeatureVisualKey =
  | "chart"
  | "chart-compact"
  | "widgets"
  | "standouts"
  | "backtest"
  | "weekly-changes"
  | "watchlist"
  | "updates"
  | "segment"
  | "share";

export type SpotArtName =
  | "search"
  | "timeframes"
  | "drawing"
  | "unlocked"
  | "ranked-bars"
  | "index-tiles"
  | "calendar"
  | "cursor"
  | "funnel"
  | "wheat"
  | "clipboard"
  | "chart-highlight"
  | "history-bars"
  | "rewind"
  | "chart-magnifier"
  | "compare"
  | "bell"
  | "watchlist"
  | "level-line"
  | "browser-notify"
  | "camera"
  | "link"
  | "frame"
  | "share";

export type FeaturePage = {
  slug: FeatureSlug;
  name: string;
  icon: LucideIcon;
  access: "Free" | "Free account";
  summary: string;
  title: LandingTitle;
  lead: string;
  metaTitle: string;
  metaDescription: string;
  heroVisual: FeatureVisualKey;
  preview: Vignette;
  benefitsTitle: LandingTitle;
  benefits: Array<{ title: string; text: string; visual: Vignette }>;
  capabilitiesTitle: LandingTitle;
  capabilities: Array<{ icon: LucideIcon; title: string; text: string }>;
  audienceTitle: LandingTitle;
  audience: Array<{
    art: SpotArtName;
    title: string;
    points: [string, string, string];
  }>;
  connects: Array<{ slug: FeatureSlug; text: string }>;
  limits: Array<{ icon: LucideIcon; title: string; text: string }>;
  faq: Array<{ question: string; answer: string }>;
};

const RESEARCH_ONLY = {
  icon: ShieldCheck,
  title: "Research, not advice",
  text: "We never tell you to buy or sell. You make every decision.",
};

const NO_TRADES = {
  icon: Ban,
  title: "We never trade for you",
  text: "Stock Harvesting has no access to your broker or your money.",
};

export const FEATURE_PAGES: FeaturePage[] = [
  {
    slug: "charts",
    name: "Free charts",
    icon: CandlestickChart,
    access: "Free",
    summary: "Any stock on a clean chart, daily to monthly. No sign-up.",
    title: ["Every stock, ", "charted", "."],
    lead: "Open any listed Indian stock in one search and read it daily, weekly or monthly. No sign-up, no clutter.",
    metaTitle: "Free Stock Charts for Indian Stocks",
    metaDescription:
      "Free daily, weekly and monthly candlestick charts for Indian listed stocks. One search, drawing tools, snapshots and share links, no sign-up needed.",
    heroVisual: "chart",
    preview: {
      type: "chart",
      symbol: "RELIANCE",
      tabs: ["1D", "1W", "1M"],
      activeTab: "1W",
    },
    benefitsTitle: ["No more ", "hunting for charts", "."],
    benefits: [
      {
        title: "One search, any stock",
        text: "Type a name or symbol, or start from an index or sector.",
        visual: {
          type: "search",
          query: "Reliance",
          results: [
            {
              label: "RELIANCE",
              detail: "Reliance Industries Ltd",
              kind: "Stock",
            },
            { label: "BSE 500", detail: "500 stocks", kind: "Index" },
            { label: "BSE Capital Goods", detail: "Sector", kind: "Sector" },
          ],
        },
      },
      {
        title: "Daily, weekly, monthly",
        text: "Switch timeframes in one click and keep your place.",
        visual: {
          type: "chart",
          symbol: "TCS",
          tabs: ["1D", "1W", "1M"],
          activeTab: "1W",
        },
      },
      {
        title: "Draw where it matters",
        text: "Trend lines and levels on the chart, saved when you sign in.",
        visual: {
          type: "chart",
          symbol: "INFY",
          drawing: true,
          tabs: ["1D", "1W", "1M"],
          activeTab: "1D",
        },
      },
      {
        title: "Snapshots and share links, built in",
        text: "Download a clean image of the chart or send a link that opens the same stock.",
        visual: { type: "share", targets: true },
      },
    ],
    capabilitiesTitle: ["Everything the ", "chart does", "."],
    capabilities: [
      {
        icon: Search,
        title: "Search from any page",
        text: "Find a stock by name or symbol and open its chart.",
      },
      {
        icon: CalendarClock,
        title: "Three timeframes",
        text: "Daily, weekly and monthly candles from the same history.",
      },
      {
        icon: Clock,
        title: "Range tabs",
        text: "Jump from one month to the full history in one click.",
      },
      {
        icon: PenLine,
        title: "Drawing tools",
        text: "Lines and levels, saved per stock and timeframe with an account.",
      },
      {
        icon: Camera,
        title: "Snapshots",
        text: "A clean PNG of the chart with the Stock Harvesting watermark.",
      },
      {
        icon: Link2,
        title: "Share links",
        text: "A link that opens the same stock on the chart.",
      },
      {
        icon: FolderOpen,
        title: "Watchlist sidebar",
        text: "Click through your watchlist without leaving the chart.",
      },
      {
        icon: Smartphone,
        title: "Works on phones",
        text: "The same chart and tools, laid out for small screens.",
      },
    ],
    audienceTitle: ["Made for ", "how you invest", "."],
    audience: [
      {
        art: "search",
        title: "Long-term investors",
        points: [
          "Monthly view of the big picture",
          "Full history in one click",
          "No account needed",
        ],
      },
      {
        art: "drawing",
        title: "Swing traders",
        points: [
          "Weekly candles for setups",
          "Levels saved per timeframe",
          "Alerts at your levels",
        ],
      },
      {
        art: "timeframes",
        title: "Busy professionals",
        points: [
          "One search, any stock",
          "Clean, fast, no clutter",
          "Works on your phone",
        ],
      },
      {
        art: "unlocked",
        title: "New to markets",
        points: [
          "Free from day one",
          "Plain, readable candles",
          "Share a chart to ask a friend",
        ],
      },
    ],
    connects: [
      {
        slug: "weekly-standouts",
        text: "Start your chart review from this week's short list.",
      },
      { slug: "alerts", text: "Turn a level you drew into a price alert." },
      { slug: "snapshots", text: "Send the exact chart you're looking at." },
    ],
    limits: [
      RESEARCH_ONLY,
      {
        icon: Timer,
        title: "Updated each trading day",
        text: "Prices refresh after the close, not tick by tick.",
      },
      {
        icon: Lock,
        title: "Saving needs an account",
        text: "Drawings and watchlists are kept for signed-in users.",
      },
      NO_TRADES,
    ],
    faq: [
      {
        question: "Do I need an account to use the charts?",
        answer:
          "No. Charts for every covered stock are free without signing up. A free account lets you save drawings, watchlists and alerts.",
      },
      {
        question: "Which timeframes are available?",
        answer:
          "Daily, weekly and monthly candles, with ranges from one month to the full history we hold.",
      },
      {
        question: "How often are prices updated?",
        answer: "Every trading day after the market closes.",
      },
      {
        question: "Which stocks are covered?",
        answer: `${LANDING_COVERAGE.stockCount} Indian listed stocks on ${liveExchangeLabels()}.`,
      },
      {
        question: "Are my drawings saved?",
        answer:
          "Yes, once you sign in. They're saved for each stock and timeframe.",
      },
    ],
  },
  {
    slug: "sector-strength",
    name: "Sector and index strength",
    icon: LayoutGrid,
    access: "Free account",
    summary: "Sectors and indices ranked by this week's strength, in one view.",
    title: ["Sectors, ", "ranked", " for you."],
    lead: "See which sectors and indices are strongest this week, ranked in one view, and open any of them on a chart.",
    metaTitle: "Sector and Index Strength for Indian Markets",
    metaDescription:
      "See which Indian sectors and indices are strongest this week, ranked in one view and updated every Friday. Open any sector's stocks on a chart.",
    heroVisual: "widgets",
    preview: {
      type: "list",
      title: "Sector strength",
      badge: "This week",
      rows: [
        { symbol: "IT", value: "1st", tone: "gold", bar: 92 },
        { symbol: "Metals", value: "2nd", tone: "up", bar: 76 },
        { symbol: "Pharma", value: "3rd", tone: "up", bar: 60 },
      ],
    },
    benefitsTitle: ["The whole market, ", "at a glance", "."],
    benefits: [
      {
        title: "Every sector, ranked",
        text: "Strongest to weakest in one card, no spreadsheets.",
        visual: {
          type: "list",
          title: "Sector strength",
          badge: "This week",
          rows: [
            { symbol: "IT", value: "1st", tone: "gold", bar: 92 },
            { symbol: "Metals", value: "2nd", tone: "up", bar: 78 },
            { symbol: "Pharma", value: "3rd", tone: "up", bar: 64 },
            { symbol: "Auto", value: "4th", tone: "muted", bar: 46 },
            { symbol: "Realty", value: "5th", tone: "muted", bar: 30 },
          ],
        },
      },
      {
        title: "Indices, sectors, industries",
        text: "Pick any segment and see its members.",
        visual: {
          type: "list",
          title: "Segments",
          rows: [
            { symbol: "BSE 500", tag: "Index" },
            { symbol: "BSE 100", tag: "Index" },
            { symbol: "Information Technology", tag: "Sector" },
            { symbol: "IT - Software", tag: "Industry" },
          ],
        },
      },
      {
        title: "Fresh every week",
        text: "Rankings update after Friday's close, next to your other updates.",
        visual: {
          type: "notes",
          items: [
            {
              icon: LayoutGrid,
              title: "Sector strength updated",
              detail: "IT leads this week",
            },
            {
              icon: Star,
              title: "6 stocks stood out",
              detail: "Unusual weekly strength",
            },
            {
              icon: CalendarClock,
              title: "Next update",
              detail: "Friday after the close",
            },
          ],
        },
      },
      {
        title: "One click to the chart",
        text: "Open any stock in a strong sector straight on its chart.",
        visual: {
          type: "chart",
          symbol: "HDFCBANK",
          tabs: ["1D", "1W", "1M"],
          activeTab: "1W",
        },
      },
    ],
    capabilitiesTitle: ["Everything ", "sector strength", " does."],
    capabilities: [
      {
        icon: ArrowDownUp,
        title: "Ranked lists",
        text: "Sectors and indices ordered from strongest to weakest.",
      },
      {
        icon: LayoutGrid,
        title: "Index cards",
        text: "Broad and sector indices in their own cards.",
      },
      {
        icon: CalendarClock,
        title: "Weekly refresh",
        text: "New rankings every Friday after the close.",
      },
      {
        icon: Filter,
        title: "Segment picker",
        text: "Switch between indices, sectors and industries.",
      },
      {
        icon: MousePointerClick,
        title: "Click through",
        text: "Open a segment's stocks, then any stock's chart.",
      },
      {
        icon: Smartphone,
        title: "On your phone",
        text: "The same rankings on small screens.",
      },
    ],
    audienceTitle: ["Made for ", "how you invest", "."],
    audience: [
      {
        art: "ranked-bars",
        title: "Top-down investors",
        points: [
          "Start with the strongest sectors",
          "Then pick stocks inside them",
          "Every week, same view",
        ],
      },
      {
        art: "index-tiles",
        title: "Index watchers",
        points: [
          "Indices side by side",
          "See leaders and laggards",
          "No manual tracking",
        ],
      },
      {
        art: "calendar",
        title: "Weekend reviewers",
        points: [
          "Fresh rankings on Friday",
          "Review over the weekend",
          "Plan the week ahead",
        ],
      },
      {
        art: "cursor",
        title: "Busy professionals",
        points: [
          "One screen, whole market",
          "Two clicks to a chart",
          "No spreadsheets",
        ],
      },
    ],
    connects: [
      {
        slug: "weekly-standouts",
        text: "See which stocks stood out inside the strongest sectors.",
      },
      { slug: "charts", text: "Open any sector's stocks on a clean chart." },
      { slug: "alerts", text: "Watch the stocks you found with price alerts." },
    ],
    limits: [
      RESEARCH_ONLY,
      {
        icon: History,
        title: "About the past week",
        text: "Rankings describe last week, not next week.",
      },
      {
        icon: Lock,
        title: "Needs a free account",
        text: "Sign up once, no payment needed.",
      },
      NO_TRADES,
    ],
    faq: [
      {
        question: "What does sector strength show?",
        answer:
          "How sectors and indices moved over the week compared with each other, ranked from strongest to weakest.",
      },
      {
        question: "How often does it update?",
        answer: "Every Friday after the market closes.",
      },
      {
        question: "Is it free?",
        answer: "Yes. It needs a free account and nothing else.",
      },
      {
        question: "Can I see the stocks inside a sector?",
        answer:
          "Yes. Open any sector or index to see its stocks, then open each one on a chart.",
      },
    ],
  },
  {
    slug: "weekly-standouts",
    name: "Weekly standouts",
    icon: Star,
    access: "Free account",
    summary: "The few stocks showing unusual weekly strength, every Friday.",
    title: ["A ", "short list", ", every week."],
    lead: "Every week we flag the few stocks showing unusual weekly strength, so you start your review with a short list instead of every chart.",
    metaTitle: "Weekly Standout Stocks in Indian Markets",
    metaDescription:
      "Every Friday, a short list of Indian stocks showing unusual weekly strength, ready to review on a chart. A research starting point, not advice.",
    heroVisual: "standouts",
    preview: {
      type: "list",
      title: "This week's standouts",
      badge: "Example",
      rows: [
        {
          symbol: "NILGIRIINF",
          name: "Nilgiri Infra",
          value: "+4.82%",
          tone: "up",
        },
        {
          symbol: "SAHYADRI",
          name: "Sahyadri Chemicals",
          value: "+3.10%",
          tone: "up",
        },
        {
          symbol: "KONKANPH",
          name: "Konkan Pharma",
          value: "+2.64%",
          tone: "up",
        },
      ],
    },
    benefitsTitle: ["Less scanning, ", "more reviewing", "."],
    benefits: [
      {
        title: "Who joined and who left",
        text: "See how the list changed since last week.",
        visual: {
          type: "list",
          title: "This week vs last",
          rows: [
            {
              symbol: "DECCANBIO",
              name: "Deccan Biotech",
              tag: "Joined",
              tone: "up",
            },
            {
              symbol: "VEDANTSTL",
              name: "Vedant Steel",
              tag: "Joined",
              tone: "up",
            },
            {
              symbol: "MALABARIT",
              name: "Malabar IT",
              tag: "Joined",
              tone: "up",
            },
            {
              symbol: "SUNDERWAVE",
              name: "Sunderwave Textiles",
              tag: "Left",
              tone: "down",
            },
          ],
        },
      },
      {
        title: "Standout weeks on the chart",
        text: "Highlighted in yellow, so you see each one in context.",
        visual: { type: "chart", bands: true },
      },
      {
        title: "Track the ones you like",
        text: "Add them to a watchlist in one click.",
        visual: {
          type: "list",
          title: "My watchlist",
          badge: "4 stocks",
          rows: [
            {
              symbol: "NILGIRIINF",
              name: "Nilgiri Infra",
              value: "+4.82%",
              tone: "up",
            },
            {
              symbol: "SAHYADRI",
              name: "Sahyadri Chemicals",
              value: "+3.10%",
              tone: "up",
            },
            {
              symbol: "KONKANPH",
              name: "Konkan Pharma",
              value: "-0.86%",
              tone: "down",
            },
            {
              symbol: "MALABARIT",
              name: "Malabar IT",
              value: "+1.27%",
              tone: "up",
            },
          ],
        },
      },
      {
        title: "Check its history before you spend time",
        text: "Open the backtest to see how the stock behaved in past weeks.",
        visual: {
          type: "bars",
          title: "Past standout weeks",
          subtitle: "SAHYADRI · weekly",
        },
      },
    ],
    capabilitiesTitle: ["Everything the ", "list", " does."],
    capabilities: [
      {
        icon: Star,
        title: "Weekly short list",
        text: "The few stocks showing unusual weekly strength.",
      },
      {
        icon: CalendarClock,
        title: "Ready every Friday",
        text: "Published after the market closes.",
      },
      {
        icon: ListChecks,
        title: "One clean table",
        text: "Symbol, price, weekly change and time on the list.",
      },
      {
        icon: ArrowDownUp,
        title: "Sort and search",
        text: "Order by any column or find a stock fast.",
      },
      {
        icon: Eye,
        title: "Marked on the chart",
        text: "Standout weeks highlighted on each stock's chart.",
      },
      {
        icon: Download,
        title: "Export",
        text: "Download the list for your own notes.",
      },
    ],
    audienceTitle: ["Made for ", "how you invest", "."],
    audience: [
      {
        art: "funnel",
        title: "Swing traders",
        points: [
          "A fresh list each week",
          "Review in minutes",
          "Charts one click away",
        ],
      },
      {
        art: "clipboard",
        title: "Busy professionals",
        points: [
          "No daily scanning",
          "One table, Friday evening",
          "Alerts do the watching",
        ],
      },
      {
        art: "chart-highlight",
        title: "Chart readers",
        points: [
          "Every standout in context",
          "Weekly candles by default",
          "Backtest before you commit",
        ],
      },
      {
        art: "wheat",
        title: "New to markets",
        points: [
          "Start with a short list",
          "Learn by reviewing charts",
          "Plain language, no jargon",
        ],
      },
    ],
    connects: [
      { slug: "backtest", text: "See how a standout behaved in past weeks." },
      { slug: "alerts", text: "Get told when a standout crosses your level." },
      {
        slug: "sector-strength",
        text: "See which sectors the standouts come from.",
      },
    ],
    limits: [
      RESEARCH_ONLY,
      {
        icon: CircleSlash,
        title: "Not a buy list",
        text: "A starting point for your own review.",
      },
      {
        icon: History,
        title: "Past isn't a promise",
        text: "Past standouts don't predict future moves.",
      },
      NO_TRADES,
    ],
    faq: [
      {
        question: "What is a weekly standout?",
        answer:
          "A stock that showed unusual strength over the week compared with the rest of the market.",
      },
      {
        question: "When is the list updated?",
        answer: "Every Friday after the market closes.",
      },
      {
        question: "Is this a buy recommendation?",
        answer:
          "No. It's a list to review, not advice. Always do your own research.",
      },
      {
        question: "How do I see the list?",
        answer: "Create a free account and open your dashboard.",
      },
    ],
  },
  {
    slug: "backtest",
    name: "Backtest history",
    icon: BarChart3,
    access: "Free account",
    summary: "How a stock behaved in past weeks, week by week, on its chart.",
    title: ["See how it ", "behaved before", "."],
    lead: "Look back at the past weeks when a stock stood out and see how it behaved, before you spend time on it.",
    metaTitle: "Backtest History for Indian Stocks",
    metaDescription:
      "See how an Indian stock behaved in past weeks when it stood out before, week by week on its chart. History only, no promises.",
    heroVisual: "backtest",
    preview: {
      type: "bars",
      title: "Past standout weeks",
      subtitle: "SAHYADRI · weekly",
    },
    benefitsTitle: ["History first, ", "guesses later", "."],
    benefits: [
      {
        title: "Marked on the chart",
        text: "Each past standout week highlighted where it happened.",
        visual: { type: "chart", bands: true, symbol: "SAHYADRI" },
      },
      {
        title: "Week by week",
        text: "See which stocks joined and left in each week.",
        visual: {
          type: "list",
          title: "Past standout weeks",
          badge: "SAHYADRI",
          rows: [
            { symbol: "Week of 11 Dec", tag: "Stood out", tone: "gold" },
            { symbol: "Week of 20 Nov", tag: "Stood out", tone: "gold" },
            { symbol: "Week of 23 Oct", tag: "Stood out", tone: "gold" },
            { symbol: "Week of 25 Sep", tag: "Stood out", tone: "gold" },
          ],
        },
      },
      {
        title: "Start from this week's list",
        text: "Open any standout and check its history first.",
        visual: {
          type: "list",
          title: "This week's standouts",
          badge: "Example",
          rows: [
            {
              symbol: "NILGIRIINF",
              name: "Nilgiri Infra",
              value: "+4.82%",
              tone: "up",
            },
            {
              symbol: "SAHYADRI",
              name: "Sahyadri Chemicals",
              value: "+3.10%",
              tone: "up",
            },
            {
              symbol: "KONKANPH",
              name: "Konkan Pharma",
              value: "+2.64%",
              tone: "up",
            },
          ],
        },
      },
      {
        title: "The same view for every stock",
        text: "Compare stocks the same way, every time, on the same chart.",
        visual: {
          type: "bars",
          title: "Past standout weeks",
          subtitle: "Same view for every stock",
        },
      },
    ],
    capabilitiesTitle: ["Everything the ", "backtest", " shows."],
    capabilities: [
      {
        icon: History,
        title: "Past standout weeks",
        text: "Every week the stock stood out before.",
      },
      {
        icon: Eye,
        title: "On the chart",
        text: "Highlighted right on the candles.",
      },
      {
        icon: BarChart3,
        title: "Week-by-week bars",
        text: "One bar per past week, side by side.",
      },
      {
        icon: Clock,
        title: "Full history",
        text: "As far back as the prices we hold.",
      },
      {
        icon: Ruler,
        title: "Same yardstick",
        text: "Every stock checked the same way.",
      },
      {
        icon: MousePointerClick,
        title: "One click from the list",
        text: "Open it from this week's standouts.",
      },
    ],
    audienceTitle: ["Made for ", "how you invest", "."],
    audience: [
      {
        art: "history-bars",
        title: "Careful researchers",
        points: [
          "History before decisions",
          "Week by week, not one number",
          "Same view for every stock",
        ],
      },
      {
        art: "chart-magnifier",
        title: "Chart readers",
        points: [
          "Past weeks on the candles",
          "Spot repeating behaviour",
          "Weekly view by default",
        ],
      },
      {
        art: "rewind",
        title: "Busy professionals",
        points: [
          "Check a stock in a minute",
          "Skip the ones that don't fit",
          "Spend time where it counts",
        ],
      },
      {
        art: "compare",
        title: "Learners",
        points: [
          "See how stocks behaved",
          "Build your own judgement",
          "No predictions, just history",
        ],
      },
    ],
    connects: [
      {
        slug: "weekly-standouts",
        text: "Pick a stock from this week's list to check.",
      },
      { slug: "charts", text: "Read the full chart around each past week." },
      { slug: "alerts", text: "Keep watching the ones worth your time." },
    ],
    limits: [
      RESEARCH_ONLY,
      {
        icon: History,
        title: "History, not a forecast",
        text: "Past behaviour does not predict future results.",
      },
      {
        icon: CircleSlash,
        title: "No profit figures",
        text: "We show what happened, never what you'd make.",
      },
      NO_TRADES,
    ],
    faq: [
      {
        question: "What does backtest history show?",
        answer:
          "How a stock behaved in the past weeks when it stood out before, shown week by week on its chart.",
      },
      {
        question: "Does it show expected returns?",
        answer:
          "No. It shows history only. Past behaviour does not predict future results.",
      },
      { question: "Is it free?", answer: "Yes. It needs a free account." },
      {
        question: "How far back does it go?",
        answer: "As far back as our price history for that stock.",
      },
    ],
  },
  {
    slug: "alerts",
    name: "Watchlists and price alerts",
    icon: BellRing,
    access: "Free account",
    summary:
      "Watchlists for the stocks you follow and alerts at your price levels.",
    title: ["Stop watching ", "prices", "."],
    lead: "Keep the stocks you follow in watchlists and get a browser alert when a price level you set is crossed.",
    metaTitle: "Stock Watchlists and Price Alerts",
    metaDescription:
      "Free watchlists for Indian stocks and browser alerts when a price level you set is crossed. No need to watch prices all day.",
    heroVisual: "watchlist",
    preview: {
      type: "chart",
      level: "₹1,300",
      tool: "bell",
      toast: "Alert set at ₹1,300",
    },
    benefitsTitle: ["Let the price ", "come to you", "."],
    benefits: [
      {
        title: "Set a level, get a ping",
        text: "Pick a price above or below, and we tell you when it's crossed.",
        visual: {
          type: "chart",
          level: "₹1,300",
          tool: "bell",
          toast: "Alert set at ₹1,300",
        },
      },
      {
        title: "Add from anywhere",
        text: "From search, a chart or this week's standouts.",
        visual: {
          type: "search",
          query: "Tata",
          results: [
            {
              label: "TCS",
              detail: "Tata Consultancy Services Ltd",
              kind: "+ Add",
            },
            { label: "INFY", detail: "In My watchlist", kind: "Added" },
            { label: "HDFCBANK", detail: "In My watchlist", kind: "Added" },
          ],
        },
      },
      {
        title: "Everything in one feed",
        text: "Alerts sit next to sector and list updates.",
        visual: {
          type: "notes",
          items: [
            {
              icon: BellRing,
              title: "Price alert",
              detail: "NILGIRIINF crossed ₹1,300",
            },
            {
              icon: LayoutGrid,
              title: "Sector strength updated",
              detail: "IT leads this week",
            },
            {
              icon: Star,
              title: "6 stocks stood out",
              detail: "Unusual weekly strength",
            },
          ],
        },
      },
      {
        title: "Review on the chart",
        text: "Open any watchlist stock on its chart, with your levels in place.",
        visual: {
          type: "chart",
          symbol: "NILGIRIINF",
          level: "₹1,300",
          tabs: ["1D", "1W", "1M"],
          activeTab: "1D",
        },
      },
    ],
    capabilitiesTitle: ["Everything ", "alerts", " do."],
    capabilities: [
      {
        icon: FolderOpen,
        title: "Multiple watchlists",
        text: "Create, rename and organise as many as you need.",
      },
      {
        icon: BellRing,
        title: "Price alerts",
        text: "Above or below any price level you choose.",
      },
      {
        icon: Smartphone,
        title: "Browser notifications",
        text: "A notification when your level is crossed.",
      },
      {
        icon: MousePointerClick,
        title: "Open in charts",
        text: "Jump from a watchlist straight to the chart.",
      },
      {
        icon: Search,
        title: "Add by search",
        text: "Find a stock and add it in one step.",
      },
      {
        icon: ListChecks,
        title: "Daily changes",
        text: "Prices and daily moves for everything you follow.",
      },
    ],
    audienceTitle: ["Made for ", "how you invest", "."],
    audience: [
      {
        art: "bell",
        title: "Busy professionals",
        points: [
          "No screen-watching",
          "A ping when it matters",
          "Check in when you're free",
        ],
      },
      {
        art: "level-line",
        title: "Swing traders",
        points: [
          "Alerts at your levels",
          "Above or below",
          "Back to the chart in one click",
        ],
      },
      {
        art: "watchlist",
        title: "Long-term investors",
        points: [
          "Track your long-term picks",
          "Group them your way",
          "Daily moves at a glance",
        ],
      },
      {
        art: "browser-notify",
        title: "New to markets",
        points: [
          "Learn by watching a few stocks",
          "Simple levels, no jargon",
          "Free with an account",
        ],
      },
    ],
    connects: [
      {
        slug: "weekly-standouts",
        text: "Add this week's standouts to a watchlist.",
      },
      { slug: "charts", text: "Pick your alert levels on a clean chart." },
      {
        slug: "sector-strength",
        text: "Find the sectors worth watching first.",
      },
    ],
    limits: [
      RESEARCH_ONLY,
      {
        icon: BellRing,
        title: "Reminders, not orders",
        text: "An alert tells you, it never acts for you.",
      },
      {
        icon: Lock,
        title: "Needs a free account",
        text: "Your watchlists and alerts stay private to you.",
      },
      NO_TRADES,
    ],
    faq: [
      {
        question: "How do price alerts work?",
        answer:
          "Set a price level on a stock. When the price crosses it, you get an alert.",
      },
      {
        question: "Where do alerts arrive?",
        answer: "As a notification in your browser.",
      },
      {
        question: "Can alerts place trades?",
        answer: "No. Stock Harvesting never trades for you.",
      },
      {
        question: "Is it free?",
        answer: "Yes. Watchlists and alerts need a free account.",
      },
    ],
  },
  {
    slug: "snapshots",
    name: "Snapshots and share links",
    icon: Share2,
    access: "Free",
    summary: "A clean image of any chart, or a link that opens the same view.",
    title: ["Share the ", "exact chart", "."],
    lead: "Download a clean image of any chart, or copy a link that opens the same stock for whoever you send it to.",
    metaTitle: "Chart Snapshots and Share Links",
    metaDescription:
      "Download a clean image of any Indian stock chart or copy a link that opens the same stock. Free, no sign-up needed.",
    heroVisual: "share",
    preview: {
      type: "chart",
      symbol: "ICICIBANK",
      tool: "camera",
      toast: "Snapshot saved",
    },
    benefitsTitle: ["No more ", "cropping screenshots", "."],
    benefits: [
      {
        title: "Snapshot in one click",
        text: "The camera button sits right on the chart toolbar.",
        visual: {
          type: "chart",
          symbol: "SBIN",
          tool: "camera",
          toast: "Snapshot saved",
        },
      },
      {
        title: "Exactly what you see",
        text: "The image matches the chart on your screen.",
        visual: { type: "share" },
      },
      {
        title: "Any stock, any segment",
        text: "Share from an index, a sector or a single stock.",
        visual: {
          type: "list",
          title: "Share from anywhere",
          rows: [
            { symbol: "RELIANCE", tag: "Stock" },
            { symbol: "BSE 500", tag: "Index" },
            { symbol: "Information Technology", tag: "Sector" },
            { symbol: "IT - Software", tag: "Industry" },
          ],
        },
      },
      {
        title: "Send it anywhere",
        text: "Download, copy, open in a new tab or share the link to chat, email or social.",
        visual: { type: "share", targets: true },
      },
    ],
    capabilitiesTitle: ["Everything ", "sharing", " does."],
    capabilities: [
      {
        icon: Camera,
        title: "PNG snapshot",
        text: "A clean image of the chart with a small watermark.",
      },
      {
        icon: Download,
        title: "Download",
        text: "Save the image to your device.",
      },
      {
        icon: Copy,
        title: "Copy",
        text: "Paste the image straight into a chat.",
      },
      {
        icon: Link2,
        title: "Share link",
        text: "A link that opens the same stock on the chart.",
      },
      {
        icon: Share2,
        title: "Share sheet",
        text: "Use your phone's share options.",
      },
      {
        icon: Lock,
        title: "Nothing stored",
        text: "Snapshots are made on your device, not our servers.",
      },
    ],
    audienceTitle: ["Made for ", "how you share", "."],
    audience: [
      {
        art: "camera",
        title: "Discussion groups",
        points: [
          "Post a clean chart",
          "No cropping or clutter",
          "Watermarked automatically",
        ],
      },
      {
        art: "link",
        title: "Friends and family",
        points: [
          "Send a link, not a screenshot",
          "Opens the same stock",
          "No sign-up for them",
        ],
      },
      {
        art: "frame",
        title: "Note keepers",
        points: [
          "Save charts for later",
          "Compare over time",
          "Images stay on your device",
        ],
      },
      {
        art: "share",
        title: "Content creators",
        points: ["Consistent chart images", "Quick to make", "Free to use"],
      },
    ],
    connects: [
      { slug: "charts", text: "Open the chart you want to share." },
      { slug: "weekly-standouts", text: "Share a standout with your group." },
      { slug: "alerts", text: "Set an alert before you send it on." },
    ],
    limits: [
      RESEARCH_ONLY,
      {
        icon: Timer,
        title: "A moment in time",
        text: "A snapshot shows prices as they were when you took it.",
      },
      {
        icon: Lock,
        title: "Links open the chart only",
        text: "Never your account, watchlists or alerts.",
      },
      NO_TRADES,
    ],
    faq: [
      {
        question: "Do I need an account to share?",
        answer: "No. Snapshots and share links work without signing up.",
      },
      {
        question: "What does a share link open?",
        answer: "The same stock on a chart, for anyone with the link.",
      },
      {
        question: "Can people see my watchlists through a link?",
        answer: "No. A link only opens the chart.",
      },
      {
        question: "Are snapshots stored anywhere?",
        answer: "No. They're made on your device and never uploaded.",
      },
    ],
  },
];

export function getFeaturePage(slug: string): FeaturePage | undefined {
  return FEATURE_PAGES.find((page) => page.slug === slug);
}

export function buildFeaturePageHref(slug: FeatureSlug): string {
  return `/features/${slug}`;
}
