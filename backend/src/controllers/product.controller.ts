import { Request, Response, NextFunction } from 'express';
import cacheService from '../cache/cache.service';
import { CACHE_KEYS } from '../constants/cache.keys';
import { HTTPSTATUS } from '../config/http.config';
import { productValidator } from '../validators/product.validator';
import { ProductSearchService } from './../services/product-search.service';
import { HTTPSTATUS } from './../config/http.config';
import cloudinary from './../config/cloudinary.config';
import streamifier from 'streamifier';
import {
  createProductService,
  getAllProductsService,
  getProductByIdService,
  updateProductService,
  deleteProductService,
} from '../services/product.service';

const streamUpload = (buffer: Buffer) => {
  return new Promise<any>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'products',
      },

      (error, result) => {
        if (result) {
          resolve(result);
        } else {
          reject(error);
        }
      },
    );

    streamifier.createReadStream(buffer).pipe(stream);
  });
};

export const createProductController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const body = productValidator.parse(req.body);

    const file = req.file as Express.Multer.File;

    if (!file) {
      return res.status(HTTPSTATUS.BAD_REQUEST).json({
        success: false,
        message: 'Please upload an image',
      });
    }

    const result = await streamUpload(file.buffer);
  console.log('Cloudinary upload result:', result);
    const product = await createProductService(
      body.name,
      body.description || '',
      Number(body.price),
      Number(body.stock),
      result.secure_url,
      result.public_id,
    );

    await cacheService.del(CACHE_KEYS.PRODUCTS_ALL);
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
    const cached = await cacheService.get(CACHE_KEYS.PRODUCTS_ALL);;
    if (cached) {
      return res.status(HTTPSTATUS.OK).json({
        source: 'cache',
        products: cached,
      });
    }

    const products = await getAllProductsService();
    await cacheService.set(CACHE_KEYS.PRODUCTS_ALL, products, 60 * 60 * 3);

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
    const id = Number(req.params.id);

    const cacheKey = CACHE_KEYS.PRODUCT_BY_ID(id);
    const cached = await cacheService.get(cacheKey);
    if (cached) {
      return res.status(HTTPSTATUS.OK).json({
        product: cached,
      });
    }

    const product = await getProductByIdService(Number(req.params.id));

    if (!product) {
      return res.status(HTTPSTATUS.NOT_FOUND).json({
        message: 'Product not found',
      });
    }
    await cacheService.set(cacheKey, product, 120);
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

    await cacheService.del(CACHE_KEYS.PRODUCTS_ALL);
    await cacheService.del(CACHE_KEYS.PRODUCT_BY_ID(Number(req.params.id)));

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
    await cacheService.del(CACHE_KEYS.PRODUCTS_ALL);
    await cacheService.del(CACHE_KEYS.PRODUCT_BY_ID(Number(req.params.id)));
    return res.status(HTTPSTATUS.OK).json({
      message: 'Product deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const searchProducts = async (req: Request, res: Response) => {
  try {
    const q = req.query.q as string;

    if (!q) {
      return res.status(HTTPSTATUS.BAD_REQUEST).json({
        success: false,
        message: 'Search query is required',
      });
    }

    const result = await ProductSearchService(q);

    res.json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error(error);

    res.status(HTTPSTATUS.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: 'Search failed',
    });
  }
};