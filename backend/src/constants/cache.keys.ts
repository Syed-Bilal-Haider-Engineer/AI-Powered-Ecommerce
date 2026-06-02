export const CACHE_KEYS = {
  PRODUCTS_ALL: 'products:all',
  PRODUCT_BY_ID: (id: number) => `product:${id}`,
  USERPROFILE:(id:number) => id,
};

export const ORDER_CACHE_KEYS = {
  ORDERS_ALL: "orders:all",
  ORDER_BY_ID: (id: number) => `order:${id}`,
  ORDERS_BY_USER: (userId: string) => `orders:user:${userId}`,
}