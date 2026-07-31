import { Router } from 'express';
import {
  createProductController,
  getAllProductsController,
  getProductByIdController,
  updateProductController,
  deleteProductController,
  searchProducts,
} from '../controllers/product.controller.js';
import { upload } from '../middlewares/multer.middleware.js';
import { authorizeRole } from './../middlewares/role.middlleware.js';
import { authMiddleware } from './../middlewares/auth.middleware.js';
import { asyncHandler } from './../middlewares/asyncControllerType.middleware.js';

const productRoutes = Router();

productRoutes
  .route('/')
  .get(asyncHandler(getAllProductsController))
  .post(
    authMiddleware,
    authorizeRole(['admin']),
    upload.single('image'),
    asyncHandler(createProductController),
  );

// Backward-compatible explicit search route. New frontend uses GET /products?search=term.
productRoutes.get('/search', asyncHandler(searchProducts));

productRoutes
  .route('/:id')
  .get(asyncHandler(getProductByIdController))
  .put(
    authMiddleware,
    authorizeRole(['admin']),
    upload.single('image'),
    asyncHandler(updateProductController),
  )
  .delete(
    authMiddleware,
    authorizeRole(['admin']),
    asyncHandler(deleteProductController),
  );

export default productRoutes;
