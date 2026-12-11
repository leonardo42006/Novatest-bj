CREATE TABLE public.leads (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 nom text NOT NULL CHECK (char_length(nom) BETWEEN 2 AND 100),
 email text NOT NULL CHECK (char_length(email) <= 255),
 telephone text NOT NULL CHECK (char_length(telephone) BETWEEN 8 AND 30),
 besoin text NOT NULL,
 budget text NOT NULL,
 message text NOT NULL CHECK (char_length(message) BETWEEN 10 AND 3000),
 consentement boolean NOT NULL CHECK (consentement = true),
 date timestamptz NOT NULL DEFAULT now(),
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.leads TO service_role;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
CREATE INDEX leads_date_idx ON public.leads(date DESC);