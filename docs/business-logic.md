# Business Logic

Core business rules and workflows for the FollowUpX system.

## Authentication & Authorization

### User Authentication
- Users authenticate with `name` and `password`
- Passwords are hashed using bcrypt (salt rounds: 10)
- JWT tokens expire after 1 hour
- Tokens include: `id`, `distributorId`, `role`

### Role-Based Access Control
- **Salesperson**: Can create visit events and follow-ups, view vendors
- **Sales Manager**: Can view follow-ups, add outcomes, reschedule tasks
- All operations are scoped to the user's distributor

### Distributor Isolation
- Users can only access data from their own distributor
- Foreign keys enforce referential integrity
- No cross-distributor data leakage

## Visit Events

### Creation Rules
- Only salespersons can create visit events
- Must specify `vendor_id` (required)
- GPS coordinates (`latitude`, `longitude`) are optional
- `location_source` must be either "automatic" or "manual"
- Location data never blocks creation (graceful degradation)

### Business Purpose
- Track salesperson visits to vendors
- Associate follow-ups with specific visits
- Enable future route optimization and analytics

## Follow-ups

### Creation Rules
- Only salespersons can create follow-ups
- Required fields: `vendor_id`, `reason`, `follow_up_date`
- Optional fields: `visit_event_id`, `note`
- Initially assigned to creator, can be reassigned later
- Status defaults to "open"

### Status Management
- **Open**: Task is pending completion
- **Completed**: Task has been resolved
- **Cancelled**: Task is no longer needed

### Assignment Logic
- Created by salesperson, assigned to salesperson by default
- Sales managers can reassign tasks
- Assignment affects who can modify the task

## Follow-up Outcomes

### Outcome Types
- **order_placed**: Customer placed an order
- **postponed**: Customer asked to follow up later
- **cancelled**: Customer cancelled the requirement
- **no_response**: No response from customer

### Status Transitions
```
Open Follow-up
├── Add "order_placed" → Completed
├── Add "cancelled" → Completed
├── Add "no_response" → Completed
└── Add "postponed" → Open (with new date)
```

### Postponement Logic
- When outcome is "postponed":
  - Follow-up remains open
  - If `next_follow_up_date` provided, updates `follow_up_date`
  - Creates audit trail of postponements

## Filtering Logic

### Follow-up Filters (Sales Manager)

#### Today Filter
```sql
WHERE follow_up_date >= '2026-01-22 00:00:00'
  AND follow_up_date < '2026-01-23 00:00:00'
  AND status = 'open'
```

#### Overdue Filter
```sql
WHERE follow_up_date < '2026-01-22 00:00:00'
  AND status = 'open'
```

#### Upcoming Filter
```sql
WHERE follow_up_date > '2026-01-22 00:00:00'
```

### Server-Side Date Logic
- All date comparisons use server time (UTC)
- Dates are stored as DATE type (no time component)
- Comparisons are inclusive of the start date, exclusive of end date

## Data Integrity Rules

### Transaction Safety
- Outcome creation and status updates happen in transactions
- Prevents partial updates in case of failures
- Maintains data consistency

### Soft Deletes
- No hard deletes allowed
- Use `is_active` flags for logical deletion
- Preserves audit trail and referential integrity

### Audit Trail
- All changes are timestamped
- `created_at` for creation time
- `updated_at` for last modification
- Outcome history preserved in separate table

## Validation Rules

### Input Validation
- All inputs validated using Zod schemas
- Type checking at runtime
- Clear error messages for invalid data

### Business Validation
- Users can only access their distributor's data
- Salespersons cannot close follow-ups
- Only sales managers can add outcomes
- Follow-up dates cannot be in the past (creation only)

## Error Handling

### HTTP Status Codes
- `200`: Success
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (invalid/missing token)
- `403`: Forbidden (insufficient permissions)
- `404`: Not Found
- `500`: Internal Server Error

### Error Response Format
```json
{
  "error": "Human-readable error message"
}
```

### Logging
- All errors logged with context
- Sensitive data (passwords, tokens) never logged
- Request IDs for tracing

## Performance Considerations

### Database Optimization
- Foreign key indexes automatically created
- Queries scoped by distributor_id
- Efficient filtering with database indexes

### API Design
- Pagination ready (not implemented yet)
- Consistent response formats
- Minimal data transfer

## Future Extensions

### Planned Features
- Bulk operations
- Follow-up templates
- Automated reminders
- Analytics and reporting
- Mobile app integration

### Scalability
- Database sharding by distributor
- Read replicas for analytics
- Caching layer for frequent queries