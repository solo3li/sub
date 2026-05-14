# Data Model: Multi-Tenant Todo App

## Entities

### User (Tenant)
Represents a registered user and their dedicated workspace.

| Field | Type | Description |
|-------|------|-------------|
| `id` | UUID | Primary key |
| `username` | String | Unique username |
| `email` | String | Unique email address |
| `password` | String | Hashed password |
| `subdomain` | String | Unique alphanumeric (3-20 chars) |
| `created_at` | DateTime | Account creation timestamp |

### TodoItem
Represents a single task belonging to a specific user.

| Field | Type | Description |
|-------|------|-------------|
| `id` | UUID | Primary key |
| `user` | FK(User) | Owner of the task (Tenant Isolation) |
| `title` | String | Task description |
| `status` | Boolean | Completion status (default: false) |
| `due_date` | DateTime | Optional due date |
| `priority` | Enum | LOW, MEDIUM, HIGH |
| `category` | String | Optional category or tag |
| `created_at` | DateTime | Task creation timestamp |
| `updated_at` | DateTime | Last modification timestamp |

## Relationships
- A `User` has many `TodoItems`.
- A `TodoItem` belongs to exactly one `User`.

## Validation Rules
- Subdomain MUST be 3-20 characters, alphanumeric only.
- Users can only access `TodoItems` where `user_id` matches their own `id`.
- Subdomains must be unique across the entire system.
