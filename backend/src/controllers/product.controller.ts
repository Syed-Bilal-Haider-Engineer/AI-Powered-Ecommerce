import { Request, Response, NextFunction } from 'express';

import { HTTPSTATUS } from '../config/http.config';

import { productValidator } from '../validators/product.validator';

import {
  createProductService,
  getAllProductsService,
  getProductByIdService,
  updateProductService,
  deleteProductService,
} from '../services/product.service';

export const createProductController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const body = productValidator.parse(req.body);

    const product = await createProductService(
      body.name,
      body.description || '',
      body.price,
      body.stock,
    );

    return res.status(HTTPSTATUS.CREATED).json({
      message: 'Product created successfully',
      product,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllProductsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const products = await getAllProductsService();

    return res.status(HTTPSTATUS.OK).json({
      products,
    });
  } catch (error) {
    next(error);
  }
};

export const getProductByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const product = await getProductByIdService(Number(req.params.id));

    if (!product) {
      return res.status(HTTPSTATUS.NOT_FOUND).json({
        message: 'Product not found',
      });
    }

    return res.status(HTTPSTATUS.OK).json({
      product,
    });
  } catch (error) {
    next(error);
  }
};

export const updateProductController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const body = productValidator.parse(req.body);

    const updatedProduct = await updateProductService(
      Number(req.params.id),
      body.name,
      body.description || '',
      body.price,
      body.stock,
    );

    return res.status(HTTPSTATUS.OK).json({
      message: 'Product updated successfully',
      product: updatedProduct,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteProductController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    await deleteProductService(Number(req.params.id));

    return res.status(HTTPSTATUS.OK).json({
      message: 'Product deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
