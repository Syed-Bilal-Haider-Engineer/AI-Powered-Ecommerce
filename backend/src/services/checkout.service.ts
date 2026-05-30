import { createPaymentIntent } from "./payment.service";
import { createOrderQuery,createOrderItemQuery } from './../models/order.model';

export const checkoutService = async (userId: number, cart: any[]) => {
  if (!cart || cart.length === 0) {
    throw new Error("Cart is empty");
  }

  const total_amount = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.qty,
    0
  );
  console.log("cart==>",cart,"userid",userId)

  const payment = await createPaymentIntent(total_amount, {
    userId: userId?.toString(),
  });
console.log("payment ==>",payment);
  const order = await createOrderQuery(
    userId,
    total_amount,
    "pending",
    payment?.id
  );

  for (const item of cart) {
    await createOrderItemQuery(
      order.id,
      item.id,
      item.qty,
      Number(item.price)
    );
  }

  return {
    order,
    clientSecret: payment.client_secret,
  };
};