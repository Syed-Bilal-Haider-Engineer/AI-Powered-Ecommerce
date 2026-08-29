import { Product, ProductResponse, ProductsResponse } from '@/src/@types/product';
import { productService } from '@/src/services/product.service';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

export const useProducts = () => {
  return useQuery<ProductsResponse, Error, Product[]>({
    queryKey: ['products'],
    queryFn: productService.getAll,
    select: (data) => data.products,
    retry: 2,
  });
};

export const useProduct = (id: number) => {
  return useQuery<ProductResponse, Error, Product>({
    queryKey: ['product', id],
    queryFn: () => productService.getById(id),
    enabled: Number.isInteger(id) && id > 0,
    select: (data) => data.product,
  });
};

export function useSearchProducts(search: string, enabled = true) {
  return useQuery<ProductsResponse, Error, Product[]>({
    queryKey: ['products', 'search', search],
    queryFn: () => productService.search(search),
    enabled: enabled && search.trim().length > 0,
    select: (data) => data.products,
    placeholderData: keepPreviousData,
    retry: 1,
  });
}
