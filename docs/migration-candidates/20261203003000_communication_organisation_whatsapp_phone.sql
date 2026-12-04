-- UNAPPLIED SOURCE CANDIDATE. Keep outside tool-managed supabase/migrations.
-- Do not run against either Supabase project. Requires a separate migration gate.
-- Target: the existing organisations table after the canonical baseline and approved migrations.
-- Stores only the organisation's contact number; no WhatsApp credentials/tokens.
BEGIN;
SET LOCAL lock_timeout = '10s';

DO $preflight$
BEGIN
  IF to_regclass('public.organisations') IS NULL THEN
    RAISE EXCEPTION 'Communication profile preflight: public.organisations is missing';
  END IF;

  IF EXISTS (
    SELECT 1 FROM information_schema.columns
     WHERE table_schema = 'public'
       AND table_name = 'organisations'
       AND column_name = 'whatsapp_business_phone'
  ) THEN
    RAISE EXCEPTION 'Communication profile preflight: whatsapp_business_phone already exists';
  END IF;

  IF NOT EXISTS (
    SELECT 1
      FROM pg_catalog.pg_class c
      JOIN pg_catalog.pg_namespace n ON n.oid = c.relnamespace
     WHERE n.nspname = 'public'
       AND c.relname = 'organisations'
       AND c.relrowsecurity
  ) THEN
    RAISE EXCEPTION 'Communication profile preflight: organisations RLS is not enabled';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_catalog.pg_policies
     WHERE schemaname = 'public'
       AND tablename = 'organisations'
       AND policyname = 'orgs_update'
       AND cmd = 'UPDATE'
       AND strpos(coalesce(qual, ''), 'can_manage_organisation') > 0
       AND strpos(coalesce(with_check, ''), 'current_org_id') > 0
  ) THEN
    RAISE EXCEPTION 'Communication profile preflight: expected organisation update policy is missing or changed';
  END IF;

  IF NOT EXISTS (
    SELECT 1
      FROM pg_catalog.pg_trigger t
      JOIN pg_catalog.pg_class c ON c.oid = t.tgrelid
      JOIN pg_catalog.pg_namespace n ON n.oid = c.relnamespace
     WHERE n.nspname = 'public'
       AND c.relname = 'organisations'
       AND t.tgname = 'trg_audit_organisations'
       AND NOT t.tgisinternal
       AND t.tgenabled <> 'D'
  ) THEN
    RAISE EXCEPTION 'Communication profile preflight: organisation audit trigger is missing or disabled';
  END IF;

  IF to_regprocedure('public.audit_redact(jsonb)') IS NULL THEN
    RAISE EXCEPTION 'Communication profile preflight: public.audit_redact(jsonb) is missing';
  END IF;
END
$preflight$;

-- Redact this contact field from before/after JSON written by the existing
-- organisation audit trigger. CREATE OR REPLACE preserves existing ownership
-- and function privileges.
CREATE OR REPLACE FUNCTION public.audit_redact(p jsonb)
RETURNS jsonb AS $$
DECLARE
  k text; v jsonb; out jsonb;
BEGIN
  IF p IS NULL THEN RETURN NULL; END IF;
  IF jsonb_typeof(p) = 'object' THEN
    out := '{}'::jsonb;
    FOR k, v IN SELECT * FROM jsonb_each(p) LOOP
      IF k ~* '(passw|secret|token|api[_-]?key|private[_-]?key|signature|signing|otp|pin_?code|cvv|card_?number|account_?number|bvn|^nin$|^sk$|^pk$|authorization|cookie|whatsapp_business_phone)' THEN
        out := out || jsonb_build_object(k, '[REDACTED]');
      ELSE
        out := out || jsonb_build_object(k, public.audit_redact(v));
      END IF;
    END LOOP;
    RETURN out;
  ELSIF jsonb_typeof(p) = 'array' THEN
    RETURN COALESCE((SELECT jsonb_agg(public.audit_redact(e)) FROM jsonb_array_elements(p) e), '[]'::jsonb);
  ELSIF jsonb_typeof(p) = 'string' AND (p #>> '{}') ~ '^(sk|rk|pk)_(live|test)_' THEN
    RETURN to_jsonb('[REDACTED]'::text);
  END IF;
  RETURN p;
END;
$$ LANGUAGE plpgsql IMMUTABLE SET search_path = pg_catalog, public, pg_temp;

-- Nullable for existing organisations. Values use international E.164 form.
ALTER TABLE public.organisations
  ADD COLUMN whatsapp_business_phone text,
  ADD CONSTRAINT organisations_whatsapp_business_phone_e164_chk
    CHECK (whatsapp_business_phone IS NULL OR whatsapp_business_phone ~ '^\+[1-9][0-9]{0,14}$');

-- Existing SELECT grants and orgs_read RLS remain unchanged. This column-level
-- grant is still bounded by orgs_update/can_manage_organisation (organisation.manage).
GRANT UPDATE (whatsapp_business_phone) ON TABLE public.organisations TO authenticated;

COMMENT ON COLUMN public.organisations.whatsapp_business_phone IS
  'Organisation WhatsApp Business contact number in E.164 format; not an API credential.';

COMMIT;