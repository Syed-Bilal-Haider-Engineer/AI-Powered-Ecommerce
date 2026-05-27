import { Router } from 'express';

import {
  createOrderController,
  getOrdersController,
  getOrderByIdController,
} from '../controllers/order.controller';

const orderRoutes = Router();

orderRoutes.post('/createOrder', createOrderController);

orderRoutes.get('/getAllOrder', getOrdersController);

orderRoutes.get('/getOrderById', getOrderByIdController);

export default orderRoutes;
