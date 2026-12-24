import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import type { SpotArtName } from "../lib/feature-pages";

const GOLD = "var(--spot-gold)";
const GOLD_SOFT = "var(--spot-gold-soft)";
const INK = "var(--spot-ink)";
const PAPER = "var(--spot-paper)";
const SHADE = "var(--spot-shade)";
const LINE = "var(--spot-line)";
const UP = "var(--brand-green)";
const DOWN = "var(--brand-red)";

function Ground({ rx = 22 }: { rx?: number }) {
  return <ellipse cx="40" cy="69" rx={rx} ry="3.5" fill={SHADE} />;
}

function Card({
  x,
  y,
  w,
  h,
  r = 4,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={r}
      fill={PAPER}
      stroke={LINE}
      strokeWidth="1.2"
    />
  );
}

function Candle({
  x,
  top,
  bottom,
  open,
  close,
  up = true,
}: {
  x: number;
  top: number;
  bottom: number;
  open: number;
  close: number;
  up?: boolean;
}) {
  const color = up ? UP : DOWN;
  return (
    <g>
      <line
        x1={x}
        x2={x}
        y1={top}
        y2={bottom}
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <rect
        x={x - 2.6}
        y={Math.min(open, close)}
        width="5.2"
        height={Math.max(2, Math.abs(open - close))}
        rx="1"
        fill={color}
      />
    </g>
  );
}

function Wheat({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M0 0 C 0.6 -6, 0 -12, 0 -18"
        fill="none"
        stroke={GOLD}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <ellipse
            cx="-2.6"
            cy={-19 - i * 5}
            rx="2"
            ry="3.4"
            transform={`rotate(-28 -2.6 ${-19 - i * 5})`}
            fill={GOLD}
          />
          <ellipse
            cx="2.6"
            cy={-21 - i * 5}
            rx="2"
            ry="3.4"
            transform={`rotate(28 2.6 ${-21 - i * 5})`}
            fill={GOLD}
          />
        </g>
      ))}
      <ellipse cx="0" cy="-36" rx="1.9" ry="3.6" fill={GOLD} />
    </g>
  );
}

const ART: Record<SpotArtName, () => ReactNode> = {
  search: () => (
    <>
      <Ground />
      <Card x={14} y={18} w={44} h={40} />
      <Candle x={24} top={30} bottom={48} open={44} close={36} />
      <Candle x={33} top={34} bottom={50} open={38} close={46} up={false} />
      <Candle x={42} top={24} bottom={42} open={38} close={28} />
      <circle
        cx="52"
        cy="48"
        r="10"
        fill={GOLD_SOFT}
        fillOpacity="0.55"
        stroke={INK}
        strokeWidth="2.4"
      />
      <line
        x1="59"
        y1="55"
        x2="66"
        y2="62"
        stroke={INK}
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </>
  ),
  timeframes: () => (
    <>
      <Ground />
      <Card x={12} y={22} w={56} h={38} />
      <rect x={16} y={26} width="12" height="7" rx="2" fill={SHADE} />
      <rect x={30} y={26} width="12" height="7" rx="2" fill={GOLD} />
      <rect x={44} y={26} width="12" height="7" rx="2" fill={SHADE} />
      <path
        d="M17 52 L26 46 L33 49 L42 40 L50 43 L62 34"
        fill="none"
        stroke={UP}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  drawing: () => (
    <>
      <Ground />
      <Card x={12} y={20} w={50} h={40} />
      <Candle x={22} top={40} bottom={54} open={50} close={44} />
      <Candle x={31} top={34} bottom={50} open={46} close={38} />
      <Candle x={40} top={30} bottom={46} open={40} close={34} />
      <line
        x1="16"
        y1="54"
        x2="54"
        y2="28"
        stroke={GOLD}
        strokeWidth="2"
        strokeDasharray="3 3"
        strokeLinecap="round"
      />
      <g transform="rotate(40 60 26)">
        <rect
          x="56"
          y="8"
          width="8"
          height="26"
          rx="2"
          fill={GOLD}
          stroke={INK}
          strokeWidth="1.4"
        />
        <path
          d="M56 34 L60 41 L64 34 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </g>
    </>
  ),
  unlocked: () => (
    <>
      <Ground rx={18} />
      <path
        d="M30 36 V26 a10 10 0 0 1 20 -2"
        fill="none"
        stroke={INK}
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <rect
        x={24}
        y={34}
        width="32"
        height="28"
        rx="6"
        fill={GOLD}
        stroke={INK}
        strokeWidth="1.6"
      />
      <circle cx="40" cy="45" r="3.4" fill={INK} />
      <rect x={38.6} y={46} width="2.8" height="8" rx="1.4" fill={INK} />
    </>
  ),
  "ranked-bars": () => (
    <>
      <Ground />
      <Card x={12} y={14} w={56} h={48} />
      {[44, 36, 28, 20].map((width, i) => (
        <g key={width}>
          <rect
            x={18}
            y={21 + i * 10}
            width="4"
            height="5"
            rx="1"
            fill={i === 0 ? GOLD : SHADE}
          />
          <rect
            x={25}
            y={21 + i * 10}
            width={width - 6}
            height="5"
            rx="2.5"
            fill={i === 0 ? GOLD : i < 2 ? UP : LINE}
          />
        </g>
      ))}
    </>
  ),
  "index-tiles": () => (
    <>
      <Ground />
      {[0, 1].map((row) =>
        [0, 1].map((col) => {
          const x = 14 + col * 27;
          const y = 14 + row * 25;
          const lead = row === 0 && col === 0;
          return (
            <g key={`${row}-${col}`}>
              <rect
                x={x}
                y={y}
                width="24"
                height="22"
                rx="4"
                fill={lead ? GOLD : PAPER}
                stroke={lead ? INK : LINE}
                strokeWidth="1.2"
              />
              <path
                d={`M${x + 4} ${y + 16} L${x + 10} ${y + 12} L${x + 14} ${y + 14} L${x + 20} ${y + 7}`}
                fill="none"
                stroke={lead ? INK : row === 1 && col === 1 ? DOWN : UP}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          );
        }),
      )}
    </>
  ),
  calendar: () => (
    <>
      <Ground />
      <rect
        x={14}
        y={18}
        width="52"
        height="44"
        rx="6"
        fill={PAPER}
        stroke={LINE}
        strokeWidth="1.2"
      />
      <rect x={14} y={18} width="52" height="11" rx="6" fill={INK} />
      <rect x={14} y={25} width="52" height="4" fill={INK} />
      <line
        x1="26"
        y1="14"
        x2="26"
        y2="22"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <line
        x1="54"
        y1="14"
        x2="54"
        y2="22"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3, 4].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={19 + col * 9}
            y={34 + row * 8}
            width="6"
            height="5"
            rx="1.2"
            fill={row === 1 && col === 4 ? GOLD : SHADE}
          />
        )),
      )}
    </>
  ),
  cursor: () => (
    <>
      <Ground />
      <Card x={12} y={16} w={46} h={40} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x={18}
            y={23 + i * 10}
            width={30 - i * 6}
            height="5"
            rx="2.5"
            fill={i === 0 ? GOLD : LINE}
          />
        </g>
      ))}
      <path
        d="M44 34 L44 60 L50 54 L55 64 L59 62 L54 52 L62 52 Z"
        fill={PAPER}
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </>
  ),
  funnel: () => (
    <>
      <Ground rx={16} />
      {[...Array(9)].map((_, i) => (
        <circle
          key={i}
          cx={20 + (i % 5) * 10}
          cy={12 + Math.floor(i / 5) * 6}
          r="2"
          fill={LINE}
        />
      ))}
      <path
        d="M16 22 H64 L46 42 V58 L34 64 V42 Z"
        fill={GOLD_SOFT}
        fillOpacity="0.6"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle
        cx="40"
        cy="67"
        r="3"
        fill={GOLD}
        stroke={INK}
        strokeWidth="1.2"
      />
    </>
  ),
  wheat: () => (
    <>
      <Ground rx={16} />
      <Wheat x={30} y={66} scale={1.05} />
      <Wheat x={42} y={66} scale={1.25} />
      <Wheat x={53} y={66} scale={0.95} />
      <path
        d="M60 18 l2 4 4.4 .6 -3.2 3 .8 4.4 -4 -2.1 -4 2.1 .8 -4.4 -3.2 -3 4.4 -.6 z"
        fill={GOLD}
        stroke={INK}
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </>
  ),
  clipboard: () => (
    <>
      <Ground />
      <rect
        x={18}
        y={14}
        width="44"
        height="50"
        rx="5"
        fill={PAPER}
        stroke={LINE}
        strokeWidth="1.2"
      />
      <rect x={30} y={10} width="20" height="8" rx="3" fill={INK} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect
            x={24}
            y={25 + i * 9}
            width="16"
            height="4"
            rx="2"
            fill={i === 0 ? INK : LINE}
          />
          <rect
            x={46}
            y={25 + i * 9}
            width="10"
            height="4"
            rx="2"
            fill={i < 3 ? UP : LINE}
          />
        </g>
      ))}
    </>
  ),
  "chart-highlight": () => (
    <>
      <Ground />
      <Card x={12} y={16} w={56} h={44} />
      <rect
        x={38}
        y={20}
        width="12"
        height="36"
        fill={GOLD_SOFT}
        fillOpacity="0.7"
      />
      <path
        d="M17 50 L26 46 L33 48 L40 38 L47 30 L54 33 L63 24"
        fill="none"
        stroke={UP}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="47"
        cy="30"
        r="3"
        fill={GOLD}
        stroke={INK}
        strokeWidth="1.2"
      />
    </>
  ),
  "history-bars": () => (
    <>
      <Ground />
      <Card x={12} y={16} w={56} h={44} />
      {[18, 26, 14, 30, 22, 34, 20].map((height, i) => (
        <rect
          key={i}
          x={18 + i * 7}
          y={54 - height}
          width="4.5"
          height={height}
          rx="1.2"
          fill={i % 3 === 1 ? GOLD : LINE}
        />
      ))}
      <line
        x1="16"
        y1="54.5"
        x2="64"
        y2="54.5"
        stroke={INK}
        strokeWidth="1.2"
      />
    </>
  ),
  rewind: () => (
    <>
      <Ground rx={18} />
      <circle
        cx="40"
        cy="38"
        r="22"
        fill={PAPER}
        stroke={LINE}
        strokeWidth="1.2"
      />
      <path
        d="M22 30 A20 20 0 1 1 22 46"
        fill="none"
        stroke={GOLD}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M17 24 L22 31 L29 27"
        fill="none"
        stroke={GOLD}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="40"
        y1="38"
        x2="40"
        y2="26"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <line
        x1="40"
        y1="38"
        x2="48"
        y2="42"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="40" cy="38" r="2" fill={INK} />
    </>
  ),
  "chart-magnifier": () => (
    <>
      <Ground />
      <Card x={10} y={18} w={50} h={40} />
      <rect
        x={20}
        y={22}
        width="9"
        height="32"
        fill={GOLD_SOFT}
        fillOpacity="0.7"
      />
      <rect
        x={38}
        y={22}
        width="9"
        height="32"
        fill={GOLD_SOFT}
        fillOpacity="0.7"
      />
      <path
        d="M14 48 L22 42 L30 45 L38 36 L46 39 L56 30"
        fill="none"
        stroke={UP}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="54"
        cy="46"
        r="9"
        fill={PAPER}
        fillOpacity="0.4"
        stroke={INK}
        strokeWidth="2.4"
      />
      <line
        x1="60.5"
        y1="52.5"
        x2="67"
        y2="59"
        stroke={INK}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </>
  ),
  compare: () => (
    <>
      <Ground />
      <Card x={10} y={20} w={28} h={36} />
      <Card x={42} y={20} w={28} h={36} />
      <path
        d="M14 48 L20 42 L26 45 L34 32"
        fill="none"
        stroke={UP}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M46 46 L52 40 L58 43 L66 30"
        fill="none"
        stroke={UP}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x={10} y={20} width="28" height="6" rx="3" fill={GOLD} />
      <rect x={42} y={20} width="28" height="6" rx="3" fill={GOLD} />
    </>
  ),
  bell: () => (
    <>
      <Ground rx={18} />
      <path
        d="M26 50 V38 a14 14 0 0 1 28 0 V50 l4 5 H22 Z"
        fill={GOLD}
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="40" cy="60" r="4" fill={INK} />
      <circle cx="40" cy="22" r="2.6" fill={INK} />
      <path
        d="M60 26 q5 6 0 12"
        fill="none"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M20 26 q-5 6 0 12"
        fill="none"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </>
  ),
  watchlist: () => (
    <>
      <Ground />
      <Card x={14} y={12} w={52} h={52} r={6} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <circle
            cx="22"
            cy={24 + i * 11}
            r="2.6"
            fill={i === 0 ? GOLD : LINE}
          />
          <rect
            x={28}
            y={22 + i * 11}
            width="18"
            height="4"
            rx="2"
            fill={i === 0 ? INK : LINE}
          />
          <rect
            x={50}
            y={22 + i * 11}
            width="10"
            height="4"
            rx="2"
            fill={i === 2 ? DOWN : UP}
          />
        </g>
      ))}
    </>
  ),
  "level-line": () => (
    <>
      <Ground />
      <Card x={10} y={16} w={60} h={44} />
      <line
        x1="14"
        y1="30"
        x2="66"
        y2="30"
        stroke={GOLD}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <rect x={52} y={25} width="14" height="9" rx="2" fill={GOLD} />
      <path
        d="M16 52 L24 47 L31 50 L39 41 L46 36 L52 28 L58 31"
        fill="none"
        stroke={UP}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="51"
        cy="30"
        r="3.4"
        fill={PAPER}
        stroke={INK}
        strokeWidth="1.6"
      />
    </>
  ),
  "browser-notify": () => (
    <>
      <Ground />
      <rect
        x={10}
        y={18}
        width="54"
        height="42"
        rx="5"
        fill={PAPER}
        stroke={LINE}
        strokeWidth="1.2"
      />
      <rect x={10} y={18} width="54" height="8" rx="5" fill={SHADE} />
      {[15, 20, 25].map((cx) => (
        <circle key={cx} cx={cx} cy="22" r="1.4" fill={LINE} />
      ))}
      <rect
        x={30}
        y={32}
        width="40"
        height="16"
        rx="4"
        fill={PAPER}
        stroke={INK}
        strokeWidth="1.6"
      />
      <circle cx="37" cy="40" r="3.4" fill={GOLD} />
      <rect x={43} y={37} width="20" height="3" rx="1.5" fill={INK} />
      <rect x={43} y={42} width="14" height="2.6" rx="1.3" fill={LINE} />
    </>
  ),
  camera: () => (
    <>
      <Ground />
      <path
        d="M14 28 a5 5 0 0 1 5 -5 h8 l4 -6 h18 l4 6 h8 a5 5 0 0 1 5 5 v26 a5 5 0 0 1 -5 5 h-42 a5 5 0 0 1 -5 -5 z"
        fill={INK}
      />
      <circle cx="40" cy="40" r="12" fill={PAPER} />
      <circle cx="40" cy="40" r="8" fill={GOLD} />
      <circle cx="37" cy="37" r="2.2" fill={PAPER} />
      <circle cx="58" cy="29" r="2" fill={GOLD} />
    </>
  ),
  link: () => (
    <>
      <Ground rx={18} />
      <g transform="rotate(-35 40 40)">
        <rect
          x={14}
          y={31}
          width="28"
          height="18"
          rx="9"
          fill="none"
          stroke={INK}
          strokeWidth="4.4"
        />
        <rect
          x={38}
          y={31}
          width="28"
          height="18"
          rx="9"
          fill="none"
          stroke={GOLD}
          strokeWidth="4.4"
        />
      </g>
    </>
  ),
  frame: () => (
    <>
      <Ground />
      <rect x={12} y={16} width="56" height="44" rx="5" fill={GOLD} />
      <rect x={17} y={21} width="46" height="34" rx="3" fill={PAPER} />
      <Candle x={26} top={34} bottom={50} open={46} close={40} />
      <Candle x={35} top={30} bottom={46} open={42} close={34} />
      <Candle x={44} top={32} bottom={46} open={36} close={42} up={false} />
      <Candle x={53} top={24} bottom={40} open={36} close={28} />
    </>
  ),
  share: () => (
    <>
      <Ground rx={18} />
      <line x1="28" y1="40" x2="52" y2="26" stroke={INK} strokeWidth="2.4" />
      <line x1="28" y1="40" x2="52" y2="54" stroke={INK} strokeWidth="2.4" />
      <circle
        cx="26"
        cy="40"
        r="8"
        fill={GOLD}
        stroke={INK}
        strokeWidth="1.8"
      />
      <circle
        cx="54"
        cy="25"
        r="7"
        fill={PAPER}
        stroke={INK}
        strokeWidth="1.8"
      />
      <circle
        cx="54"
        cy="55"
        r="7"
        fill={PAPER}
        stroke={INK}
        strokeWidth="1.8"
      />
    </>
  ),
};

export function SpotArt({
  name,
  className,
}: {
  name: SpotArtName;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "spot-art flex size-24 shrink-0 items-center justify-center rounded-full bg-brand-gold/12",
        className,
      )}
    >
      <svg viewBox="0 0 80 80" className="size-20" aria-hidden="true">
        {ART[name]()}
      </svg>
    </span>
  );
}
