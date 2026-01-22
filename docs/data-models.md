# Data Models

JSON schemas and examples for all API requests and responses.

## Authentication

### Login Request
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "phone_number": {
      "type": "string",
      "description": "User's phone number (login identifier)"
    },
    "password": {
      "type": "string",
      "description": "User's password"
    }
  },
  "required": ["phone_number", "password"]
}
```

**Example:**
```json
{
  "phone_number": "+9198XXXXXX12",
  "password": "password123"
}
```

### Login Response
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "token": {
      "type": "string",
      "description": "JWT access token"
    },
    "user": {
      "type": "object",
      "properties": {
        "id": { "type": "string" },
        "name": { "type": "string" },
        "role": {
          "type": "string",
          "enum": ["salesperson", "sales_manager"]
        }
      }
    }
  },
  "required": ["token", "user"]
}
```

**Example:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "u-001",
    "name": "Ramesh Patel",
    "role": "salesperson"
  }
}
```

## Visit Events

### Create Visit Event Request
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "vendor_id": {
      "type": "string",
      "description": "ID of the vendor being visited"
    },
    "latitude": {
      "type": "number",
      "description": "GPS latitude (optional)"
    },
    "longitude": {
      "type": "number",
      "description": "GPS longitude (optional)"
    },
    "location_source": {
      "type": "string",
      "enum": ["automatic", "manual"],
      "description": "How location was obtained"
    }
  },
  "required": ["vendor_id", "location_source"]
}
```

**Example:**
```json
{
  "vendor_id": "v-001",
  "latitude": 19.076,
  "longitude": 72.8777,
  "location_source": "automatic"
}
```

### Visit Event Response
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "visitEvent": {
      "type": "object",
      "properties": {
        "id": { "type": "string" },
        "organization_id": { "type": "string" },
        "vendor_id": { "type": "string" },
        "salesperson_id": { "type": "string" },
        "latitude": { "type": ["number", "null"] },
        "longitude": { "type": ["number", "null"] },
        "location_source": {
          "type": "string",
          "enum": ["automatic", "manual"]
        },
        "created_at": { "type": "string", "format": "date-time" }
      }
    }
  },
  "required": ["visitEvent"]
}
```

## Follow-ups

### Create Follow-up Request
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "vendor_id": {
      "type": "string",
      "description": "ID of the vendor to follow up with"
    },
    "reason": {
      "type": "string",
      "enum": [
        "promised_order",
        "price_confirmation",
        "stock_availability",
        "decision_pending",
        "payment_follow_up"
      ],
      "description": "Reason for the follow-up"
    },
    "follow_up_date": {
      "type": "string",
      "format": "date",
      "description": "Due date (YYYY-MM-DD)"
    },
    "visit_event_id": {
      "type": "string",
      "description": "Associated visit event (optional)"
    },
    "note": {
      "type": "string",
      "description": "Additional notes (optional)"
    }
  },
  "required": ["vendor_id", "reason", "follow_up_date"]
}
```

**Example:**
```json
{
  "vendor_id": "v-001",
  "reason": "promised_order",
  "follow_up_date": "2026-01-27",
  "visit_event_id": "ve-001",
  "note": "Will order 5 cartons"
}
```

### Follow-up Response
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "followUp": {
      "type": "object",
      "properties": {
        "id": { "type": "string" },
        "organization_id": { "type": "string" },
        "vendor_id": { "type": "string" },
        "visit_event_id": { "type": ["string", "null"] },
        "created_by": { "type": "string" },
        "assigned_to": { "type": "string" },
        "reason": {
          "type": "string",
          "enum": [
            "promised_order",
            "price_confirmation",
            "stock_availability",
            "decision_pending",
            "payment_follow_up"
          ]
        },
        "follow_up_date": { "type": "string", "format": "date-time" },
        "note": { "type": ["string", "null"] },
        "status": {
          "type": "string",
          "enum": ["open", "completed", "cancelled"]
        },
        "created_at": { "type": "string", "format": "date-time" },
        "updated_at": { "type": "string", "format": "date-time" }
      }
    }
  },
  "required": ["followUp"]
}
```

### Get Follow-ups Response
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "followUps": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "id": { "type": "string" },
          "organization_id": { "type": "string" },
          "vendor_id": { "type": "string" },
          "visit_event_id": { "type": ["string", "null"] },
          "created_by": { "type": "string" },
          "assigned_to": { "type": "string" },
          "reason": {
            "type": "string",
            "enum": [
              "promised_order",
              "price_confirmation",
              "stock_availability",
              "decision_pending",
              "payment_follow_up"
            ]
          },
          "follow_up_date": { "type": "string", "format": "date-time" },
          "note": { "type": ["string", "null"] },
          "status": {
            "type": "string",
            "enum": ["open", "completed", "cancelled"]
          },
          "created_at": { "type": "string", "format": "date-time" },
          "updated_at": { "type": "string", "format": "date-time" },
          "vendor": {
            "type": "object",
            "properties": {
              "id": { "type": "string" },
              "name": { "type": "string" }
            }
          },
          "creator": {
            "type": "object",
            "properties": {
              "id": { "type": "string" },
              "name": { "type": "string" }
            }
          },
          "assignee": {
            "type": "object",
            "properties": {
              "id": { "type": "string" },
              "name": { "type": "string" }
            }
          },
          "visit_event": {
            "type": ["object", "null"],
            "properties": {
              "id": { "type": "string" },
              "latitude": { "type": ["number", "null"] },
              "longitude": { "type": ["number", "null"] }
            }
          }
        }
      }
    }
  },
  "required": ["followUps"]
}
```

## Follow-up Outcomes

### Add Outcome Request
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "outcome": {
      "type": "string",
      "enum": [
        "order_placed",
        "postponed",
        "cancelled",
        "no_response"
      ],
      "description": "Result of the follow-up"
    },
    "outcome_note": {
      "type": "string",
      "description": "Additional details (optional)"
    },
    "next_follow_up_date": {
      "type": "string",
      "format": "date",
      "description": "Next follow-up date if postponed (optional)"
    }
  },
  "required": ["outcome"]
}
```

**Example:**
```json
{
  "outcome": "order_placed",
  "outcome_note": "Ordered 5 cartons as promised"
}
```

### Reschedule Follow-up Request
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "follow_up_date": {
      "type": "string",
      "format": "date",
      "description": "New follow-up date (YYYY-MM-DD)"
    }
  },
  "required": ["follow_up_date"]
}
```

**Example:**
```json
{
  "follow_up_date": "2026-01-29"
}
```

## Vendors

### Get Vendors Response
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "vendors": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "id": { "type": "string" },
          "organization_id": { "type": "string" },
          "name": { "type": "string" },
          "phone": { "type": ["string", "null"] },
          "gst_number": { "type": ["string", "null"] },
          "external_ref": { "type": ["string", "null"] },
          "area": { "type": ["string", "null"] },
          "city": { "type": ["string", "null"] },
          "state": { "type": ["string", "null"] },
          "latitude": { "type": ["number", "null"] },
          "longitude": { "type": ["number", "null"] },
          "is_active": { "type": "boolean" },
          "created_at": { "type": "string", "format": "date-time" },
          "contacts": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": { "type": "string" },
                "vendor_id": { "type": "string" },
                "name": { "type": "string" },
                "phone": { "type": ["string", "null"] },
                "role": { "type": ["string", "null"] },
                "is_primary": { "type": "boolean" },
                "is_active": { "type": "boolean" },
                "created_at": { "type": "string", "format": "date-time" }
              }
            }
          }
        }
      }
    }
  },
  "required": ["vendors"]
}
```

### Create Vendor Request
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "name": { "type": "string" },
    "phone": { "type": ["string", "null"] },
    "gst_number": { "type": ["string", "null"] },
    "external_ref": { "type": ["string", "null"] },
    "area": { "type": ["string", "null"] },
    "city": { "type": ["string", "null"] },
    "state": { "type": ["string", "null"] },
    "latitude": { "type": ["number", "null"] },
    "longitude": { "type": ["number", "null"] }
  },
  "required": ["name"]
}
```

### Create Vendor Contact Request
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "name": { "type": "string" },
    "phone": { "type": ["string", "null"] },
    "role": { "type": ["string", "null"] },
    "is_primary": { "type": "boolean" }
  },
  "required": ["name"]
}
```

### Update Vendor Contact Request
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "name": { "type": "string" },
    "phone": { "type": ["string", "null"] },
    "role": { "type": ["string", "null"] },
    "is_primary": { "type": "boolean" },
    "is_active": { "type": "boolean" }
  }
}
```

## Common Response Types

### Success Response
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "success": { "type": "boolean", "enum": [true] }
  },
  "required": ["success"]
}
```

### Error Response
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "error": { "type": "string" }
  },
  "required": ["error"]
}
```

### Health Check Response
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "status": { "type": "string", "enum": ["ok"] }
  },
  "required": ["status"]
}
```