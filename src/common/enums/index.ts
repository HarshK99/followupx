export const USER_ROLES = ['salesperson', 'sales_manager'] as const;

export const FOLLOW_UP_REASONS = [
  'promised_order',
  'price_confirmation',
  'stock_availability',
  'decision_pending',
  'payment_follow_up'
] as const;

export const FOLLOW_UP_STATUSES = ['open', 'completed', 'cancelled'] as const;

export const FOLLOW_UP_OUTCOMES = ['order_placed', 'postponed', 'cancelled', 'no_response'] as const;

export const LOCATION_SOURCES = ['automatic', 'manual'] as const;

export type UserRole = typeof USER_ROLES[number];
export type FollowUpReason = typeof FOLLOW_UP_REASONS[number];
export type FollowUpStatus = typeof FOLLOW_UP_STATUSES[number];
export type FollowUpOutcome = typeof FOLLOW_UP_OUTCOMES[number];
export type LocationSource = typeof LOCATION_SOURCES[number];