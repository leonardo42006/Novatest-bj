CREATE EXTENSION IF NOT EXISTS pg_cron;
ALTER TABLE public.leads ADD COLUMN last_exchange_at timestamptz NOT NULL DEFAULT now(), ADD COLUMN has_service boolean NOT NULL DEFAULT false;
UPDATE public.leads SET last_exchange_at = created_at;
COMMENT ON COLUMN public.leads.last_exchange_at IS 'Update after each exchange with the prospect; defaults to submission time.';
COMMENT ON COLUMN public.leads.has_service IS 'Set true when a service is agreed; excludes the lead from prospect retention cleanup.';
CREATE INDEX leads_retention_idx ON public.leads(last_exchange_at, id) WHERE has_service = false;
CREATE FUNCTION public.purge_expired_leads() RETURNS integer LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE deleted_count integer;
BEGIN
 WITH expired AS (SELECT id FROM public.leads WHERE has_service = false AND last_exchange_at <= now() - interval '12 months' ORDER BY last_exchange_at, id LIMIT 5000), removed AS (DELETE FROM public.leads l USING expired e WHERE l.id = e.id RETURNING l.id)
 SELECT count(*) INTO deleted_count FROM removed;
 RETURN deleted_count;
END;
$$;
REVOKE ALL ON FUNCTION public.purge_expired_leads() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.purge_expired_leads() TO service_role;