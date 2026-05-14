# Implementation Plan: UUID-Based Subdomains

**Branch**: `002-uuid-subdomains` | **Date**: 2026-05-14 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/002-uuid-subdomains/spec.md`

## Summary

This feature transitions the application from user-chosen alphanumeric subdomains to system-generated Version 4 UUIDs. This change enhances security by making workspace URLs non-guessable and ensures uniqueness. The implementation involves updating the Django backend models and serializers, creating a migration script for existing users, and verifying the Next.js frontend middleware and routing logic.

## Technical Context

**Language/Version**: Python 3.12 (Django 5.x), TypeScript (Next.js 14+)
**Primary Dependencies**: Django, Next.js, `django-hosts`, `uuid` (built-in)
**Storage**: SQLite
**Testing**: Django test runner, Playwright
**Target Platform**: Web
**Project Type**: web-service (frontend + backend)
**Performance Goals**: Negligible overhead for UUID generation and resolution (<10ms)
**Constraints**: Standard UUID format (8-4-4-4-12 string)
**Scale/Scope**: Migration of all existing users to UUID subdomains

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] Principle I: Minimal Viable Scope (Focus on UUID transition)
- [x] Principle II: Technology-Agnostic Spec (Spec focuses on UUID requirement)
- [x] Principle III: Measurable Outcomes (Resolution speed and 100% registration compliance)
- [x] Principle IV: Data Isolation (Maintained via UUID-based tenant IDs)

## Project Structure

### Documentation (this feature)

```text
specs/002-uuid-subdomains/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── checklists/          # Validation checklists
│   └── requirements.md
└── tasks.md             # Phase 2 output (generated separately)
```

### Source Code (repository root)

```text
backend/
├── manage.py
├── core/
├── apps/
│   ├── users/           # Update models and serializers
│   └── todos/
└── tests/

frontend/
├── src/
│   ├── middleware.ts    # Verify UUID routing
│   ├── components/      # Update RegistrationForm
│   └── app/
└── tests/
```

**Structure Decision**: Option 2 (Web application) - Continuing with the established separate backend and frontend structure.
