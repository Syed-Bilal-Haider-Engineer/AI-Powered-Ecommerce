import { Router } from 'express';
import { asyncHandler } from './../middlewares/asyncControllerType.middleware.js';
import { checkoutController } from './../controllers/checkout.controller.js';
import { getOrdersController, getOrderByIdController, getOrderByCurrentUserController, } from '../controllers/order.controller.js';
import { authorizeRole } from './../middlewares/role.middlleware.js';
const orderRoutes = Router();
// REST resources
orderRoutes.post('/', asyncHandler(checkoutController));
orderRoutes.get('/', authorizeRole(['admin']), asyncHandler(getOrdersController));
orderRoutes.get('/me', asyncHandler(getOrderByCurrentUserController));
// Backward-compatible aliases for old frontend code.
orderRoutes.post('/createOrder', asyncHandler(checkoutController));
orderRoutes.get('/getAllOrder', authorizeRole(['admin']), asyncHandler(getOrdersController));
orderRoutes.get('/getcurrentUserOrder', asyncHandler(getOrderByCurrentUserController));
orderRoutes.get('/getOrderById/:id', asyncHandler(getOrderByIdController));
orderRoutes.get('/getOrderById', asyncHandler(getOrderByIdController));
orderRoutes.get('/:id', asyncHandler(getOrderByIdController));
export default orderRoutes;
//# sourceMappingURL=order.route.js.map