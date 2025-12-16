# param([switch]$SkipCleanup)

# $ErrorActionPreference = 'Stop'
# $psql = 'C:\Program Files\PostgreSQL\16\bin\psql.exe'
# if (-not (Test-Path $psql)) { $psql = 'psql' }

# $envPath = Join-Path $PSScriptRoot '..\.env'
# $sqlPath = Join-Path $PSScriptRoot '..\sql\fix-profiles-createdAt.sql'
# $allSqlPath = Join-Path $PSScriptRoot '..\sql\fix-createdAt-all.sql'

# # Charge DATABASE_URL depuis .env
# $line = (Select-String -Path $envPath -Pattern '^DATABASE_URL=' -ErrorAction SilentlyContinue | Select-Object -First 1).Line
# if (-not $line) { throw "DATABASE_URL manquant dans $envPath" }
# $env:DATABASE_URL = $line.Split('=',2)[1].Trim()

# # Crée le fichier SQL si absent
# if (-not (Test-Path $sqlPath)) {
#   New-Item -ItemType Directory -Force -Path (Split-Path $sqlPath) | Out-Null
#   @'
# DO $$
# BEGIN
#   IF NOT EXISTS (
#     SELECT 1 FROM information_schema.tables
#     WHERE table_schema='public' AND table_name='profiles'
#   ) THEN
#     RAISE EXCEPTION 'Table public.profiles introuvable';
#   END IF;

#   IF NOT EXISTS (
#     SELECT 1 FROM information_schema.columns
#     WHERE table_schema='public' AND table_name='profiles' AND column_name='createdAt'
#   ) THEN
#     ALTER TABLE public.profiles ADD COLUMN "createdAt" timestamptz;

#     IF EXISTS (
#       SELECT 1 FROM information_schema.columns
#       WHERE table_schema='public' AND table_name='profiles' AND column_name='created_at'
#     ) THEN
#       UPDATE public.profiles SET "createdAt" = created_at WHERE "createdAt" IS NULL;
#     ELSIF EXISTS (
#       SELECT 1 FROM information_schema.columns
#       WHERE table_schema='public' AND table_name='profiles' AND column_name='createdat'
#     ) THEN
#       UPDATE public.profiles SET "createdAt" = createdat WHERE "createdAt" IS NULL;
#     ELSE
#       UPDATE public.profiles SET "createdAt" = now() WHERE "createdAt" IS NULL;
#     END IF;

#     ALTER TABLE public.profiles ALTER COLUMN "createdAt" SET DEFAULT now();
#     ALTER TABLE public.profiles ALTER COLUMN "createdAt" SET NOT NULL;
#   END IF;
# END $$;
# '@ | Set-Content -Encoding UTF8 $sqlPath
# }

# # Crée le fichier SQL global si absent (ajoute "createdAt" sur toutes les tables du schéma public)
# if (-not (Test-Path $allSqlPath)) {
#   New-Item -ItemType Directory -Force -Path (Split-Path $allSqlPath) | Out-Null
#   @'
# DO $$
# DECLARE
#   r RECORD;
#   src_col text;
# BEGIN
#   FOR r IN
#     SELECT table_schema, table_name
#     FROM information_schema.tables
#     WHERE table_type='BASE TABLE' AND table_schema='public'
#   LOOP
#     IF NOT EXISTS (
#       SELECT 1 FROM information_schema.columns
#       WHERE table_schema=r.table_schema AND table_name=r.table_name AND column_name='createdAt'
#     ) THEN
#       IF EXISTS (
#         SELECT 1 FROM information_schema.columns
#         WHERE table_schema=r.table_schema AND table_name=r.table_name AND column_name='created_at'
#       ) THEN
#         src_col := 'created_at';
#       ELSIF EXISTS (
#         SELECT 1 FROM information_schema.columns
#         WHERE table_schema=r.table_schema AND table_name=r.table_name AND column_name='createdat'
#       ) THEN
#         src_col := 'createdat';
#       ELSE
#         src_col := NULL;
#       END IF;

#       EXECUTE format('ALTER TABLE %I.%I ADD COLUMN "createdAt" timestamptz', r.table_schema, r.table_name);

#       IF src_col IS NOT NULL THEN
#         EXECUTE format('UPDATE %I.%I SET "createdAt" = %I WHERE "createdAt" IS NULL', r.table_schema, r.table_name, src_col);
#       ELSE
#         EXECUTE format('UPDATE %I.%I SET "createdAt" = now() WHERE "createdAt" IS NULL', r.table_schema, r.table_name);
#       END IF;

#       EXECUTE format('ALTER TABLE %I.%I ALTER COLUMN "createdAt" SET DEFAULT now()', r.table_schema, r.table_name);
#       EXECUTE format('ALTER TABLE %I.%I ALTER COLUMN "createdAt" SET NOT NULL', r.table_schema, r.table_name);

#       RAISE NOTICE 'Ajouté "createdAt" sur %.%', r.table_schema, r.table_name;
#     END IF;
#   END LOOP;
# END $$;
# '@ | Set-Content -Encoding UTF8 $allSqlPath
# }

# # Exécute la migration globale (toutes tables) puis la spécifique "profiles"
# & $psql $env:DATABASE_URL -v ON_ERROR_STOP=1 -f $allSqlPath
# & $psql $env:DATABASE_URL -v ON_ERROR_STOP=1 -f $sqlPath

# # Vérifications (rapides)
# & $psql $env:DATABASE_URL -c "SELECT table_schema, table_name FROM information_schema.columns WHERE table_schema='public' AND column_name='createdAt' ORDER BY table_name;"
# & $psql $env:DATABASE_URL -c "SELECT count(*) FROM information_schema.columns WHERE table_schema='public' AND column_name='createdAt';"

# Write-Host "Migrations 'createdAt' appliquées."

# # Appel de la route de maintenance sur le port lu depuis .env (défaut 3000)
# if (-not $SkipCleanup) {
#   $portLine = (Select-String -Path $envPath -Pattern '^PORT=' -ErrorAction SilentlyContinue | Select-Object -First 1).Line
#   $port = if ($portLine) { $portLine.Split('=',2)[1].Trim() } else { '3000' }
#   $url = "http://localhost:$port/admin/maintenance/cleanup-profiles"
#   try {
#     Write-Host "Appel POST $url ..."
#     $resp = Invoke-RestMethod -Method Post $url -TimeoutSec 30
#     Write-Host ("Réponse: " + ($resp | ConvertTo-Json -Depth 5))
#   } catch {
#     Write-Warning ("Echec appel cleanup: " + $_.Exception.Message)
#     if ($_.ErrorDetails -and $_.ErrorDetails.Message) { Write-Warning ("Détails: " + $_.ErrorDetails.Message) }
#   }
# }
