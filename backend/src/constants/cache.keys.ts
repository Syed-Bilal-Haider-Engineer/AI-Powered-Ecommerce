export const CACHE_KEYS = {
  PRODUCTS_ALL: 'products:all',
  PRODUCT_BY_ID: (id: number) => `product:${id}`,
  USERPROFILE:(id:number) => id,
};