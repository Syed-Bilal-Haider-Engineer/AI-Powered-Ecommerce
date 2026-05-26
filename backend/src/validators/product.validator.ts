import { z } from "zod";

export const productValidator = z.object({
  name: z
    .string()
    .min(2, "Product name is required")
    .max(200),

  description: z
    .string()
    .optional(),

  price: z
    .number()
    .positive("Price must be greater than 0"),

  stock: z
    .number()
    .int()
    .min(0, "Stock cannot be negative"),
});

export type CreateProductInput = z.infer<typeof productValidator>;