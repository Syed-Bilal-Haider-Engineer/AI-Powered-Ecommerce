import { z } from 'zod';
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
//# sourceMappingURL=order.validator.js.map