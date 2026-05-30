import { stripe } from './../config/stripe.config';

export const createPaymentIntent = async (amount: number, metadata: any) => {
 return await stripe.paymentIntents.create({
    amount: Math.round(amount * 100),
    currency: "eur",
    metadata,
  });
};