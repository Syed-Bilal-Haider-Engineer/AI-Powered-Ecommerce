import { z } from 'zod';
import { OrderValidator } from './order.validator';

export const OrderValidator = z.object({
  user_id: z
    .number('User ID is required')
    .int()
    .positive(),

  total_amount: z
    .number('Total amount is required')
    .positive(),

  status: z
    .string()
    .optional(),
});

export type OrderValidator = z.infer<typeof OrderValidator>;