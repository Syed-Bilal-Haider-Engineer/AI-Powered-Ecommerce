import { Product, ProductResponse, ProductsResponse } from "@/src/@types/product";
import { productService } from "@/src/services/product.service";
import { useQuery } from "@tanstack/react-query";

export const useProducts = () => {
  return useQuery<ProductsResponse, Error, Product[]>({
    queryKey: ["products"],
    queryFn: productService.getAll,
    select: (data) => data.products,
  });
};


export const useProduct = (id: number) => {
  return useQuery<ProductResponse, Error, Product>({
    queryKey: ["product", id],
    queryFn: () => productService.getById(id),
    enabled: !!id,
    select: (data) => data.product,
  });
};

export function useSearchProducts(search: string, enabled = true) {
  return useQuery<ProductsResponse, Error, Product[]>({
    queryKey: ["products", "search", search],
    queryFn: () => productService.search(search),
    enabled: enabled && search.trim().length > 0,
    select: (data) => data.products,
  });
}