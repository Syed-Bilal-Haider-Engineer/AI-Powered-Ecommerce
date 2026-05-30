import { Router } from 'express';
import { asyncHandler } from './../middlewares/asyncControllerType.middleware';
import { checkoutController } from './../controllers/checkout.controller';
import {
  createOrderController,
  getOrdersController,
  getOrderByIdController,
} from '../controllers/order.controller';

const orderRoutes = Router();

orderRoutes.post('/createOrder', asyncHandler(checkoutController));
orderRoutes.get('/getAllOrder', asyncHandler(getOrdersController));
orderRoutes.get('/getOrderById', asyncHandler(getOrderByIdController));

export default orderRoutes;
