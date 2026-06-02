import { Response } from "express";
import { checkoutService } from "../services/checkout.service.js";
import { AuthenticatedRequest } from "../types/type.js";
import cacheService from "../cache/cache.service.js";

export const checkoutController = async (
  req: AuthenticatedRequest,
  res: Response
) => {
    const userId = Number(req.user?.userId);
    const result = await checkoutService(userId, req.body);
    await cacheService.del("orders:all"); 
    await cacheService.del(`orders:user:${userId}`); 
    return res.status(200).json(result);
};