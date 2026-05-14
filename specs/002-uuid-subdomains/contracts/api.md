# API Contract: UUID-Based Subdomains

## Authentication

### POST `/api/auth/register/`
Register a new user. Subdomain is now generated automatically on the server.

**Request (Updated):**
```json
{
  "username": "bob",
  "email": "bob@example.com",
  "password": "securepassword"
}
```

**Response (201 Created):**
```json
{
  "id": "uuid",
  "subdomain": "550e8400-e29b-41d4-a716-446655440000",
  "redirect_url": "http://550e8400-e29b-41d4-a716-446655440000.lvh.me:3000/login"
}
```
