import {
  createProductQuery,
  getAllProductsQuery,
  getProductByIdQuery,
  updateProductQuery,
  deleteProductQuery,
} from "../models/product.model";

export const createProductService = async (
  name: string,
  description: string,
  price: number,
  stock: number
) => {

  return createProductQuery(
    name,
    description,
    price,
    stock
  );
};

export const getAllProductsService = async () => {
  return getAllProductsQuery();
};

export const getProductByIdService = async (
  id: number
) => {

  return getProductByIdQuery(id);
};

export const updateProductService = async (
  id: number,
  name: string,
  description: string,
  price: number,
  stock: number
) => {

  return updateProductQuery(
    id,
    name,
    description,
    price,
    stock
  );
};

export const deleteProductService = async (
  id: number
) => {

  return deleteProductQuery(id);
};