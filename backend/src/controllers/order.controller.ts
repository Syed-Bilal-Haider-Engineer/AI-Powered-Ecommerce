import { Request, Response } from 'express';
import { HTTPSTATUS } from '../config/http.config.js';
import {
  getOrdersService,
  getOrderByIdService,
} from '../services/order.service.js';

export const getOrdersController = async (
  req: Request,
  res: Response,
) => {
  const orders = await getOrdersService();

  return res.status(HTTPSTATUS.OK).json({
    orders,
  });
};

export const getOrderByIdController = async (
  req: Request,
  res: Response,
) => {
  const order = await getOrderByIdService(Number(req.params.id));

  if (!order) {
    return res.status(HTTPSTATUS.NOT_FOUND).json({
      message: 'Order not found',
    });
  }

  return res.status(HTTPSTATUS.OK).json({
    order,
  });
};
