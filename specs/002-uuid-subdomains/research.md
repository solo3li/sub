# Research: UUID-Based Subdomains

## Unknowns & Investigations

### 1. UUID v4 Generation (Django & Next.js)
**Decision**: Use Python's built-in `uuid.uuid4()` in Django and `crypto.randomUUID()` or a standard UUID library in Next.js (though generation should primarily happen server-side).
**Rationale**: These are standard, reliable methods for generating Version 4 UUIDs.
**Alternatives Considered**: Custom random strings (rejected due to higher collision risk and lack of standardization).

### 2. Django Migration for Existing Users
**Decision**: Use a custom Django data migration script.
**Rationale**: This is the standard way to update existing records in Django. The migration will iterate through all `User` records and assign a new `uuid4()` to the `subdomain` field.
**Alternatives Considered**: Manual database updates (too risky and not reproducible).

### 3. Next.js Middleware and Routing
**Decision**: The existing Next.js middleware using `host.split('.')[0]` should work with UUIDs as well, as they are alphanumeric (with hyphens).
**Rationale**: The `Host` header will contain the UUID (e.g., `550e8400-e29b-41d4-a716-446655440000.lvh.me:3000`). Splitting by `.` and taking the first part will correctly extract the UUID.
**Alternatives Considered**: Regex-based extraction (can be added if more precision is needed).

### 4. `django-hosts` Compatibility
**Decision**: The `(?P<subdomain>\w+)` pattern in `core/hosts.py` might need to be updated to support hyphens.
**Rationale**: UUIDs contain hyphens, and `\w+` only matches `[a-zA-Z0-9_]`. A more appropriate pattern would be `(?P<subdomain>[a-f0-9-]+)`.
**Alternatives Considered**: Keeping `\w+` (rejected as it will fail to match standard UUIDs).

## Best Practices
- **Server-Side Generation**: Always generate the UUID on the backend during registration to ensure uniqueness and security.
- **Validation**: Ensure the `subdomain` field in the database has a `unique=True` constraint.
- **Migration Safety**: Run migrations in a transaction and back up the database before performing a mass update of subdomains.
