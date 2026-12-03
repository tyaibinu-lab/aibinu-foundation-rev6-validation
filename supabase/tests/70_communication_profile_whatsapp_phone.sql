-- Draft acceptance checks for the unapplied organisation-profile candidate.
-- Run only against an isolated disposable database after the full Rev6 baseline
-- and the candidate have been separately approved and applied there.
DO $test$
DECLARE
  v_policy_qual text;
  v_policy_check text;
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
     WHERE table_schema = 'public'
       AND table_name = 'organisations'
       AND column_name = 'whatsapp_business_phone'
       AND data_type = 'text'
       AND is_nullable = 'YES'
  ) THEN
    RAISE EXCEPTION 'FAIL: nullable organisation WhatsApp phone field is missing';
  END IF;

  IF NOT has_column_privilege('authenticated', 'public.organisations', 'whatsapp_business_phone', 'UPDATE') THEN
    RAISE EXCEPTION 'FAIL: authenticated role cannot update the profile phone field';
  END IF;
  IF has_column_privilege('anon', 'public.organisations', 'whatsapp_business_phone', 'UPDATE') THEN
    RAISE EXCEPTION 'FAIL: anon role can update the profile phone field';
  END IF;
  IF has_table_privilege('authenticated', 'public.organisations', 'UPDATE') THEN
    RAISE EXCEPTION 'FAIL: authenticated role unexpectedly has table-wide UPDATE';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_catalog.pg_constraint
     WHERE conrelid = 'public.organisations'::regclass
       AND conname = 'organisations_whatsapp_business_phone_e164_chk'
       AND contype = 'c'
  ) THEN
    RAISE EXCEPTION 'FAIL: E.164 format constraint is missing';
  END IF;

  SELECT qual, with_check INTO v_policy_qual, v_policy_check
    FROM pg_catalog.pg_policies
   WHERE schemaname = 'public'
     AND tablename = 'organisations'
     AND policyname = 'orgs_update'
     AND cmd = 'UPDATE';
  IF strpos(coalesce(v_policy_qual, ''), 'can_manage_organisation') = 0
     OR strpos(coalesce(v_policy_check, ''), 'current_org_id') = 0 THEN
    RAISE EXCEPTION 'FAIL: organisation update remains scoped by the expected tenant policy';
  END IF;

  IF public.audit_redact(jsonb_build_object('whatsapp_business_phone', '+2348012345678'))
       ->> 'whatsapp_business_phone' IS DISTINCT FROM '[REDACTED]' THEN
    RAISE EXCEPTION 'FAIL: audit redaction does not hide the WhatsApp Business phone';
  END IF;
END
$test$;