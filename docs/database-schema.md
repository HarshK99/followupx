# Database Schema

Complete database schema documentation for FollowUpX.

## Overview

The database uses PostgreSQL with the following main entities:
- Organizations (distributors)
- Users (employees with roles)
- Vendors (customers)
- Visit Events (GPS-tracked visits)
- Follow-ups (tasks)
- Follow-up Outcomes (results)

## Tables

### organizations

Represents organizations (distributors, wholesalers, etc.).

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String | PK, CUID | Unique identifier |
| name | String | NOT NULL | Organization name |
| code | String | UNIQUE, NOT NULL | Organization code |
| business_type | String | NOT NULL | Type of business (distributor, wholesaler, etc.) |
| industry | String | NOT NULL | Industry (FMCG, retail, etc.) |
| phone | String | NULL | Contact phone number |
| email | String | NULL | Contact email |
| address_line1 | String | NULL | Address line 1 |
| address_line2 | String | NULL | Address line 2 |
| city | String | NULL | City |
| state | String | NULL | State/Province |
| country | String | NULL | Country code |
| timezone | String | DEFAULT 'UTC' | Timezone |
| is_active | Boolean | DEFAULT true | Active status |
| created_at | DateTime | DEFAULT now() | Creation timestamp |

**Relationships:**
- One-to-many: users, vendors, visit_events, follow_ups

---

### users

Represents employees of organizations.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String | PK, CUID | Unique identifier |
| organization_id | String | FK → organizations.id | Parent organization |
| name | String | NOT NULL | User full name |
| phone_number | String | UNIQUE, NOT NULL | Phone number (login identifier) |
| password_hash | String | NOT NULL | Hashed password |
| role | UserRole | NOT NULL | salesperson \| sales_manager |
| is_active | Boolean | DEFAULT true | Active status |
| created_at | DateTime | DEFAULT now() | Creation timestamp |
| last_login_at | DateTime | NULL | Last login timestamp |

**Relationships:**
- Many-to-one: organization
- One-to-many: visit_events (as salesperson), follow_ups (created_by), follow_ups (assigned_to)

---

### vendors

Represents customer/vendor locations.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String | PK, CUID | Unique identifier |
| organization_id | String | FK → organizations.id | Parent organization |
| name | String | NOT NULL | Vendor business name |
| phone | String | NULL | Primary contact phone number |
| gst_number | String | NULL | GST registration number |
| external_ref | String | NULL | External reference identifier |
| area | String | NULL | Area/neighborhood |
| city | String | NULL | City |
| state | String | NULL | State/Province |
| latitude | Float | NULL | GPS latitude |
| longitude | Float | NULL | GPS longitude |
| is_active | Boolean | DEFAULT true | Active status |
| created_at | DateTime | DEFAULT now() | Creation timestamp |

**Relationships:**
- Many-to-one: organization
- One-to-many: visit_events, follow_ups, vendor_contacts

---

### vendor_contacts

Represents contact persons associated with vendors.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String | PK, CUID | Unique identifier |
| vendor_id | String | FK → vendors.id | Parent vendor |
| name | String | NOT NULL | Contact person's name |
| phone | String | NULL | Contact phone number |
| role | String | NULL | Contact's role (owner, manager, etc.) |
| is_primary | Boolean | DEFAULT false | Whether this is the primary contact |
| is_active | Boolean | DEFAULT true | Active status |
| created_at | DateTime | DEFAULT now() | Creation timestamp |

**Relationships:**
- Many-to-one: vendor

---

### visit_events

Represents GPS-tracked visits to vendors.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String | PK, CUID | Unique identifier |
| organization_id | String | FK → organizations.id | Parent organization |
| vendor_id | String | FK → vendors.id | Visited vendor |
| salesperson_id | String | FK → users.id | Visiting salesperson |
| latitude | Float | NULL | GPS latitude |
| longitude | Float | NULL | GPS longitude |
| location_source | LocationSource | NOT NULL | automatic \| manual |
| created_at | DateTime | DEFAULT now() | Visit timestamp |

**Relationships:**
- Many-to-one: distributor, vendor, salesperson (user)
- One-to-many: follow_ups

---

### follow_ups

Represents follow-up tasks.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String | PK, CUID | Unique identifier |
| organization_id | String | FK → organizations.id | Parent organization |
| vendor_id | String | FK → vendors.id | Target vendor |
| visit_event_id | String | FK → visit_events.id, NULL | Associated visit |
| created_by | String | FK → users.id | Task creator |
| assigned_to | String | FK → users.id | Task assignee |
| reason | FollowUpReason | NOT NULL | Task reason |
| follow_up_date | Date | NOT NULL | Due date |
| note | String | NULL | Additional notes |
| status | FollowUpStatus | DEFAULT open | open \| completed \| cancelled |
| created_at | DateTime | DEFAULT now() | Creation timestamp |
| updated_at | DateTime | DEFAULT now(), UPDATED_AT | Last modification |

**Relationships:**
- Many-to-one: organization, vendor, visit_event, creator (user), assignee (user)
- One-to-many: follow_up_outcomes

---

### follow_up_outcomes

Represents results of follow-up tasks.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String | PK, CUID | Unique identifier |
| follow_up_id | String | FK → follow_ups.id | Parent follow-up |
| outcome | FollowUpOutcome | NOT NULL | Result type |
| outcome_note | String | NULL | Additional details |
| next_follow_up_date | Date | NULL | Next action date |
| created_at | DateTime | DEFAULT now() | Outcome timestamp |

**Relationships:**
- Many-to-one: follow_up

## Enums

### UserRole
- `salesperson`
- `sales_manager`

### FollowUpReason
- `promised_order`
- `price_confirmation`
- `stock_availability`
- `decision_pending`
- `payment_follow_up`

### FollowUpStatus
- `open`
- `completed`
- `cancelled`

### FollowUpOutcome
- `order_placed`
- `postponed`
- `cancelled`
- `no_response`

### LocationSource
- `automatic`
- `manual`

## Indexes

The following indexes are automatically created by Prisma:
- Primary keys on all `id` columns
- Foreign key indexes on all relationship columns
- Unique constraints where applicable

## Constraints

- All foreign keys have CASCADE delete behavior
- `visit_event_id` in follow_ups has SET NULL on delete
- All timestamps use UTC with microsecond precision
- Passwords are stored as bcrypt hashes
- Distributor isolation ensures data security

## Sample Data

See `../seed.sql` for example data that populates all tables with realistic test scenarios.