import type { PublicStockCollection } from "../types";
import { StockSectionCard } from "./StockSectionCard";

type StockCollectionsProps = {
  symbol: string;
  collections: PublicStockCollection[];
};

export function StockCollections({
  symbol,
  collections,
}: StockCollectionsProps) {
  if (collections.length === 0) return null;

  return (
    <StockSectionCard className="flex flex-col gap-3.5">
      <h2 className="stock-card-title">Indices that include {symbol}</h2>
      <ul className="flex flex-wrap gap-2">
        {collections.map((collection) => (
          <li
            key={collection.code}
            className="rounded-full bg-brand-gold/15 px-3 py-1 text-xs font-semibold text-landing-accent-text"
          >
            {collection.name}
          </li>
        ))}
      </ul>
    </StockSectionCard>
  );
}
