export default function StockBadge({ stock }: { stock: number }) {
  const style =
    stock > 10
      ? "bg-green-50 text-green-700"
      : stock > 0
      ? "bg-yellow-50 text-yellow-700"
      : "bg-red-50 text-red-600";
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-medium ${style}`}>
      {stock > 0 ? `${stock} in stock` : "Out of stock"}
    </span>
  );
}