// VisitEvent schemas
import { z } from 'zod';
import { LOCATION_SOURCES } from '../../common/enums';

export const CreateVisitEventRequestSchema = z.object({
  vendor_id: z.string(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  location_source: z.enum(LOCATION_SOURCES),
});

export type CreateVisitEventRequest = z.infer<typeof CreateVisitEventRequestSchema>;
export {};