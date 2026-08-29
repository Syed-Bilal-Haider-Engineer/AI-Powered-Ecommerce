export const CACHE_KEYS = {
    PRODUCTS_ALL: 'products:all',
    PRODUCT_BY_ID: (id) => `product:${id}`,
    USERPROFILE: (id) => id,
};
export const ORDER_CACHE_KEYS = {
    ORDERS_ALL: "orders:all",
    ORDER_BY_ID: (id) => `order:${id}`,
    ORDERS_BY_USER: (userId) => `orders:user:${userId}`,
};
//# sourceMappingURL=cache.keys.js.map