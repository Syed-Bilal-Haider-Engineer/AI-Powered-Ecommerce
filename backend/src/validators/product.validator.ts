import { z } from "zod";

export const productValidator = z.object({
  name: z
    .string("Product name is required")
    .min(2, "Product name must be at least 2 characters")
    .max(200),

  description: z
    .string("Product description is required")
    .optional(),

  price: z
    .number("Price is required")
    .positive("Price must be greater than 0"),

  stock: z
    .number("Stock is required")
    .int()
    .min(0, "Stock cannot be negative"),
});

export type CreateProductInput = z.infer<typeof productValidator>;