# Implementation Tasks: Multi-Tenant Todo App

**Feature**: Multi-Tenant Todo App
**Plan**: [plan.md](plan.md)
**Spec**: [spec.md](spec.md)

## Implementation Strategy

We follow an incremental delivery approach focusing on the core multi-tenancy requirement first. The application is divided into a Django backend and a Next.js frontend. Tenant isolation is enforced via subdomains using `django-hosts` on the backend and Next.js middleware on the frontend.

1.  **Setup**: Initialize project structure and environment.
2.  **Foundational**: Implement core routing and subdomain handling.
3.  **US1 (P1)**: Account creation and subdomain assignment.
4.  **US2 (P1)**: Personalized task management (CRUD).
5.  **US3 (P1)**: Secure access and data isolation validation.

---

## Phase 1: Setup
*Goal: Initialize backend and frontend projects.*

- [x] T001 Initialize Django project in `backend/` with core settings
- [x] T002 Configure SQLite database and basic Django auth in `backend/core/settings.py`
- [x] T003 Initialize Next.js project in `frontend/` with Tailwind CSS
- [x] T004 Create initial shared utilities and API client structure in `frontend/src/services/api.ts`

---

## Phase 2: Foundational
*Goal: Implement subdomain routing prerequisites.*

- [x] T005 Install and configure `django-hosts` in `backend/core/settings.py` and `backend/core/hosts.py`
- [x] T006 Implement Next.js middleware for subdomain detection in `frontend/src/middleware.ts`
- [x] T007 Configure cross-subdomain session cookies in `backend/core/settings.py` (SESSION_COOKIE_DOMAIN)

---

## Phase 3: User Story 1 - Account Creation (Priority: P1)
*Goal: Allow users to register and get a unique subdomain.*

**Independent Test**: Register a user via the main landing page and verify redirection to `{subdomain}.lvh.me:3000`.

- [x] T008 [P] [US1] Create User model with subdomain field in `backend/apps/users/models.py`
- [x] T009 [US1] Implement registration API endpoint in `backend/apps/users/views.py`
- [x] T010 [P] [US1] Create registration form component in `frontend/src/components/RegistrationForm.tsx`
- [x] T011 [US1] Implement registration page logic in `frontend/src/app/register/page.tsx`

---

## Phase 4: User Story 2 - Task Management (Priority: P1)
*Goal: CRUD operations for tasks within a subdomain.*

**Independent Test**: Add, edit, and delete tasks on a user's subdomain and verify persistence.

- [x] T012 [P] [US2] Create TodoItem model with tenant (User) FK in `backend/apps/todos/models.py`
- [x] T013 [US2] Implement Todo CRUD API views with tenant filtering in `backend/apps/todos/views.py`
- [x] T014 [P] [US2] Create TaskList and TaskItem UI components in `frontend/src/components/tasks/`
- [x] T015 [US2] Implement tenant-aware task dashboard page in `frontend/src/app/tenants/[tenant]/page.tsx`

---

## Phase 5: User Story 3 - Secure Access (Priority: P1)
*Goal: Enforce data isolation and access control.*

**Independent Test**: Verify that User A cannot access User B's subdomain tasks even if authenticated.

- [x] T016 [US3] Implement Django middleware to verify User/Subdomain match in `backend/core/middleware.py`
- [x] T017 [US3] Add 403 Forbidden checks for mismatched tenant access in `backend/apps/todos/views.py`
- [x] T018 [US3] Implement account deletion with hard-delete logic in `backend/apps/users/views.py`

---

## Phase 6: Polish
*Goal: Final UI refinements and cross-cutting concerns.*

- [x] T019 Implement global navigation (Main Site vs Subdomain) in `frontend/src/components/Navbar.tsx`
- [x] T020 Add loading states and error handling for subdomain resolution in `frontend/src/components/`

---

## Dependencies & Parallelism

### Story Order
1. Foundational -> US1 (Registration)
2. US1 -> US2 (Tasks)
3. US2 -> US3 (Security enforcement)

### Parallel Execution Examples
- **T008 (User Model)** and **T010 (Reg Form)** can start simultaneously once Phase 1 is done.
- **T012 (Todo Model)** and **T014 (Task UI)** can start simultaneously once Phase 3 is underway.
