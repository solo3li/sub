# Data Model: UUID-Based Subdomains

## Entities

### User (Tenant)
Updated to store UUID subdomains.

| Field | Type | Description |
|-------|------|-------------|
| `subdomain` | UUID (String) | Unique identifier for the tenant's workspace. Generated automatically. |

## Validation Rules
- `subdomain` must be a valid Version 4 UUID string.
- `subdomain` must be unique.
