-- Initial data seed for FollowUpX database
-- Run this after pushing the Prisma schema to populate test data

-- Insert distributor
INSERT INTO distributors (id, name, is_active, created_at)
VALUES ('d-001', 'Shree Ganesh Distributors', true, '2026-01-01T09:15:00Z');

-- Insert users (passwords are hashed with bcrypt, salt rounds 10)
-- Password for all users: "password123"
INSERT INTO users (id, distributor_id, name, password, role, is_active, created_at)
VALUES
  ('u-001', 'd-001', 'Ramesh Patel', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'salesperson', true, '2026-01-01T09:30:00Z'),
  ('u-002', 'd-001', 'Amit Shah', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'sales_manager', true, '2026-01-01T09:30:00Z');

-- Insert vendors
INSERT INTO vendors (id, distributor_id, name, phone, is_active, created_at)
VALUES ('v-001', 'd-001', 'Sharma General Store', '98XXXXXX12', true, '2026-01-02T11:10:00Z');

-- Insert visit event
INSERT INTO visit_events (id, distributor_id, vendor_id, salesperson_id, latitude, longitude, location_source, created_at)
VALUES ('ve-001', 'd-001', 'v-001', 'u-001', 19.076, 72.8777, 'automatic', '2026-01-05T14:18:00Z');

-- Insert follow-up
INSERT INTO follow_ups (id, distributor_id, vendor_id, visit_event_id, created_by, assigned_to, reason, follow_up_date, note, status, created_at, updated_at)
VALUES ('f-001', 'd-001', 'v-001', 've-001', 'u-001', 'u-002', 'promised_order', '2026-01-10', 'Will order 5 cartons', 'open', '2026-01-05T14:20:00Z', '2026-01-05T14:20:00Z');

-- Insert follow-up outcome
INSERT INTO follow_up_outcomes (id, follow_up_id, outcome, outcome_note, next_follow_up_date, created_at)
VALUES ('o-001', 'f-001', 'postponed', 'Asked to call next week', '2026-01-17', '2026-01-10T11:05:00Z');

-- Update follow-up status based on outcome (if needed)
UPDATE follow_ups SET status = 'open', updated_at = NOW() WHERE id = 'f-001';