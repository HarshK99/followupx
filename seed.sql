-- Initial data seed for FollowUpX database
-- Run this after pushing the Prisma schema to populate test data

-- Insert organization
INSERT INTO organizations (id, name, code, business_type, industry, phone, email, address_line1, address_line2, city, state, country, timezone, is_active, created_at)
VALUES ('org-001', 'Shree Ganesh Distributors', 'SGD-MH', 'distributor', 'FMCG', '+9122XXXXXXX', 'contact@sgd.com', 'Andheri East', '', 'Mumbai', 'MH', 'IN', 'Asia/Kolkata', true, '2026-01-01T09:15:00Z');

-- Insert users (passwords are hashed with bcrypt, salt rounds 10)
-- Password for all users: "password123"
INSERT INTO users (id, organization_id, name, phone_number, password_hash, role, is_active, created_at, last_login_at)
VALUES
  ('u-001', 'org-001', 'Ramesh Patel', '+9198XXXXXX12', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'salesperson', true, '2026-01-01T09:30:00Z', '2026-01-10T08:55:00Z'),
  ('u-002', 'org-001', 'Amit Shah', '+9198XXXXXX13', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'sales_manager', true, '2026-01-01T09:30:00Z', NULL);

-- Insert vendors
INSERT INTO vendors (id, organization_id, name, phone, gst_number, external_ref, area, city, state, latitude, longitude, is_active, created_at)
VALUES ('v-001', 'org-001', 'Sharma General Store', '+9198XXXXXX12', '27ABCDE1234F1Z5', 'GST-SGS-078', 'Andheri East', 'Mumbai', 'MH', 19.115, 72.861, true, '2026-01-02T11:10:00Z');

-- Insert vendor contacts
INSERT INTO vendor_contacts (id, vendor_id, name, phone, role, is_primary, is_active, created_at)
VALUES
  ('vc-001', 'v-001', 'Rajesh Sharma', '+9198XXXXXX12', 'owner', true, true, '2026-01-02T11:12:00Z'),
  ('vc-002', 'v-001', 'Amit', '+9197XXXXXX45', 'manager', false, true, '2026-01-05T09:30:00Z');

-- Insert visit event
INSERT INTO visit_events (id, organization_id, vendor_id, salesperson_id, latitude, longitude, location_source, created_at)
VALUES ('ve-001', 'org-001', 'v-001', 'u-001', 19.076, 72.8777, 'automatic', '2026-01-05T14:18:00Z');

-- Insert follow-up
INSERT INTO follow_ups (id, organization_id, vendor_id, visit_event_id, created_by, assigned_to, reason, follow_up_date, note, status, created_at, updated_at)
VALUES ('f-001', 'org-001', 'v-001', 've-001', 'u-001', 'u-002', 'promised_order', '2026-01-10', 'Will order 5 cartons', 'open', '2026-01-05T14:20:00Z', '2026-01-05T14:20:00Z');

-- Insert follow-up outcome
INSERT INTO follow_up_outcomes (id, follow_up_id, outcome, outcome_note, next_follow_up_date, created_at)
VALUES ('o-001', 'f-001', 'postponed', 'Asked to call next week', '2026-01-17', '2026-01-10T11:05:00Z');

-- Update follow-up status based on outcome (if needed)
UPDATE follow_ups SET status = 'open', updated_at = NOW() WHERE id = 'f-001';