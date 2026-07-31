import { Response } from 'express';
import { checkoutService } from '../services/checkout.service.js';
import { AuthenticatedRequest } from '../types/type.js';
import cacheService from '../cache/cache.service.js';
import { HTTPSTATUS } from '../config/http.config.js';

export const checkoutController = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  const user = req.user;

  if (!user?.userId) {
    return res.status(HTTPSTATUS.UNAUTHORIZED).json({
      success: false,
      message: 'Unauthorized',
    });
  }

  const result = await checkoutService(Number(user.userId), req.body);
  await cacheService.del('orders:all');
  await cacheService.del(`orders:user:${user.userId}`);

  return res.status(HTTPSTATUS.CREATED).json(result);
};
