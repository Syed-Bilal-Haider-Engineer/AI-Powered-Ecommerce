import { z } from 'zod';

export const userSignUpValidator = z.object({
  name: z
    .string('Name is required')
    .min(3, 'Name must be at least 3 characters')
    .max(100),

  email: z
    .string('Email is required')
    .email('Invalid email address'),

  password: z
    .string('Password is required')
    .min(6, 'Password must be at least 6 characters'),
   role: z.enum(['user', 'admin']).default('user'),
});

export const userLoginValidator = z.object({
  email: z
    .string('Email is required')
    .email('Invalid email address'),

  password: z
    .string('Password is required')
    .min(6, 'Password must be at least 6 characters'),
});

export type RegisterUserInput = z.infer<typeof userSignUpValidator>;
export type LoginUserInput = z.infer<typeof userLoginValidator>;