# API Reference

Complete documentation for FollowUpX backend REST APIs.

## Authentication

All protected endpoints require JWT token in `Authorization: Bearer <token>` header.

### POST /auth/login

Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "phone_number": "+9198XXXXXX12",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "u-001",
    "name": "Ramesh Patel",
    "role": "salesperson"
  }
}
```

**Error Responses:**
- `401`: Invalid credentials

---

## Salesperson APIs

### POST /api/visit-events

Create a new visit event. Requires salesperson role.

**Request Body:**
```json
{
  "vendor_id": "v-001",
  "latitude": 19.076,
  "longitude": 72.8777,
  "location_source": "automatic"
}
```

**Response (200):**
```json
{
  "visitEvent": {
    "id": "ve-001",
    "distributor_id": "d-001",
    "vendor_id": "v-001",
    "salesperson_id": "u-001",
    "latitude": 19.076,
    "longitude": 72.8777,
    "location_source": "automatic",
    "created_at": "2026-01-22T10:00:00.000Z"
  }
}
```

**Notes:**
- `latitude` and `longitude` are optional
- `location_source` must be "automatic" or "manual"

---

### POST /api/follow-ups

Create a new follow-up task. Requires salesperson role.

**Request Body:**
```json
{
  "vendor_id": "v-001",
  "reason": "promised_order",
  "follow_up_date": "2026-01-27",
  "visit_event_id": "ve-001",
  "note": "Will order 5 cartons"
}
```

**Response (200):**
```json
{
  "followUp": {
    "id": "f-001",
    "distributor_id": "d-001",
    "vendor_id": "v-001",
    "visit_event_id": "ve-001",
    "created_by": "u-001",
    "assigned_to": "u-001",
    "reason": "promised_order",
    "follow_up_date": "2026-01-27T00:00:00.000Z",
    "note": "Will order 5 cartons",
    "status": "open",
    "created_at": "2026-01-22T10:05:00.000Z",
    "updated_at": "2026-01-22T10:05:00.000Z"
  }
}
```

**Required Fields:** `vendor_id`, `reason`, `follow_up_date`
**Optional Fields:** `visit_event_id`, `note`

---

### GET /api/vendors

Get list of active vendors for the distributor. Requires salesperson role.

**Response (200):**
```json
{
  "vendors": [
    {
      "id": "v-001",
      "distributor_id": "d-001",
      "name": "Sharma General Store",
      "phone": "98XXXXXX12",
      "is_active": true,
      "created_at": "2026-01-02T11:10:00.000Z"
    }
  ]
}
```

---

## Sales Manager APIs

### GET /api/follow-ups

Get filtered list of follow-ups. Requires sales_manager role.

**Query Parameters:**
- `filter`: `today` | `overdue` | `upcoming`

**Example:** `GET /api/follow-ups?filter=today`

**Response (200):**
```json
{
  "followUps": [
    {
      "id": "f-001",
      "distributor_id": "d-001",
      "vendor_id": "v-001",
      "visit_event_id": "ve-001",
      "created_by": "u-001",
      "assigned_to": "u-002",
      "reason": "promised_order",
      "follow_up_date": "2026-01-22T00:00:00.000Z",
      "note": "Will order 5 cartons",
      "status": "open",
      "created_at": "2026-01-22T10:05:00.000Z",
      "updated_at": "2026-01-22T10:05:00.000Z",
      "vendor": {
        "id": "v-001",
        "name": "Sharma General Store"
      },
      "creator": {
        "id": "u-001",
        "name": "Ramesh Patel"
      },
      "assignee": {
        "id": "u-002",
        "name": "Amit Shah"
      },
      "visit_event": {
        "id": "ve-001",
        "latitude": 19.076,
        "longitude": 72.8777
      }
    }
  ]
}
```

**Filter Logic:**
- `today`: follow_up_date is today
- `overdue`: follow_up_date < today and status = 'open'
- `upcoming`: follow_up_date > today

---

### POST /api/follow-ups/{id}/outcome

Add outcome to a follow-up and update its status. Requires sales_manager role.

**Request Body:**
```json
{
  "outcome": "order_placed",
  "outcome_note": "Ordered 5 cartons as promised"
}
```

**Response (200):**
```json
{
  "success": true
}
```

**Outcome Effects:**
- `order_placed`, `cancelled`, `no_response`: Status → `completed`
- `postponed`: Status remains `open`, follow_up_date updated if `next_follow_up_date` provided

---

### PATCH /api/follow-ups/{id}/reschedule

Reschedule a follow-up date. Requires sales_manager role.

**Request Body:**
```json
{
  "follow_up_date": "2026-01-29"
}
```

**Response (200):**
```json
{
  "success": true
}
```

---

## Health Check

### GET /health

Check if the server is running.

**Response (200):**
```json
{
  "status": "ok"
}
```

---

## Error Responses

All endpoints may return these error formats:

**401 Unauthorized:**
```json
{
  "error": "Unauthorized"
}
```

**403 Forbidden:**
```json
{
  "error": "Forbidden"
}
```

**404 Not Found:**
```json
{
  "error": "Not Found"
}
```

**400 Bad Request:**
```json
{
  "error": "Validation error message"
}
```

**500 Internal Server Error:**
```json
{
  "error": "Internal server error"
}
```