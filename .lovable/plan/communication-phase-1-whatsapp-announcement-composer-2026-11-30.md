# Communication Phase 1 — WhatsApp announcement composer

## Goal
Start the Communication module with a protected announcement workspace for students and parents, based on the user's chosen WhatsApp-template workflow.

## Scope
- Add `/communication` under the existing client-only `TenantGate`, with its own route metadata and a home-page entry.
- Build an announcement composer with audience and class controls, sample template selection, template-variable editing, and a rendered message preview.
- Use synthetic preview recipients and label sample templates as examples, not approved WhatsApp templates. Keep sending disabled and explain that no WhatsApp Business connection is available.
- Keep the feature presentation-only: no real student/parent contact reads, database calls, WhatsApp API calls, connector linking, or schema changes.
- Add focused tests for route protection, sample-template rendering, and the disabled-send state.

## Later gate
Live announcements require a separate approval for durable message/outbox and webhook storage, plus an approved WhatsApp Business account connected to this project. After that gate, implement approved-template lookup, recipient resolution, server-side sending, delivery callbacks, and status history. Do not execute migrations or send messages in this phase.

## Technical details
- Follow the existing TanStack Start route naming, semantic design tokens, and shadcn controls.
- Do not access either Supabase project or alter the database.