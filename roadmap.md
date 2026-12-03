# Roadmap

## Communication Phase 1 — WhatsApp announcement composer (2026-11-29)
- [x] Build a tenant-gated, preview-first announcement workspace for students and parents; use clearly marked sample templates and synthetic recipients only.
- [x] Add route/home access, template-variable preview, send-disabled connection state, and focused UI tests; make no database or WhatsApp calls.
- [x] Draft the organisation-profile phone field as an unapplied candidate and document its access/audit rules; no database project was touched.
- [ ] Add the actual profile save form and persistent storage only after a separate migration gate is approved; WhatsApp sending remains disabled.
- [ ] Implement an organisation-profile field that saves the WhatsApp Business number through approved tenant-scoped storage; keep sending disabled until separate delivery gates are approved.
- [ ] Live recipients, approved-template lookup, sending, delivery history, and webhook storage await a separate data gate and WhatsApp Business connection.

## Finance Phase 1 — Controlled mock-only foundation (2026-11-17)
- [x] Remove Finance permission network calls; retain deny-by-default presentation helper and existing TenantGate.
- [x] Isolate demo fixtures, verify currency precision and dashboard/navigation behavior.
- [x] Run Finance and regression tests, scoped lint; document protected-file verification and unavailable checks (full lint timed out; manual build/typecheck prohibited by platform).
- [x] Deliver file-by-file report; stop before Phase 2 (not authorised). Live signed-in browser verification remains blocked by the no-database-access gate.

## Modules Phase 2 — source build (2026-11-17, branch feature/modules-phase2)
Built outside Lovable against the existing Rev6 contract. No migrations, no auth/session changes, no environment or deployment changes. Report: docs/modules-phase2-report.md.
- [x] Finance Phase 2 source: fee catalogue, draft → issue invoices, manual payments (cash/transfer/POS), wallet credit, void/write-off, refunds with separation of duties, student accounts + statements, family "My fees" (migration 006 functions only)
- [x] Learning Progress (CAS) source: class topic map, support-task board, learner dashboard, diagnoses, parent reports draft → approve → sent (migration 007 functions only)
- [x] AI drafting source: request note/question drafts, job tracking/cancel, approvals & usage (ai.manage), AI suggestions for diagnoses, learner reviews and report comments — drafts only
- [x] Onboarding source: /welcome create school / accept invitation, /members people + one-time invitation links
- [x] Contract tests written: finance-live-contract, cas-contract, ai-drafting-contract, onboarding-contract
- [ ] Apply in Lovable; regenerate routeTree.gen.ts; run full test suite, lint and build — tests have NOT yet been executed in the project
- [ ] Live UAT on validation: bursar (manage+view_all), approver (finance.approve), teacher (cas.manage, ai.use), parent, student
- [ ] Separate gates (not built): online payment checkout + webhook (Paystack/Flutterwave), AI worker (server-side, provider key), self-service sign-up, Virtual Lab / Communication schema design

## Gate 1 — Backend initialization (APPROVED by project owner, 2026-10-06)
- [ ] Enable Lovable Cloud / Supabase for the project
- [ ] Preflight: confirm connection and environment
- [ ] Apply migration 001 → verify (tables, grants, RLS)
- [ ] Apply migrations 002…010 one at a time, verifying each
- [ ] Record results in a verification report

## Backlog
- NoteBank end-to-end against the real database (after migrations)

## External Supabase connection (Option 2 — approved)
- [x] Connect external Supabase project Aibinu-flexiprep DB Validation (mdcmwhcjfpgewetsnunk) — done via UI
- [x] Fixed stale client .env (still points at vzmbcodyatxbtbhbnviy) via backend rebind, not hand-editing
- [x] Read-only preflight: project identity, schema_migrations, RLS, roles, security definer functions
- [x] Reported identity/state — STOPPED, awaiting approval — no migrations, no wiring until explicit approval

## Gate 7 — Browser auth + organisation context (approved)
- [x] /login, session restore, sign-out, protected NoteBank/Question Bank, org context + x-organisation-id
- [x] Automated tests, live Teacher browser test, forged-org checks — STOPPED, awaiting approval

## Gate 8C Phase 1 — CBT Exam Administration (approved)
- [x] /cbt, /cbt/new, /cbt/$examId behind TenantGate; publish_exam/close_exam only
- [x] Contract tests + live Publisher validation; UAT exam "[Gate8B UAT] Quadratics Check" published with 3 pinned versions, class UAT SS2 A
- [x] Phase 2 student taking: /cbt/my, /cbt/take/$attemptId; live UAT attempt submitted (results unreleased)
- [x] Gate 8D results & release: /cbt/results, /cbt/results/$examId, /cbt/review/$examId; UAT result released via release_results
- [x] Gate 8E manual marking: /cbt/mark/$attemptId via mark_response; UAT fixture "[Gate8E UAT] Manual Marking Check" marked 3/4 and released
- [x] Gate 8F hardening audit — app-only fixes + tests; DB proposals P1–P4 in docs/gate8f-proposed-db-changes.md
- [ ] Apply P1–P4 — awaiting explicit DB-contract approval
- [x] Gate 8G-1 P1 applied (release_results scope). P2/P3/P4 pending approval.
- [x] Gate 8G-2 P3 applied (DB-stamped created_by on exams/exam_eligibility). P2/P4 pending approval.
- [x] Gate 8G-3 P2 applied (owner-scoped exam administration via can_manage_exam). P4 pending approval.
- [x] Gate 8G-4 P4 applied (audit_cbt_event triggers: exam.published/closed, result.released, response.marked).
- [x] Gate 8G-5 final CBT sign-off: Owner-only audit.read kept (no RBAC change); permanent UAT Owner, Teacher B, Teacher row + SS2 Maths assignment; full regression passed.
- [x] Gate 9 AI architecture audit/reservation (read-only; report in Files). Next: Gate 10 AI governance schema proposal.
- [x] Gate 10 AI governance schema & lifecycle design (docs/gate10-ai-governance-schema-proposal.md) — DESIGN ONLY, no DDL. Next: Gate 11 migrations M1–M8 on approval.
- [x] Gate 10 v1.1 design revision (C1–C5 from Gate 11A) — document only. Next: Gate 11B M1 on approval.
- [x] Gate 11B M1 applied (validation only): AI governance enum/type foundation, schema_migrations 011-m1. Next: M2 on approval.
- [x] Gate 11B M2 applied (validation only): ai_model_registry, ai_agents (5), ai_plans (validation_default), ai_org_plans (Org A, Org B); schema_migrations 011-m2. Next: M3 on approval.
- [x] Gate 11B M3 applied (validation only): prompt governance R1–R5, ai_jobs metadata, C3 idempotency; schema_migrations 011-m3. PASS/FROZEN. Next: M4 on approval.
- [x] Gate 11C M4 applied (validation only): ai_credit_transactions append-only ledger + ai_credit_balance view; schema_migrations 011-m4. PASS/FROZEN. Next: M5 on approval.
- [x] Gate 11C M5 applied (validation only): credit lifecycle functions; schema_migrations 011-m5. PASS WITH FINDINGS/FROZEN. Next: M6 on approval.
- [x] Gate 11C M6a applied (validation only): request/worker credit integration, kill switch (default off), approval, governed-job rule; schema_migrations 011-m6a. PASS WITH FINDINGS/FROZEN. Next: M6b (F1–F3) on approval.

## Rev6 Step 2 — Atomic student/guardian operations
- [x] Revised SQL + DB tests drafted (Files), not applied — awaiting authorisation
- [x] Fixture preflight A run read-only (2026-10-13): P0/P1/P2 pass; P2-email "fail" explained — six fx2 Auth users already created via Auth Admin (2026-10-12), all active, none platform admin, zero memberships (= preflight B conditions met)
- [ ] O2 audit-residue decision + approval to run fixture setup script (orgs, roles, memberships, student, classes)
- [ ] Apply on validation after approval; run DB tests incl. two-session concurrency (needs writable runner)
- [ ] Switch src/lib/students/api.ts to the three RPCs + update contract tests

## Step 2 v5.3 finalization (static only)
- [x] v5.3 candidate, rollback, changelog, checklist in Files — NOT applied
- [x] S2-B preflight + S2-C v5.3 applied on validation (2026-10-11); postflight PASS
- [ ] S2-D DB tests v5.2 + C1–C8 — need psql/two-session runner (not available here)
- [ ] S2-E api.ts switch, S2-F human live checklist — awaiting approval
- [x] Curriculum Bank read-only slice: /curriculum catalogue (curricula → versions → units → topics), no writes
- [x] Curriculum review fixes: derived version selection, home link, regression tests
- [x] Student page pending-state guards (add/primary/unlink guardian, assign/withdraw class) — source-only
- [x] Unlink/withdraw source candidate and single-RPC API contracts — unapplied
- [ ] Apply unlink/withdraw candidate and verify live RLS/concurrency — blocked on separate migration/test approval and disposable runner; API calls require these RPCs
