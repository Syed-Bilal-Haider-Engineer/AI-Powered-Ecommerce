import { z } from 'zod';
export const productValidator = z.object({
    name: z
        .string('Product name is required')
        .min(2, 'Product name must be at least 2 characters')
        .max(200),
    description: z
        .string('Product description is required')
        .optional(),
    price: z.coerce
        .number()
        .positive('Price must be greater than 0'),
    stock: z.coerce
        .number()
        .int()
        .min(0, 'Stock cannot be negative'),
});
//# sourceMappingURL=product.validator.js.map