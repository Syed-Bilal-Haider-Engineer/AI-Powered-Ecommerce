import { api } from './../shared/lib/api/client';

export const checkoutService = {
  createPaymentIntent: (data: any) => {
    return api.post('/orders', data).then((res) => res.data);
  },
};
