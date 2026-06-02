
import { api } from "../shared/lib/api/client";

export const orderServices = {
  getAllUserOrders: async (): Promise<any> => {
    const res = await api.get<any>(
      "/order/getcurrentUserOrder"
    );

    return res.data;
  }
};