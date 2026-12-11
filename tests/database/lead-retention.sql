-- Transactional regression test: run against the application database and roll back.
BEGIN;
INSERT INTO public.leads(id,nom,email,telephone,besoin,budget,message,consentement,last_exchange_at,has_service)
VALUES
('00000000-0000-4000-8000-000000000101','Retention test','retention@example.com','22900000000','Site vitrine','À définir ensemble','Retention test',true,now()-interval '13 months',false),
('00000000-0000-4000-8000-000000000102','Retention test','retention@example.com','22900000000','Site vitrine','À définir ensemble','Retention test',true,now()-interval '11 months',false),
('00000000-0000-4000-8000-000000000103','Retention test','retention@example.com','22900000000','Site vitrine','À définir ensemble','Retention test',true,now()-interval '13 months',true),
('00000000-0000-4000-8000-000000000104','Retention test','retention@example.com','22900000000','Site vitrine','À définir ensemble','Retention test',true,now()-interval '12 months',false);
SELECT public.purge_expired_leads();
DO $$ BEGIN
IF EXISTS(SELECT 1 FROM public.leads WHERE id IN ('00000000-0000-4000-8000-000000000101','00000000-0000-4000-8000-000000000104')) THEN RAISE EXCEPTION 'Expired prospects must be deleted'; END IF;
IF (SELECT count(*) FROM public.leads WHERE id IN ('00000000-0000-4000-8000-000000000102','00000000-0000-4000-8000-000000000103')) <> 2 THEN RAISE EXCEPTION 'Recent exchanges and services must be preserved'; END IF;
END $$;
ROLLBACK;
