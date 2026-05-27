import { z } from "zod";

export const orderItemValidator = z.object({
  order_id: z
    .number()
    .int()
    .positive(),

  product_id: z
    .number()
    .int()
    .positive(),

  quantity: z
    .number()
    .int()
    .min(1, "Quantity must be at least 1"),

  price: z
    .number()
    .positive(),
});

export type OrderItemValidator = z.infer<typeof orderItemValidator>;