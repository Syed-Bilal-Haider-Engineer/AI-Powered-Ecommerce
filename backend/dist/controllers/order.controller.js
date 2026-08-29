import { HTTPSTATUS } from '../config/http.config.js';
import { getOrdersService, getOrderByIdService, getOrdersCurrentUser, } from '../services/order.service.js';
import cacheService from '../cache/cache.service.js';
import { ORDER_CACHE_KEYS } from '../constants/cache.keys.js';
export const getOrdersController = async (_req, res) => {
    const cached = await cacheService.get(ORDER_CACHE_KEYS.ORDERS_ALL);
    if (cached) {
        return res.status(HTTPSTATUS.OK).json({
            source: 'cache',
            orders: cached,
        });
    }
    const orders = await getOrdersService();
    await cacheService.set(ORDER_CACHE_KEYS.ORDERS_ALL, orders, 60 * 10);
    return res.status(HTTPSTATUS.OK).json({
        source: 'db',
        orders,
    });
};
export const getOrderByIdController = async (req, res) => {
    const orderId = Number(req.params.id || req.query.id);
    if (!Number.isInteger(orderId) || orderId <= 0) {
        return res.status(HTTPSTATUS.BAD_REQUEST).json({
            message: 'A valid order id is required',
        });
    }
    const cached = await cacheService.get(ORDER_CACHE_KEYS.ORDER_BY_ID(orderId));
    if (cached) {
        return res.status(HTTPSTATUS.OK).json({
            source: 'cache',
            order: cached,
        });
    }
    const order = await getOrderByIdService(orderId);
    if (!order) {
        return res.status(HTTPSTATUS.NOT_FOUND).json({
            message: 'Order not found',
        });
    }
    await cacheService.set(ORDER_CACHE_KEYS.ORDER_BY_ID(orderId), order, 60 * 30);
    return res.status(HTTPSTATUS.OK).json({
        source: 'db',
        order,
    });
};
export const getOrderByCurrentUserController = async (req, res) => {
    const currentUser = req.user;
    if (!currentUser?.userId) {
        return res.status(HTTPSTATUS.UNAUTHORIZED).json({
            message: 'Unauthorized',
        });
    }
    const userId = Number(currentUser.userId);
    const cacheKey = ORDER_CACHE_KEYS.ORDERS_BY_USER(String(userId));
    const cached = await cacheService.get(cacheKey);
    if (cached) {
        return res.status(HTTPSTATUS.OK).json({
            source: 'cache',
            orders: cached,
            order: cached,
        });
    }
    const orders = await getOrdersCurrentUser(userId);
    await cacheService.set(cacheKey, orders, 60 * 5);
    return res.status(HTTPSTATUS.OK).json({
        source: 'db',
        orders,
        order: orders,
    });
};
//# sourceMappingURL=order.controller.js.map