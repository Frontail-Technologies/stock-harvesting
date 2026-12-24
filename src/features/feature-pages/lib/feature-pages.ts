import {
  BarChart3,
  BellRing,
  CandlestickChart,
  LayoutGrid,
  Share2,
  Star,
  type LucideIcon,
} from "lucide-react";
import type { LandingTitle } from "@/features/landing/components/LandingSectionHeading";
import {
  LANDING_COVERAGE,
  liveExchangeLabels,
} from "@/features/landing/lib/market-coverage";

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
  benefitsTitle: LandingTitle;
  benefits: Array<{ art: SpotArtName; title: string; text: string }>;
  steps: Array<{ title: string; text: string }>;
  details: Array<{ title: string; text: string; visual: FeatureVisualKey }>;
  limits: string[];
  faq: Array<{ question: string; answer: string }>;
};

export const FEATURE_PAGES: FeaturePage[] = [
  {
    slug: "charts",
    name: "Free charts",
    icon: CandlestickChart,
    access: "Free",
    summary: "Any stock on a clean chart, daily to monthly. No sign-up.",
    title: ["Every stock, on a ", "clean chart", "."],
    lead: "Open any listed Indian stock in one search and read it daily, weekly or monthly. No sign-up, no clutter.",
    metaTitle: "Free Stock Charts for Indian Stocks",
    metaDescription:
      "Free daily, weekly and monthly candlestick charts for Indian listed stocks. One search, drawing tools, snapshots and share links, no sign-up needed.",
    heroVisual: "chart",
    benefitsTitle: ["No more ", "hunting for charts", "."],
    benefits: [
      {
        art: "search",
        title: "One search, any stock",
        text: "Type a name or symbol and the chart opens.",
      },
      {
        art: "timeframes",
        title: "Daily, weekly, monthly",
        text: "Switch timeframes in one click.",
      },
      {
        art: "drawing",
        title: "Draw on the chart",
        text: "Trend lines and levels where you need them.",
      },
      {
        art: "unlocked",
        title: "No sign-up needed",
        text: "Charts are free and open to everyone.",
      },
    ],
    steps: [
      { title: "Search the stock", text: "Use the search bar on any page." },
      {
        title: "Pick a timeframe",
        text: "Daily for detail, weekly or monthly for the bigger picture.",
      },
      {
        title: "Draw, snapshot or share",
        text: "Mark levels, download an image or copy a link.",
      },
    ],
    details: [
      {
        title: "The chart workspace",
        text: "Candles, volume and range tabs in one clean view.",
        visual: "chart",
      },
      {
        title: "Start from a segment",
        text: "Open an index or sector and jump into any of its stocks.",
        visual: "segment",
      },
    ],
    limits: [
      "Prices update after each trading day, not tick by tick.",
      "No buy or sell calls, only the chart.",
      "Saved drawings need a free account.",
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
    ],
  },
  {
    slug: "sector-strength",
    name: "Sector and index strength",
    icon: LayoutGrid,
    access: "Free account",
    summary: "Sectors and indices ranked by this week's strength, in one view.",
    title: ["Stop checking sectors ", "one by one", "."],
    lead: "See which sectors and indices are strongest this week, ranked in one view, and open any of them on a chart.",
    metaTitle: "Sector and Index Strength for Indian Markets",
    metaDescription:
      "See which Indian sectors and indices are strongest this week, ranked in one view and updated every Friday. Open any sector's stocks on a chart.",
    heroVisual: "widgets",
    benefitsTitle: ["The whole market, ", "at a glance", "."],
    benefits: [
      {
        art: "ranked-bars",
        title: "Every sector, ranked",
        text: "Strongest to weakest in one list.",
      },
      {
        art: "index-tiles",
        title: "Indices side by side",
        text: "Broad and sector indices in the same view.",
      },
      {
        art: "calendar",
        title: "Updated every week",
        text: "Fresh rankings after Friday's close.",
      },
      {
        art: "cursor",
        title: "One click to the chart",
        text: "Open a sector's stocks straight from the list.",
      },
    ],
    steps: [
      {
        title: "Open your dashboard",
        text: "Sector and index strength sit at the top.",
      },
      {
        title: "Scan the ranking",
        text: "See what moved up and what slipped.",
      },
      {
        title: "Drill into a sector",
        text: "Open its stocks and review them on a chart.",
      },
    ],
    details: [
      {
        title: "Index and sector cards",
        text: "Each card ranks its members by this week's move.",
        visual: "widgets",
      },
      {
        title: "Pick any segment",
        text: "Indices, sectors and industries, all in one picker.",
        visual: "segment",
      },
    ],
    limits: [
      "Rankings describe the past week, not the next one.",
      "No buy or sell calls.",
      "Needs a free account.",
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
    title: ["Thousands of stocks, ", "a short list", " each week."],
    lead: "Every week we flag the few stocks showing unusual weekly strength, so you start your review with a short list instead of every chart.",
    metaTitle: "Weekly Standout Stocks in Indian Markets",
    metaDescription:
      "Every Friday, a short list of Indian stocks showing unusual weekly strength, ready to review on a chart. A research starting point, not advice.",
    heroVisual: "standouts",
    benefitsTitle: ["Less scanning, ", "more reviewing", "."],
    benefits: [
      {
        art: "funnel",
        title: "Thousands down to a few",
        text: "The whole market, narrowed every week.",
      },
      {
        art: "wheat",
        title: "Unusual weekly strength",
        text: "Stocks that stood out from the rest.",
      },
      {
        art: "clipboard",
        title: "One clean table",
        text: "Price, weekly change and time on the list.",
      },
      {
        art: "chart-highlight",
        title: "Marked on the chart",
        text: "See the weeks a stock stood out, in context.",
      },
    ],
    steps: [
      {
        title: "Open this week's list",
        text: "It's ready every Friday after the close.",
      },
      {
        title: "Review each stock",
        text: "Open it on a chart and check the context.",
      },
      {
        title: "Track the ones you like",
        text: "Add them to a watchlist and set alerts.",
      },
    ],
    details: [
      {
        title: "This week's list",
        text: "Symbol, price, weekly change and how long each stock has been listed.",
        visual: "standouts",
      },
      {
        title: "Standout weeks on the chart",
        text: "Highlighted in yellow so you can see each one in context.",
        visual: "chart",
      },
    ],
    limits: [
      "A starting point for research, not a buy list.",
      "Past standouts don't predict future moves.",
      "Needs a free account.",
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
    title: ["See how a stock ", "behaved before", "."],
    lead: "Look back at the past weeks when a stock stood out and see how it behaved, before you spend time on it.",
    metaTitle: "Backtest History for Indian Stocks",
    metaDescription:
      "See how an Indian stock behaved in past weeks when it stood out before, week by week on its chart. History only, no promises.",
    heroVisual: "backtest",
    benefitsTitle: ["History first, ", "guesses later", "."],
    benefits: [
      {
        art: "history-bars",
        title: "Every past week",
        text: "Week by week, not one summary number.",
      },
      {
        art: "rewind",
        title: "Years of history",
        text: "As far back as the prices we hold.",
      },
      {
        art: "chart-magnifier",
        title: "Seen on the chart",
        text: "Each past week marked where it happened.",
      },
      {
        art: "compare",
        title: "Same view for every stock",
        text: "Compare stocks the same way, every time.",
      },
    ],
    steps: [
      { title: "Open a stock", text: "From the list, a watchlist or search." },
      {
        title: "Open its backtest",
        text: "Past standout weeks appear on the chart.",
      },
      {
        title: "Decide if it's worth your time",
        text: "Then add it to a watchlist or move on.",
      },
    ],
    details: [
      {
        title: "Week-by-week history",
        text: "Bars for each past week, side by side.",
        visual: "backtest",
      },
      {
        title: "Who joined and who left",
        text: "See which stocks entered and left the list each week.",
        visual: "weekly-changes",
      },
    ],
    limits: [
      "Past behaviour does not predict future results.",
      "No profit figures or promises.",
      "Needs a free account.",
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
    title: ["Stop watching prices ", "all day", "."],
    lead: "Keep the stocks you follow in watchlists and get a browser alert when a price level you set is crossed.",
    metaTitle: "Stock Watchlists and Price Alerts",
    metaDescription:
      "Free watchlists for Indian stocks and browser alerts when a price level you set is crossed. No need to watch prices all day.",
    heroVisual: "watchlist",
    benefitsTitle: ["Let the price ", "come to you", "."],
    benefits: [
      {
        art: "bell",
        title: "Price alerts",
        text: "Set a level, get notified when it's crossed.",
      },
      {
        art: "watchlist",
        title: "Watchlists",
        text: "Group the stocks you follow your way.",
      },
      {
        art: "level-line",
        title: "Any price level",
        text: "Above or below, you choose the level.",
      },
      {
        art: "browser-notify",
        title: "Browser alerts",
        text: "A notification in your browser when it happens.",
      },
    ],
    steps: [
      {
        title: "Add stocks to a watchlist",
        text: "From search, a chart or this week's list.",
      },
      { title: "Set a price level", text: "Above or below the current price." },
      {
        title: "Get notified",
        text: "We alert you when the level is crossed.",
      },
    ],
    details: [
      {
        title: "Your watchlists",
        text: "Prices and daily changes for everything you follow.",
        visual: "watchlist",
      },
      {
        title: "Updates in one place",
        text: "Alerts sit next to sector and list updates.",
        visual: "updates",
      },
    ],
    limits: [
      "Alerts are reminders, not trade orders.",
      "We never place trades for you.",
      "Needs a free account.",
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
    title: ["Share the chart, ", "not a screenshot", "."],
    lead: "Download a clean image of any chart, or copy a link that opens the same stock for whoever you send it to.",
    metaTitle: "Chart Snapshots and Share Links",
    metaDescription:
      "Download a clean image of any Indian stock chart or copy a link that opens the same stock. Free, no sign-up needed.",
    heroVisual: "share",
    benefitsTitle: ["No more ", "cropping screenshots", "."],
    benefits: [
      {
        art: "camera",
        title: "One-click snapshot",
        text: "A clean image of the chart you're looking at.",
      },
      {
        art: "link",
        title: "Share links",
        text: "Opens the same stock for anyone.",
      },
      {
        art: "frame",
        title: "Clean by default",
        text: "Just the chart, no clutter around it.",
      },
      {
        art: "share",
        title: "Send it anywhere",
        text: "Chat, email or social, your choice.",
      },
    ],
    steps: [
      { title: "Open a chart", text: "Any stock, any timeframe." },
      {
        title: "Snapshot or share",
        text: "Download the image or copy the link.",
      },
      { title: "Send it", text: "Whoever opens the link sees the same stock." },
    ],
    details: [
      {
        title: "Image and link",
        text: "Download a snapshot or copy a link from the same menu.",
        visual: "share",
      },
      {
        title: "Exactly what you see",
        text: "The image matches the chart on your screen.",
        visual: "chart-compact",
      },
    ],
    limits: [
      "Snapshots show prices as of that moment.",
      "Links open the chart, never your account.",
      "No sign-up needed.",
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
    ],
  },
];

export function getFeaturePage(slug: string): FeaturePage | undefined {
  return FEATURE_PAGES.find((page) => page.slug === slug);
}

export function buildFeaturePageHref(slug: FeatureSlug): string {
  return `/features/${slug}`;
}
