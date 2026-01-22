// Vendor schemas
import { z } from 'zod';

export const CreateVendorRequestSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  phone: z.string().optional(),
  gst_number: z.string().optional(),
  external_ref: z.string().optional(),
  area: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
});

export type CreateVendorRequest = z.infer<typeof CreateVendorRequestSchema>;