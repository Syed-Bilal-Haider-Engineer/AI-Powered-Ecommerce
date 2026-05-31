
import { createOrderQuery,createOrderItemQuery } from './../models/order.model.js';
import { createPaymentIntent } from './payment.service.js';

export const checkoutService = async (userId: number, cart: any[]) => {
  if (!cart || cart.length === 0) {
    throw new Error('Cart is empty');
  }

  const total_amount = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.qty,
    0,
  );
  console.log('cart==>',cart,'userid',userId);

  const payment = await createPaymentIntent(total_amount, {
    userId: userId?.toString(),
  });

  const order = await createOrderQuery(
    userId,
    total_amount,
    'pending',
    payment?.id,
  );

  for (const item of cart) {
    await createOrderItemQuery(
      order.id,
      item.id,
      item.qty,
      Number(item.price),
    );
  }

  return {
    order,
    clientSecret: payment.client_secret,
  };
};