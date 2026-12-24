type StockSectionHeadingProps = {
  title: string;
  description?: string | null;
};

export function StockSectionHeading({
  title,
  description,
}: StockSectionHeadingProps) {
  return (
    <div>
      <h2 className="stock-section-title">{title}</h2>
      {description && (
        <p className="mt-1.5 text-sm text-landing-text-secondary">
          {description}
        </p>
      )}
    </div>
  );
}
