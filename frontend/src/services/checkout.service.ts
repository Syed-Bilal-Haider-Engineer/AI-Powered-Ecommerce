
import { api } from './../shared/lib/api/client';
export const checkoutService = {
  createPaymentIntent: (data: any) => {
    return api.post("/order/createOrder", data).then((res) => res.data);
  }
};