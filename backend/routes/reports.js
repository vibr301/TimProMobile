import express from 'express';
import pkg from 'pg';
const { Pool } = pkg;
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();
router.use(express.json()); // <-- parse JSON pour éviter req.body vide

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Prépare le stockage de la messagerie admin (fichier JSON)
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, '..', 'data');
const messagesFile = path.join(dataDir, 'admin-messages.json');

async function appendAdminMessage(msg) {
  await fs.mkdir(dataDir, { recursive: true });
  let items = [];
  try {
    const raw = await fs.readFile(messagesFile, 'utf8');
    items = JSON.parse(raw);
  } catch { /* fichier absent => liste vide */ }
  items.push({ id: Date.now(), ...msg });
  await fs.writeFile(messagesFile, JSON.stringify(items, null, 2), 'utf8');
}

// Crée la table de reports si absente (idempotent)
let reportsTableReady = false;
async function ensureReportsTable() {
  if (reportsTableReady) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS public.company_post_reports (
      id BIGSERIAL PRIMARY KEY,
      company_post_id TEXT NOT NULL,
      reporter_user_id UUID NULL,
      reason TEXT NOT NULL CHECK (length(reason) BETWEEN 3 AND 200),
      details TEXT NULL,
      reporter_ip INET NULL,
      status TEXT NOT NULL DEFAULT 'open',
      "createdAt" timestamptz NOT NULL DEFAULT now()
    );
    CREATE INDEX IF NOT EXISTS idx_company_post_reports_post ON public.company_post_reports(company_post_id);
    CREATE INDEX IF NOT EXISTS idx_company_post_reports_created_at ON public.company_post_reports("createdAt");
  `);
  reportsTableReady = true;
}

router.post('/company-posts', async (req, res) => {
  const { postId, reason, details } = req.body || {};
  if (!postId || !reason || String(reason).trim().length < 3) {
    return res.status(400).json({ ok: false, error: 'invalid_request' });
  }
  try {
    await ensureReportsTable(); // <-- garantit la table

    const ip = (req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '')
      .toString().split(',')[0].trim();

    // UUID valide sinon null
    const isUUID = (v) => typeof v === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(v);
    const reporterUserId = isUUID(req.user?.id) ? req.user.id : null;

    await pool.query(
      `INSERT INTO public.company_post_reports
       (company_post_id, reporter_user_id, reason, details, reporter_ip)
       VALUES ($1, $2, $3, $4, $5)`,
      [String(postId), reporterUserId, String(reason).slice(0, 200), details ? String(details).slice(0, 2000) : null, ip || null]
    );

    // Ajoute un message dans la messagerie admin
    await appendAdminMessage({
      type: 'report',
      postId: String(postId),
      reason: String(reason),
      details: details ? String(details) : null,
      reporterUserId: reporterUserId || null,
      ip: ip || null,
      createdAt: new Date().toISOString()
    });

    return res.json({ ok: true });
  } catch (err) {
    console.error('report insert error', { code: err.code, message: err.message });
    return res.status(500).json({ ok: false, error: 'server_error' });
  }
});

// Endpoint messagerie admin (lecture)
router.get('/admin-messages', async (_req, res) => {
  try {
    const raw = await fs.readFile(messagesFile, 'utf8').catch(() => '[]');
    const items = JSON.parse(raw);
    res.json({ ok: true, items });
  } catch (e) {
    console.error('read admin-messages error', e);
    res.status(500).json({ ok: false, error: 'server_error' });
  }
});

export default router;
