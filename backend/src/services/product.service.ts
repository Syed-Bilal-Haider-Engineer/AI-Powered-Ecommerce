import { productSearchModel } from './../models/product-search.model.js';
import {
  createProductQuery,
  getAllProductsQuery,
  getProductByIdQuery,
  updateProductQuery,
  deleteProductQuery,
} from '../models/product.model.js';

export const createProductService = async (
  name: string,
  description: string,
  price: number,
  stock: number,
  image_url: string,
  image_public_id: string,
) => {

  return createProductQuery(
    name,
    description,
    price,
    stock,
    image_url,
    image_public_id,
  );
};

export const getAllProductsService = async () => {
  return getAllProductsQuery();
};

export const getProductByIdService = async (
  id: any,
) => {

  return getProductByIdQuery(id);
};

export const updateProductService = async (
  id: number,
  name: string,
  description: string,
  price: number,
  stock: number,
  image_url?: string,
  image_public_id?: string,
) => {
  return updateProductQuery(
    id,
    name,
    description,
    price,
    stock,
    image_url,
    image_public_id,
  );
};

export const deleteProductService = async (
  id: number,
) => {

  return deleteProductQuery(id);
};

export const searchProductsService = async (query: string) => {

  return productSearchModel(query);

};