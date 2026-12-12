import { candleScale, type ExampleCandle } from "../lib/example-candles";

type ExampleCandlesProps = {
  candles: ExampleCandle[];
  width: number;
  height: number;
  highlightFrom?: number;
  x?: number;
  y?: number;
};

export function ExampleCandles({ candles, width, height, highlightFrom, x = 0, y = 0 }: ExampleCandlesProps) {
  const scale = candleScale(candles, width, height);

  return (
    <g transform={`translate(${x} ${y})`}>
      {highlightFrom !== undefined && (
        <rect
          x={highlightFrom * scale.slot}
          y={-8}
          width={(candles.length - highlightFrom) * scale.slot}
          height={height + 16}
          className="fill-brand-gold/15"
        />
      )}
      {candles.map((candle, index) => {
        const centre = index * scale.slot + scale.slot / 2;
        const tone = candle.close >= candle.open ? "stroke-brand-green fill-brand-green" : "stroke-brand-red fill-brand-red";
        const top = scale.y(Math.max(candle.open, candle.close));
        const bodyHeight = Math.max(1.5, Math.abs(scale.y(candle.open) - scale.y(candle.close)));
        return (
          <g key={index} className={tone}>
            <line x1={centre} x2={centre} y1={scale.y(candle.high)} y2={scale.y(candle.low)} strokeWidth="1.2" />
            <rect x={centre - scale.slot * 0.32} y={top} width={scale.slot * 0.64} height={bodyHeight} />
          </g>
        );
      })}
    </g>
  );
}
