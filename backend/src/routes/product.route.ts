import { Router } from 'express';

import {
  createProductController,
  getAllProductsController,
  getProductByIdController,
  updateProductController,
  deleteProductController,
} from '../controllers/product.controller';
import { upload } from '../middlewares/multer.middleware';
import { authorizeRole } from './../middlewares/role.middlleware';
import { authMiddleware } from './../middlewares/auth.middleware';
import { asyncHandler } from './../middlewares/asyncControllerType.middleware';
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