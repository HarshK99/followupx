import { z } from 'zod';

export const LoginRequestSchema = z.object({
  name: z.string(),
  password: z.string(),
});

export type LoginRequest = z.infer<typeof LoginRequestSchema>;