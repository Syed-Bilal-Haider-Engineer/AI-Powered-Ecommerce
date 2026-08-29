import { stripe } from './../config/stripe.config.js';
export const createPaymentIntent = async (amount, metadata) => {
    return await stripe.paymentIntents.create({
        amount: Math.round(amount * 100),
        currency: 'eur',
        metadata,
    });
};
//# sourceMappingURL=payment.service.js.map