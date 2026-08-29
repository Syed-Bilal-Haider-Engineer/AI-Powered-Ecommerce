import { z } from 'zod';
export const orderItemValidator = z.object({
    order_id: z
        .number('Order ID is required')
        .int()
        .positive('Order ID must be a positive integer'),
    product_id: z
        .number('Product ID is required')
        .int()
        .positive('Product ID must be a positive integer'),
    quantity: z
        .number('Quantity is required')
        .int()
        .min(1, 'Quantity must be at least 1'),
    price: z
        .number('Price is required')
        .positive('Price must be greater than 0'),
});
//# sourceMappingURL=orderItems.validator.js.map