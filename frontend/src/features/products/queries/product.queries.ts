import {
  Product,
  ProductResponse,
  ProductsResponse,
} from "@/src/@types/product";

import { productService } from "@/src/services/product.service";

import { useQuery } from "@tanstack/react-query";

export const useProducts = () => {
  return useQuery<ProductsResponse, Error, Product[]>({
    queryKey: ["products"],

    queryFn: productService.getAll,

    select: (data) => data.products,
  });
};

export const useProduct = (id: string) => {
  return useQuery<ProductResponse, Error, Product>({
    queryKey: ["product", id],

    queryFn: () => productService.getById(id),

    enabled: !!id,

    select: (data) => data.product,
  });
};