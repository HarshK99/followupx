# Database Schema

Complete database schema documentation for FollowUpX.

## Overview

The database uses PostgreSQL with the following main entities:
- Distributors (organizations)
- Users (employees with roles)
- Vendors (customers)
- Visit Events (GPS-tracked visits)
- Follow-ups (tasks)
- Follow-up Outcomes (results)

## Tables

### distributors

Represents distributor organizations.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String | PK, CUID | Unique identifier |
| name | String | NOT NULL | Distributor name |
| is_active | Boolean | DEFAULT true | Active status |
| created_at | DateTime | DEFAULT now() | Creation timestamp |

**Relationships:**
- One-to-many: users, vendors, visit_events, follow_ups

---

### users

Represents employees of distributors.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String | PK, CUID | Unique identifier |
| distributor_id | String | FK → distributors.id | Parent distributor |
| name | String | NOT NULL | User full name |
| password | String | NOT NULL | Hashed password |
| role | UserRole | NOT NULL | salesperson \| sales_manager |
| is_active | Boolean | DEFAULT true | Active status |
| created_at | DateTime | DEFAULT now() | Creation timestamp |

**Relationships:**
- Many-to-one: distributor
- One-to-many: visit_events (as salesperson), follow_ups (created_by), follow_ups (assigned_to)

---

### vendors

Represents customer/vendor locations.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String | PK, CUID | Unique identifier |
| distributor_id | String | FK → distributors.id | Parent distributor |
| name | String | NOT NULL | Vendor business name |
| phone | String | NOT NULL | Contact phone number |
| is_active | Boolean | DEFAULT true | Active status |
| created_at | DateTime | DEFAULT now() | Creation timestamp |

**Relationships:**
- Many-to-one: distributor
- One-to-many: visit_events, follow_ups

---

### visit_events

Represents GPS-tracked visits to vendors.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | String | PK, CUID | Unique identifier |
| distributor_id | String | FK → distributors.id | Parent distributor |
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
| distributor_id | String | FK → distributors.id | Parent distributor |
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
- Many-to-one: distributor, vendor, visit_event, creator (user), assignee (user)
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