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

const productRoutes = Router();

productRoutes
  .route('/')
  .get(getAllProductsController)
  .post(authMiddleware, authorizeRole(['admin']), upload.single('image'), createProductController);

productRoutes
  .route('/:id')
  .get(getProductByIdController)
  .put(authMiddleware, authorizeRole(['admin']), updateProductController)
  .delete(authMiddleware, authorizeRole(['admin']), deleteProductController);

export default productRoutes;