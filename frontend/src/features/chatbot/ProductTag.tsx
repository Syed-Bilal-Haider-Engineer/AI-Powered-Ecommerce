import type { ProductSuggestion } from "./types";

interface ProductTagProps {
  product: ProductSuggestion;
}

export function ProductTag({ product }: ProductTagProps) {
  return (
    <a
      href={product.href}
      className="group relative flex w-40 shrink-0 flex-col overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <span className="pointer-events-none absolute left-2 top-2 z-10 h-3 w-3 rounded-full bg-[#FAF7F2] ring-1 ring-black/10" />
      <div className="aspect-square w-full overflow-hidden bg-[#F1EDE4]">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 px-3 py-2">
        <p className="line-clamp-2 text-xs font-medium leading-snug text-[#221F2B]">
          {product.name}
        </p>
        <p className="font-mono text-xs font-semibold text-[#8A6A1E]">
          {product.currency}{product.price.toFixed(2)}
        </p>
        {typeof product.stock === "number" && (
          <p className="text-[10px] text-[#8A8398]">
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </p>
        )}
      </div>
    </a>
  );
}
