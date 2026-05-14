# Feature Specification: UUID-Based Subdomains

**Feature Branch**: `002-uuid-subdomains`  
**Created**: 2026-05-14  
**Status**: Draft  
**Input**: User description: "* make subdomain uuid + run project"

## Clarifications

### Session 2026-05-14
- Q: How should we handle users who already have alphanumeric subdomains? → A: Forced migration: Batch update all existing users to new UUID subdomains.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Automatic UUID Subdomain Assignment (Priority: P1)

As a new user, I want my workspace to be assigned a unique UUID-based subdomain automatically during registration so that I have a secure, non-guessable workspace URL.

**Why this priority**: This is the core requirement change from user-chosen alphanumeric subdomains to system-generated UUIDs.

**Independent Test**: A user registers successfully and is redirected to a URL like `550e8400-e29b-41d4-a716-446655440000.lvh.me:3000`.

**Acceptance Scenarios**:

1. **Given** a user is on the registration page, **When** they submit their details (excluding subdomain choice), **Then** the system generates a unique UUID and assigns it as their subdomain.
2. **Given** a user has registered, **When** they access their workspace, **Then** the URL reflects the assigned UUID.

---

### User Story 2 - System Functional Integrity (Priority: P1)

As a user, I want the application to remain fully functional (CRUD operations, navigation) after the subdomain format change so that I can continue managing my tasks without interruption.

**Why this priority**: Ensures that the transition to UUIDs does not break the existing multi-tenancy or task management logic.

**Independent Test**: Run the full application (frontend and backend) and perform a "Create Task" operation on a UUID-based subdomain.

**Acceptance Scenarios**:

1. **Given** the application is running, **When** a user navigates through the dashboard on a UUID subdomain, **Then** all task management features work as expected.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST generate a valid Version 4 UUID for every new user during registration.
- **FR-002**: System MUST use this UUID as the subdomain for tenant isolation and routing.
- **FR-003**: System MUST update registration forms to remove manual subdomain input (if applicable) or validate it as a UUID.
- **FR-004**: System MUST ensure existing multi-tenancy logic (subdomain resolution) supports the UUID format.
- **FR-005**: System MUST perform a one-time migration to assign UUID subdomains to all existing users.

### Key Entities *(include if feature involves data)*

- **User**: Updated to include a `subdomain` field that specifically stores a UUID string.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of new registrations result in a UUID-formatted subdomain.
- **SC-002**: Subdomain resolution for UUIDs is completed in under 100ms.
- **SC-003**: Application successfully starts and serves traffic on both the main site and UUID subdomains.

## Assumptions

- [Assumption: All existing alphanumeric subdomains will be replaced by system-generated UUIDs.]
- [Assumption: The UUID format follows the standard 8-4-4-4-12 string representation.]
- [Assumption: Subdomains are generated server-side for security.]
