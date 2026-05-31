import {
  getOrdersQuery,
  getOrderByIdQuery,
  getOrderItemsByOrderIdQuery,
} from '../models/order.model.js';

export const getOrdersService = async () => {
  return getOrdersQuery();
};

export const getOrderByIdService = async (
  id: number,
) => {

  const order = await getOrderByIdQuery(id);

  if (!order) {
    return null;
  }

  const items =
    await getOrderItemsByOrderIdQuery(id);

  return {
    ...order,
    items,
  };
};