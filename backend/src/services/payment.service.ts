import { stripe } from '../config/stripe.config';

export const createPaymentIntent = async (amount: number) => {
  return await stripe.paymentIntents.create({
    amount: Math.round(amount * 100), // cents
    currency: 'usd',
    automatic_payment_methods: {
      enabled: true,
    },
  });
};