import { z } from 'zod';
import { BadRequestException } from '../utils/app-error.js';

export const chatRequestSchema = z.object({
  message: z.string().trim().min(1, 'Message is required').max(2000, 'Message is too long'),
  sessionId: z.string().uuid('Conversation id is invalid').optional(),
  cart: z
    .array(
      z.object({
        id: z.union([z.string().trim().min(1), z.number().int().positive()]),
        qty: z.number().int().positive().max(99),
      }),
    )
    .max(30)
    .optional(),
});

export const decisionRequestSchema = z.object({
  sessionId: z.string().uuid('Conversation id is invalid'),
  decision: z.enum(['approve', 'reject']),
});

export const sessionParamsSchema = z.object({
  sessionId: z.string().uuid('Conversation id is invalid'),
});

export const actionParamsSchema = z.object({
  actionId: z.string().uuid('Cart action id is invalid'),
});

export const parseInput = <T>(schema: z.ZodType<T>, value: unknown): T => {
  const parsed = schema.safeParse(value);
  if (!parsed.success) {
    throw new BadRequestException(parsed.error.issues[0]?.message ?? 'Invalid request');
  }

  return parsed.data;
};
