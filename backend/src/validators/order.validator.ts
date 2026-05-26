import { z } from "zod";

export const OrderValidator = z.object({
  user_id: z
    .number()
    .int()
    .positive(),

  total_amount: z
    .number()
    .positive(),

  status: z
    .string()
    .optional(),
});

export type CreateOrderInput = z.infer<typeof OrderValidator>;