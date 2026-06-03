import { Response } from "express";
import { checkoutService } from "../services/checkout.service.js";
import { AuthenticatedRequest } from "../types/type.js";
import cacheService from "../cache/cache.service.js";

export const checkoutController = async (
  req: AuthenticatedRequest,
  res: Response
) => {
    const user = req.user as AuthenticatedRequest["user"] | undefined;
    if (!user?.userId) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }
    const result = await checkoutService(user?.userId, req.body);
    await cacheService.del("orders:all"); 
    await cacheService.del(`orders:user:${user?.userId}`); 
    return res.status(200).json(result);
};