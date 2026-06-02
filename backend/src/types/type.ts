import { Request } from "express";

export interface AuthenticatedRequest extends Request {
  user?: {
    userId: string;
    role?: string;
  };
}

export interface OrderItem {
  user_id: number;
  total_amount: number;
  status?: "pending" | "paid" | "failed" | "cancelled";
}

 export type UserOrderItem = {
    order_item_id: number;
    product_id: number;
    name: string;
    description: string;
    quantity: number;
    price: number;
        image_url:string;
  };

  export type Order = {
    order_id: number;
    total_amount: number;
    status: string;
    created_at: string;
    items: UserOrderItem[]
  };