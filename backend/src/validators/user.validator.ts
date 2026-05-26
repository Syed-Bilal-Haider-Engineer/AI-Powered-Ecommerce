import { z } from "zod";

export const userSignUpValidator = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters")
    .max(100),

  email: z
    .string()
    .email("Invalid email address"),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
});

export const userLoginValidator = z.object({
  email: z
    .string()
    .email("Invalid email address"),

  password: z
    .string()
    .min(6),
});

export type RegisterUserInput = z.infer<typeof userSignUpValidator>;
export type LoginUserInput = z.infer<typeof userLoginValidator>;