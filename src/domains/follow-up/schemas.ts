// FollowUp schemas
import { z } from 'zod';
import { FOLLOW_UP_REASONS, FOLLOW_UP_OUTCOMES } from '../../common/enums';

export const CreateFollowUpRequestSchema = z.object({
  vendor_id: z.string(),
  reason: z.enum(FOLLOW_UP_REASONS),
  follow_up_date: z.string(), // ISO date string
  visit_event_id: z.string().optional(),
  note: z.string().optional(),
});

export const GetFollowUpsQuerySchema = z.object({
  filter: z.enum(['today', 'overdue', 'upcoming']).optional(),
});

export const AddOutcomeRequestSchema = z.object({
  outcome: z.enum(FOLLOW_UP_OUTCOMES),
  outcome_note: z.string().optional(),
  next_follow_up_date: z.string().optional(), // ISO date string
});

export const RescheduleFollowUpRequestSchema = z.object({
  follow_up_date: z.string(), // ISO date string
});

export type CreateFollowUpRequest = z.infer<typeof CreateFollowUpRequestSchema>;
export type GetFollowUpsQuery = z.infer<typeof GetFollowUpsQuerySchema>;
export type AddOutcomeRequest = z.infer<typeof AddOutcomeRequestSchema>;
export type RescheduleFollowUpRequest = z.infer<typeof RescheduleFollowUpRequestSchema>;
export {};