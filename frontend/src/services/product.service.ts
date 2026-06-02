import {
  ProductResponse,
  ProductsResponse,
} from "../@types/product";

import { api } from "../shared/lib/api/client";

export const productService = {

  getAll: async (): Promise<ProductsResponse> => {
    const res = await api.get<ProductsResponse>("/products");
    return res?.data;
  },

  getById: async (id: number): Promise<ProductResponse> => {
    const res = await api.get<ProductResponse>(`/products/${id}`);
    return res?.data;
  },

  create: async (data: globalThis.FormData): Promise<ProductResponse> => {
    const res = await api.post<ProductResponse>("/products", data);
    return res?.data;
  },

  update: async (id: string, data: globalThis.FormData): Promise<ProductResponse> => {
    const res = await api.put<ProductResponse>(`/products/${id}`, data);
    return res?.data;
  },

  remove: async (id: string): Promise<void> => {
    await api.delete(`/products/${id}`);
  },

  search: async (query: string): Promise<ProductsResponse> => {
    const res = await api.get<ProductsResponse>(`/products/search?q=${encodeURIComponent(query)}`);
    return res?.data;
  }
};