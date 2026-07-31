import { orderServices } from '@/src/services/order.services';
import { useQuery } from '@tanstack/react-query';

export const useOrders = () => {
  return useQuery({
    queryKey: ['orders'],
    queryFn: orderServices.getAllUserOrders,
    select: (data: any) => data.orders || data.order || [],
  });
};
