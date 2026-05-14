# Tasks: UUID-Based Subdomains

## High-Level Status
- **Overall Progress**: 100%
- **Status**: Completed
- **Last Updated**: 2026-05-14

---

## Phase 1: Foundational
*Goal: Ensure the system can route UUID-formatted subdomains.*

- [x] T001 Update subdomain regex pattern in `backend/core/hosts.py` to support hyphens (e.g., `[a-f0-9-]+`)
- [x] T002 [P] Verify Host header parsing in `frontend/src/middleware.ts` for UUID format compatibility

---

## Phase 2: User Story 1 - UUID Assignment (Priority: P1)
*Goal: Automate subdomain assignment during registration.*

- [x] T003 [US1] Update `RegisterView` in `backend/apps/users/views.py` to generate `uuid.uuid4()` for the subdomain field
- [x] T004 [US1] Remove subdomain input field and validation from `frontend/src/components/RegistrationForm.tsx`
- [x] T005 [US1] Create a custom data migration to assign new UUID subdomains to all existing users in `backend/apps/users/migrations/`

---

## Phase 3: User Story 2 - Execution & Integrity (Priority: P1)
*Goal: Run the project and ensure functional parity.*

- [x] T006 [US2] Apply database migrations and run the data migration script in `backend/`
- [x] T007 [US2] Start Django backend server in `backend/` using `python manage.py runserver`
- [x] T008 [US2] Start Next.js frontend server in `frontend/` using `npm run dev`
- [x] T009 [US2] Perform E2E manual test: Register -> Redirect to UUID subdomain -> Add Task -> Verify Persistence

---

## Phase 4: Polish
*Goal: Documentation and UI cleanup.*

- [x] T010 Update `specs/002-uuid-subdomains/quickstart.md` with UUID-specific verification steps
- [x] T011 [P] Update UI labels in `frontend/src/components/Navbar.tsx` to handle longer UUID display if necessary

---

## Dependencies & Parallelism

### Story Order
1. Foundational -> US1 (Enables UUID routing for new registrations)
2. US1 -> US2 (Enables running the migrated system)

### Parallel Execution Examples
- **T002 (Next.js Middleware)** and **T003 (Backend RegisterView)** can be updated independently.
- **T010 (Docs)** and **T011 (UI Polish)** can be done in parallel once the core logic is verified.
