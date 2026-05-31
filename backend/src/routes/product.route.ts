import { Router } from 'express';

import {
  createProductController,
  getAllProductsController,
  getProductByIdController,
  updateProductController,
  deleteProductController,
} from '../controllers/product.controller.js';
import { upload } from '../middlewares/multer.middleware.js';
import { authorizeRole } from './../middlewares/role.middlleware.js';
import { authMiddleware } from './../middlewares/auth.middleware.js';
import { asyncHandler } from './../middlewares/asyncControllerType.middleware.js';
const productRoutes = Router();

productRoutes
  .route('/')
  .get(asyncHandler(getAllProductsController))
  .post(authMiddleware, authorizeRole(['admin']), upload.single('image'), asyncHandler(createProductController));

productRoutes
  .route('/:id')
  .get(getProductByIdController)
  .put(authMiddleware, authorizeRole(['admin']), asyncHandler(updateProductController))
  .delete(authMiddleware, authorizeRole(['admin']), asyncHandler(deleteProductController));

export default productRoutes;