import { createOrderQuery, createOrderItemQuery } from './../models/order.model.js';
import { getProductByIdQuery } from '../models/product.model.js';
import { createPaymentIntent } from './payment.service.js';
import { BadRequestException } from '../utils/app-error.js';

type CartInputItem = {
  id: string | number;
  qty: number;
};

type ProductWithQuantity = {
  product: any;
  quantity: number;
};

export const checkoutService = async (userId: number, cart: CartInputItem[]) => {
  if (!Array.isArray(cart) || cart.length === 0) {
    throw new BadRequestException('Cart is empty');
  }

  const normalizedItems = cart.map((item) => ({
    productId: Number(item.id),
    quantity: Number(item.qty),
  }));

  for (const item of normalizedItems) {
    if (!Number.isInteger(item.productId) || item.productId <= 0) {
      throw new BadRequestException('Invalid product in cart');
    }

    if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
      throw new BadRequestException('Invalid quantity in cart');
    }
  }

  const productsWithQuantities: ProductWithQuantity[] = [];

  for (const item of normalizedItems) {
    const product = await getProductByIdQuery(item.productId);

    if (!product) {
      throw new BadRequestException(`Product ${item.productId} was not found`);
    }

    if (Number(product.stock) < item.quantity) {
      throw new BadRequestException(`${product.name} does not have enough stock`);
    }

    productsWithQuantities.push({ product, quantity: item.quantity });
  }

  const totalAmount = productsWithQuantities.reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity,
    0,
  );

  const payment = await createPaymentIntent(totalAmount, {
    userId: userId.toString(),
  });

  const order = await createOrderQuery(userId, totalAmount, 'pending', payment?.id);

  for (const item of productsWithQuantities) {
    await createOrderItemQuery(
      order.id,
      Number(item.product.id),
      item.quantity,
      Number(item.product.price),
    );
  }

  return {
    order,
    clientSecret: payment.client_secret,
  };
};
