import { useMutation } from "@tanstack/react-query";
import { checkoutService } from '@/src/services/checkout.service';


export const useCreatePaymentIntent = () => {
  return useMutation({
    mutationFn: (cart: any) =>
      checkoutService.createPaymentIntent(cart),
  });
};