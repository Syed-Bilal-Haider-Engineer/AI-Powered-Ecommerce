import {
  ProductResponse,
  ProductsResponse,
} from "../@types/product";

import { api } from "../shared/lib/api/client";

export const productService = {
  getAll: async (): Promise<ProductsResponse> => {
    const res = await api.get<ProductsResponse>(
      "/products"
    );

    return res.data;
  },

  getById: async (
    id: string
  ): Promise<ProductResponse> => {
    const res = await api.get<ProductResponse>(
      `/products/${id}`
    );

    return res.data;
  },
};