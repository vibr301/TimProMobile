DO $$
BEGIN
  -- Vérifie l’existence de la table
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_schema='public' AND table_name='profiles'
  ) THEN
    RAISE NOTICE 'Table public.profiles introuvable';
    RETURN;
  END IF;

  -- Crée la colonne "createdAt" si absente
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema='public' AND table_name='profiles' AND column_name='createdAt'
  ) THEN
    ALTER TABLE public.profiles ADD COLUMN "createdAt" timestamptz;

    -- Initialise depuis created_at ou createdat si disponibles, sinon now()
    IF EXISTS (
      SELECT 1 FROM information_schema.columns
      WHERE table_schema='public' AND table_name='profiles' AND column_name='created_at'
    ) THEN
      UPDATE public.profiles SET "createdAt" = created_at WHERE "createdAt" IS NULL;
    ELSIF EXISTS (
      SELECT 1 FROM information_schema.columns
      WHERE table_schema='public' AND table_name='profiles' AND column_name='createdat'
    ) THEN
      UPDATE public.profiles SET "createdAt" = createdat WHERE "createdAt" IS NULL;
    ELSE
      UPDATE public.profiles SET "createdAt" = now() WHERE "createdAt" IS NULL;
    END IF;

    ALTER TABLE public.profiles ALTER COLUMN "createdAt" SET DEFAULT now();
    ALTER TABLE public.profiles ALTER COLUMN "createdAt" SET NOT NULL;
  END IF;
END $$;
