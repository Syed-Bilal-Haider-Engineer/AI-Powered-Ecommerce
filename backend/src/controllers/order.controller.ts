import { Request, Response, NextFunction } from 'express';

import { HTTPSTATUS } from '../config/http.config';
import { OrderValidator } from './../validators/order.validator';
import {
  createOrderService,
  getOrdersService,
  getOrderByIdService,
} from '../services/order.service';

export const createOrderController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const body = OrderValidator.parse(req.body);

  const order = await createOrderService(
    body.user_id,
    body.total_amount,
    body.items,
    body.status,
  );

  return res.status(HTTPSTATUS.CREATED).json({
    message: 'Order created successfully',
    order,
  });
};

export const getOrdersController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const orders = await getOrdersService();

  return res.status(HTTPSTATUS.OK).json({
    orders,
  });
};

export const getOrderByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction,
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
