import { stripe } from './../config/stripe.config.js';

export const createPaymentIntent = async (amount: number, metadata: any) => {
  return await stripe.paymentIntents.create({
    amount: Math.round(amount * 100),
    currency: 'eur',
    metadata,
  });
};