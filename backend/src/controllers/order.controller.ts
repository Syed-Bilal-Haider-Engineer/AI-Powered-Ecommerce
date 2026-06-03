import { Request, Response } from 'express';
import { HTTPSTATUS } from '../config/http.config.js';
import {
  getOrdersService,
  getOrderByIdService,
  getOrdersCurrentUser,
} from '../services/order.service.js';
import { AuthenticatedRequest } from '../types/type.js';
import cacheService from '../cache/cache.service.js';
import { ORDER_CACHE_KEYS } from '../constants/cache.keys.js';

export const getOrdersController = async (_req: Request, res: Response) => {
  try {
    const cached = await cacheService.get(ORDER_CACHE_KEYS.ORDERS_ALL);

    if (cached) {
      return res.status(HTTPSTATUS.OK).json({
        source: 'cache',
        orders: cached,
      });
    }

    const orders = await getOrdersService();

    await cacheService.set(ORDER_CACHE_KEYS.ORDERS_ALL, orders, 60 * 10); // 10 min

    return res.status(HTTPSTATUS.OK).json({
      source: 'db',
      orders,
    });
  } catch (error) {
    return res.status(HTTPSTATUS.INTERNAL_SERVER_ERROR).json({
      message: 'Failed to fetch orders',
    });
  }
};

export const getOrderByIdController = async (req: Request, res: Response) => {
  try {
    const orderId = Number(req.params.id);

    const cached = await cacheService.get(
      ORDER_CACHE_KEYS.ORDER_BY_ID(orderId),
    );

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

    await cacheService.set(
      ORDER_CACHE_KEYS.ORDER_BY_ID(orderId),
      order,
      60 * 30, // 30 min
    );

    return res.status(HTTPSTATUS.OK).json({
      source: 'db',
      order,
    });
  } catch (error) {
    return res.status(HTTPSTATUS.INTERNAL_SERVER_ERROR).json({
      message: 'Failed to fetch order',
    });
  }
};

export const getOrderByCurrentUserController = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    const currentUser = req.user as AuthenticatedRequest['user'] | undefined;

    if (!currentUser?.userId) {
      return res.status(HTTPSTATUS.UNAUTHORIZED).json({
        message: 'Unauthorized',
      });
    }

    const userId = currentUser.userId;

    const cached = await cacheService.get(
      ORDER_CACHE_KEYS.ORDERS_BY_USER(String(userId)),
    );

    if (cached) {
      return res.status(HTTPSTATUS.OK).json({
        source: 'cache',
        order: cached,
      });
    }

    const order = await getOrdersCurrentUser(userId);

    await cacheService.set(
      ORDER_CACHE_KEYS.ORDERS_BY_USER(String(userId)),
      order,
      60 * 5,
    );

    return res.status(HTTPSTATUS.OK).json({
      source: 'db',
      order,
    });
  } catch (error) {
    return res.status(HTTPSTATUS.INTERNAL_SERVER_ERROR).json({
      message: 'Failed to fetch user orders',
    });
  }
};
