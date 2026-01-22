import { z } from 'zod';

export const CreateVendorContactRequestSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  phone: z.string().optional(),
  role: z.string().optional(),
  is_primary: z.boolean().optional(),
});

export const UpdateVendorContactRequestSchema = z.object({
  name: z.string().min(1, 'Name is required').optional(),
  phone: z.string().optional(),
  role: z.string().optional(),
  is_primary: z.boolean().optional(),
  is_active: z.boolean().optional(),
});

export type CreateVendorContactRequest = z.infer<typeof CreateVendorContactRequestSchema>;
export type UpdateVendorContactRequest = z.infer<typeof UpdateVendorContactRequestSchema>;