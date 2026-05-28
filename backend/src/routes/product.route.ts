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

const productRoutes = Router();

productRoutes.post(
  '/createProduct',
  authorizeRole(['admin']),
  upload.single('image'),
  createProductController,
);
productRoutes.get('/getAllProducts', getAllProductsController);
productRoutes.get('/getProductById/:id', getProductByIdController);
productRoutes.put('/updateProduct/:id', updateProductController);
productRoutes.delete('/deleteProduct/:id', deleteProductController);

export default productRoutes;