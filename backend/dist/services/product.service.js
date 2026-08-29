import { productSearchModel } from './../models/product-search.model.js';
import { createProductQuery, getAllProductsQuery, getProductByIdQuery, updateProductQuery, deleteProductQuery, } from '../models/product.model.js';
export const createProductService = async (name, description, price, stock, image_url, image_public_id) => {
    return createProductQuery(name, description, price, stock, image_url, image_public_id);
};
export const getAllProductsService = async () => {
    return getAllProductsQuery();
};
export const getProductByIdService = async (id) => {
    return getProductByIdQuery(id);
};
export const updateProductService = async (id, name, description, price, stock, image_url, image_public_id) => {
    return updateProductQuery(id, name, description, price, stock, image_url, image_public_id);
};
export const deleteProductService = async (id) => {
    return deleteProductQuery(id);
};
export const searchProductsService = async (query) => {
    return productSearchModel(query);
};
//# sourceMappingURL=product.service.js.map