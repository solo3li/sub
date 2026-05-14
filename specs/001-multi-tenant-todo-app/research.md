# Research: Multi-Tenant Todo App

## Unknowns & Investigations

### 1. Django Multi-Tenancy (Subdomains)
**Decision**: Use `django-hosts` for subdomain routing and a `tenant` field on all isolated models.
**Rationale**: `django-hosts` is a mature library for handling different hostnames within a single Django project. It allows mapping specific subdomains to specific URL patterns. For data isolation, a shared-database (single SQLite file) with `tenant_id` columns is the most efficient approach for an MVP.
**Alternatives Considered**: 
- `django-tenants` (Schema-based): SQLite doesn't support schemas well.
- Custom middleware: `django-hosts` provides a cleaner, more declarative way.

### 2. Next.js Subdomain Handling
**Decision**: Use Next.js Middleware to detect subdomains and rewrite requests internally.
**Rationale**: Next.js 14+ Middleware can inspect the `Host` header and use `NextResponse.rewrite()` to map `user.todoapp.test/tasks` to `/tenants/[tenant]/tasks`. This keeps the URL in the browser as the subdomain while serving the correct tenant logic.
**Alternatives Considered**:
- Custom server (Express): Adds complexity and breaks some Next.js optimizations.
- Client-side detection: SEO and initial load performance would be worse.

### 3. Cross-Subdomain Authentication
**Decision**: Use `SESSION_COOKIE_DOMAIN` (Django) and a shared cookie domain for Next.js to allow session sharing across subdomains.
**Rationale**: By setting the cookie domain to `.todoapp.test`, the session cookie will be sent to both the main site and all subdomains. This allows a central login to persist.
**Alternatives Considered**:
- Token-based (JWT) with secure redirects: More complex to implement correctly; session cookies are standard and secure for this use case.

### 4. SQLite for Multi-Tenancy
**Decision**: Single SQLite database with foreign key constraints and custom managers.
**Rationale**: SQLite is requested. For an MVP, a single file is easy to manage. Data isolation will be enforced via a `User` (tenant) foreign key on every `TodoItem` and a custom Django manager that automatically filters by the current host's user.
**Alternatives Considered**:
- Multiple SQLite files (one per tenant): Harder to scale and migrate.

## Best Practices
- **Security**: Always validate that the logged-in user matches the subdomain tenant.
- **DNS**: Use `lvh.me` or similar for local development to support subdomains without complex `/etc/hosts` mapping.
- **Frontend**: Next.js App Router with `[tenant]` dynamic segments for clean internal routing.
