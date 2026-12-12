export type ExampleCandle = {
  open: number;
  high: number;
  low: number;
  close: number;
};

export function buildExampleCandles(
  count: number,
  seed: number,
  trendFrom = 0.55,
): ExampleCandle[] {
  let state = seed;
  const next = () => {
    state = (state * 1103515245 + 12345) % 2147483648;
    return state / 2147483648;
  };
  const candles: ExampleCandle[] = [];
  let price = 100;
  for (let index = 0; index < count; index += 1) {
    const drift = index / count > trendFrom ? 1.6 : -0.15;
    const open = price;
    const close = open + drift + (next() - 0.5) * 6;
    const high = Math.max(open, close) + next() * 2.5;
    const low = Math.min(open, close) - next() * 2.5;
    candles.push({ open, high, low, close });
    price = close;
  }
  return candles;
}

export function candleScale(
  candles: ExampleCandle[],
  width: number,
  height: number,
) {
  const max = Math.max(...candles.map((candle) => candle.high));
  const min = Math.min(...candles.map((candle) => candle.low));
  const slot = width / candles.length;
  const y = (price: number) =>
    height - ((price - min) / (max - min || 1)) * height;
  return { slot, y };
}
