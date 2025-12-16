CREATE TABLE IF NOT EXISTS public.company_post_reports (
  id BIGSERIAL PRIMARY KEY,
  company_post_id TEXT NOT NULL,          -- identifiant de l'annonce (UUID/ID string)
  reporter_user_id UUID NULL,             -- optionnel si utilisateur connecté
  reason TEXT NOT NULL CHECK (length(reason) BETWEEN 3 AND 200),
  details TEXT NULL,
  reporter_ip INET NULL,
  status TEXT NOT NULL DEFAULT 'open',
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_company_post_reports_post ON public.company_post_reports(company_post_id);
CREATE INDEX IF NOT EXISTS idx_company_post_reports_created_at ON public.company_post_reports("createdAt");
