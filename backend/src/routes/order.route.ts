import { Router } from 'express';
import { asyncHandler } from './../middlewares/asyncControllerType.middleware.js';
import { checkoutController } from './../controllers/checkout.controller.js';
import {
  getOrdersController,
  getOrderByIdController,
  getOrderByCurrentUserController,
} from '../controllers/order.controller.js';

const orderRoutes = Router();

orderRoutes.post('/createOrder', asyncHandler(checkoutController));
orderRoutes.get('/getAllOrder', asyncHandler(getOrdersController));
orderRoutes.get('/getOrderById', asyncHandler(getOrderByIdController));
orderRoutes.get("/getcurrentUserOrder", asyncHandler(getOrderByCurrentUserController))

export default orderRoutes;
