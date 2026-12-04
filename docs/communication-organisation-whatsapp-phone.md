# Organisation profile — WhatsApp Business number

## Status

Draft only. The SQL candidate is in `docs/migration-candidates/20261203003000_communication_organisation_whatsapp_phone.sql`; it is not in the tool-managed migrations folder and has not been run. Neither Supabase project was accessed. The profile page and saving form are not implemented yet.

## Proposed storage

- Add nullable `organisations.whatsapp_business_phone` to the existing organisation profile after the canonical baseline, not a standalone settings record.
- Store only the public-facing Business contact number, normalized to E.164 (`+` followed by 1–15 digits, starting 1–9). No access tokens, API keys, or WhatsApp credentials are stored.
- Existing authenticated organisation members can read the organisation profile under `orgs_read`; therefore they can read this contact number too.
- Add only column-level `UPDATE` for `authenticated`. The existing `orgs_update` row policy still requires `can_manage_organisation` and current-organisation context, so the existing `organisation.manage` permission remains authoritative. No table-wide grant or new RLS policy is added.
- Keep the existing organisation audit trigger. Extend its redaction function for this exact field so the phone number is not copied into before/after audit JSON.

## Acceptance checks

`supabase/tests/70_communication_profile_whatsapp_phone.sql` checks the nullable field, E.164 constraint, column-only grant, existing tenant-bound update policy, and audit redaction. It was not run because this is an unapplied draft and no database was authorized for testing. A later disposable test should additionally confirm that an organisation manager can save the number, a member without `organisation.manage` cannot, and another tenant cannot change it.

## Not included

There is currently no organisation-profile screen to host the form. After a separate migration gate is approved, implement the profile form against the applied schema, then verify saving and reading it back. WhatsApp sending remains disabled until its separate connection, approved-template, recipient, and durable delivery-tracking gates are complete.