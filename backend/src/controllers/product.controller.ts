import { Request, Response } from 'express';
import cacheService from '../cache/cache.service.js';
import { CACHE_KEYS } from '../constants/cache.keys.js';
import { productValidator } from '../validators/product.validator.js';
import { ProductSearchService } from './../services/product-search.service.js';
import { HTTPSTATUS } from './../config/http.config.js';
import cloudinary from './../config/cloudinary.config.js';
import streamifier from 'streamifier';
import {
  createProductService,
  getAllProductsService,
  getProductByIdService,
  updateProductService,
  deleteProductService,
} from '../services/product.service.js';
import { getProductByIdQuery } from '../models/product.model.js';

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

export const createProductController = async (req: Request, res: Response) => {
  const body = productValidator.parse(req.body);

  const file = req.file as Express.Multer.File;

  if (!file) {
    return res.status(HTTPSTATUS.BAD_REQUEST).json({
      success: false,
      message: 'Please upload an image',
    });
  }

  const result = await streamUpload(file.buffer);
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
};

export const getAllProductsController = async (_req: Request, res: Response) => {
  const cached = await cacheService.get(CACHE_KEYS.PRODUCTS_ALL);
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
};

export const getProductByIdController = async (
  req: Request,
  res: Response,
) => {
  const id = Number(req.params.id);
  const cacheKey = CACHE_KEYS.PRODUCT_BY_ID(id);
  const cached = await cacheService.get(cacheKey);
  if (cached) {
    return res.status(HTTPSTATUS.OK).json({
      product: cached,
    });
  }

  const product = await getProductByIdService(req.params.id);
  if (!product) {
    return res.status(HTTPSTATUS.NOT_FOUND).json({
      message: 'Product not found',
    });
  }
  await cacheService.set(cacheKey, product, 120);
  return res.status(HTTPSTATUS.OK).json({
    product,
  });
};

export const updateProductController = async (req: Request, res: Response) => {
  const body = productValidator.parse(req.body);
  const productId = Number(req.params.id);
  const file = req.file as Express.Multer.File;

  let imageUrl: string | undefined;
  let imagePublicId: string | undefined;

  if (file) {
    const oldProduct = await getProductByIdQuery(productId); 
    if (oldProduct?.image_public_id) {
      await cloudinary.uploader.destroy(oldProduct.image_public_id);
    }

    const uploadResult = await streamUpload(file.buffer);
    imageUrl = uploadResult.secure_url;
    imagePublicId = uploadResult.public_id;
  }

  const updatedProduct = await updateProductService(
    productId,
    body.name,
    body.description || '',
    Number(body.price),
    Number(body.stock),
    imageUrl,
    imagePublicId
  );

  if (!updatedProduct) {
    return res.status(HTTPSTATUS.NOT_FOUND).json({
      success: false,
      message: 'Product not found',
    });
  }

  await cacheService.del(CACHE_KEYS.PRODUCTS_ALL);
  await cacheService.del(CACHE_KEYS.PRODUCT_BY_ID(productId));

  return res.status(HTTPSTATUS.OK).json({
    message: 'Product updated successfully',
    product: updatedProduct,
  });
};

export const deleteProductController = async (req: Request, res: Response) => {
  await deleteProductService(Number(req.params.id));
  await cacheService.del(CACHE_KEYS.PRODUCTS_ALL);
  await cacheService.del(CACHE_KEYS.PRODUCT_BY_ID(Number(req.params.id)));
  return res.status(HTTPSTATUS.OK).json({
    message: 'Product deleted successfully',
  });
};

export const searchProducts = async (req: Request, res: Response) => {
  const query = req.query.q as string;

  if (!query) {
    return res.status(HTTPSTATUS.BAD_REQUEST).json({
      success: false,
      message: 'Search query is required!',
    });
  }

  const result = await ProductSearchService(query);
  return res.json({
    success: true,
    products:result?.data,
  });
};
