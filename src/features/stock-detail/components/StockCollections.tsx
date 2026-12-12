import type { PublicStockCollection } from "../types";

type StockCollectionsProps = {
  symbol: string;
  collections: PublicStockCollection[];
};

export function StockCollections({ symbol, collections }: StockCollectionsProps) {
  if (collections.length === 0) return null;

  return (
    <section>
      <h2 className="text-lg font-semibold text-foreground">Indices that include {symbol}</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {collections.map((collection) => (
          <li
            key={collection.code}
            className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground"
          >
            {collection.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
