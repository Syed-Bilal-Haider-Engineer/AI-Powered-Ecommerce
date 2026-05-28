import {
  createOrderQuery,
  createOrderItemQuery,
  getOrdersQuery,
  getOrderByIdQuery,
  getOrderItemsByOrderIdQuery,
} from '../models/order.model';

export const createOrderService = async (
  user_id: number,
  total_amount: number,
  items: any[],
  status: string = 'pending',
) => {

  const order = await createOrderQuery(
    user_id,
    total_amount,
    status,
  );

  for (const item of items) {

    await createOrderItemQuery(
      order.id,
      item.product_id,
      item.quantity,
      item.price,
    );
  }

  return order;
};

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