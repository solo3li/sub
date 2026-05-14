# API Contract: Multi-Tenant Todo App

The backend exposes a RESTful API. Tenant context is derived from the `Host` header (subdomain).

## Authentication

### POST `/api/auth/register/`
Register a new user and subdomain.

**Request:**
```json
{
  "username": "alice",
  "email": "alice@example.com",
  "password": "securepassword",
  "subdomain": "alice"
}
```

**Response (201 Created):**
```json
{
  "id": "uuid",
  "subdomain": "alice",
  "redirect_url": "http://alice.todoapp.test/login"
}
```

### POST `/api/auth/login/`
Global login on the main site.

**Response:** Sets a secure session cookie scoped to `.todoapp.test`.

---

## Todo Management
*Requires authentication. Request must be made to the correct subdomain.*

### GET `/api/todos/`
List tasks for the current tenant.

**Response (200 OK):**
```json
[
  {
    "id": "uuid",
    "title": "Buy milk",
    "status": false,
    "due_date": "2026-05-20",
    "priority": "MEDIUM"
  }
]
```

### POST `/api/todos/`
Create a new task.

### PATCH `/api/todos/{id}/`
Update task status or details.

### DELETE `/api/todos/{id}/`
Remove a task.
