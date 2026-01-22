import { z } from 'zod';

export const LoginRequestSchema = z.object({
  phone_number: z.string(),
  password: z.string(),
});

export type LoginRequest = z.infer<typeof LoginRequestSchema>;