import { Response } from 'express';
import { checkoutService } from '../services/checkout.service.js';
import { AuthenticatedRequest } from '../types/type.js';

export const checkoutController = async (req:AuthenticatedRequest, res:Response) => {
  const result = await checkoutService(Number(req.user?.userId) as number, req.body);
  return res.json(result);

};