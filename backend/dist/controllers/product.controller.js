import cacheService from '../cache/cache.service.js';
import { CACHE_KEYS } from '../constants/cache.keys.js';
import { productValidator } from '../validators/product.validator.js';
import { ProductSearchService } from './../services/product-search.service.js';
import { HTTPSTATUS } from './../config/http.config.js';
import cloudinary from './../config/cloudinary.config.js';
import streamifier from 'streamifier';
import { createProductService, getAllProductsService, getProductByIdService, updateProductService, deleteProductService, } from '../services/product.service.js';
import { getProductByIdQuery } from '../models/product.model.js';
const streamUpload = (buffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream({ folder: 'products' }, (error, result) => {
            if (result) {
                resolve(result);
            }
            else {
                reject(error);
            }
        });
        streamifier.createReadStream(buffer).pipe(stream);
    });
};
const parsePositiveInteger = (value) => {
    const normalized = Array.isArray(value) ? value[0] : value;
    const parsed = Number(normalized);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
};
export const createProductController = async (req, res) => {
    const body = productValidator.parse(req.body);
    const file = req.file;
    if (!file) {
        return res.status(HTTPSTATUS.BAD_REQUEST).json({
            success: false,
            message: 'Please upload an image',
        });
    }
    const result = await streamUpload(file.buffer);
    const product = await createProductService(body.name, body.description || '', Number(body.price), Number(body.stock), result.secure_url, result.public_id);
    await cacheService.del(CACHE_KEYS.PRODUCTS_ALL);
    return res.status(HTTPSTATUS.CREATED).json({
        message: 'Product created successfully',
        product,
    });
};
export const getAllProductsController = async (req, res) => {
    const search = (req.query.search || req.query.q);
    if (search?.trim()) {
        const result = await ProductSearchService(search);
        return res.status(HTTPSTATUS.OK).json({
            success: true,
            source: result.source,
            products: result.data,
        });
    }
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
        source: 'db',
        products,
    });
};
export const getProductByIdController = async (req, res) => {
    const id = parsePositiveInteger(req.params.id);
    if (!id) {
        return res.status(HTTPSTATUS.BAD_REQUEST).json({
            message: 'A valid product id is required',
        });
    }
    const cacheKey = CACHE_KEYS.PRODUCT_BY_ID(id);
    const cached = await cacheService.get(cacheKey);
    if (cached) {
        return res.status(HTTPSTATUS.OK).json({
            source: 'cache',
            product: cached,
        });
    }
    const product = await getProductByIdService(id);
    if (!product) {
        return res.status(HTTPSTATUS.NOT_FOUND).json({
            message: 'Product not found',
        });
    }
    await cacheService.set(cacheKey, product, 120);
    return res.status(HTTPSTATUS.OK).json({
        source: 'db',
        product,
    });
};
export const updateProductController = async (req, res) => {
    const body = productValidator.parse(req.body);
    const productId = parsePositiveInteger(req.params.id);
    if (!productId) {
        return res.status(HTTPSTATUS.BAD_REQUEST).json({
            message: 'A valid product id is required',
        });
    }
    const file = req.file;
    let imageUrl;
    let imagePublicId;
    if (file) {
        const oldProduct = await getProductByIdQuery(productId);
        if (oldProduct?.image_public_id) {
            await cloudinary.uploader.destroy(oldProduct.image_public_id);
        }
        const uploadResult = await streamUpload(file.buffer);
        imageUrl = uploadResult.secure_url;
        imagePublicId = uploadResult.public_id;
    }
    const updatedProduct = await updateProductService(productId, body.name, body.description || '', Number(body.price), Number(body.stock), imageUrl, imagePublicId);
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
export const deleteProductController = async (req, res) => {
    const productId = parsePositiveInteger(req.params.id);
    if (!productId) {
        return res.status(HTTPSTATUS.BAD_REQUEST).json({
            message: 'A valid product id is required',
        });
    }
    await deleteProductService(productId);
    await cacheService.del(CACHE_KEYS.PRODUCTS_ALL);
    await cacheService.del(CACHE_KEYS.PRODUCT_BY_ID(productId));
    return res.status(HTTPSTATUS.NO_CONTENT).send();
};
export const searchProducts = async (req, res) => {
    const query = req.query.q;
    if (!query?.trim()) {
        return res.status(HTTPSTATUS.BAD_REQUEST).json({
            success: false,
            message: 'Search query is required',
        });
    }
    const result = await ProductSearchService(query);
    return res.status(HTTPSTATUS.OK).json({
        success: true,
        source: result.source,
        products: result.data,
    });
};
//# sourceMappingURL=product.controller.js.map