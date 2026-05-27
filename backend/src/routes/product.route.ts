import { Router } from "express";

import {
  createProductController,
  getAllProductsController,
  getProductByIdController,
  updateProductController,
  deleteProductController,
} from "../controllers/product.controller";

const productRoutes = Router();

productRoutes.post("/createProduct", createProductController);
productRoutes.get("/getAllProducts", getAllProductsController);
productRoutes.get("/getProductById/:id", getProductByIdController);
productRoutes.put("/updateProduct/:id", updateProductController);
productRoutes.delete("/deleteProduct/:id", deleteProductController);

export default productRoutes;