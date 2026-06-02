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
  .post(authMiddleware, upload.single('image'), asyncHandler(createProductController));

productRoutes.get('/search', asyncHandler(searchProducts));

productRoutes.get(
  "/:id",
  asyncHandler(getProductByIdController)
);

productRoutes.put(
  "/:id",
  authMiddleware,
    authorizeRole(["admin"]),
  upload.single("image"),
  asyncHandler(updateProductController)
);

productRoutes.delete(
  "/:id",
  authMiddleware,
  authorizeRole(["admin"]),
  asyncHandler(deleteProductController)
);



export default productRoutes;