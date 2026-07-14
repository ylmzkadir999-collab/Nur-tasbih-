/**
 * Kuran API rotaları
 * - Favori ayetler (CRUD)
 * - Hatim ilerleme (sync)
 */

const router = require('express').Router();
const db     = require('../database');
const logger = require('../logger');
const { authenticate } = require('../middleware/auth');
const { apiLimiter }   = require('../middleware/rateLimits');

// ── GET /api/quran/favorites ──────────────────────────────────────────────
router.get('/favorites', authenticate, apiLimiter, (req, res) => {
  const rows = db.prepare(
    'SELECT * FROM favorite_ayahs WHERE user_id=? ORDER BY created_at DESC'
  ).all(req.userId);
  res.json({ favorites: rows, count: rows.length });
});

// ── POST /api/quran/favorites ─────────────────────────────────────────────
router.post('/favorites', authenticate, apiLimiter, (req, res) => {
  const { sure_no, ayah_no, arabic, translation, source, sure_name, note } = req.body || {};

  if (!sure_no || !ayah_no || !arabic || !translation) {
    return res.status(400).json({ error: 'sure_no, ayah_no, arabic, translation zorunlu' });
  }
  if (sure_no < 1 || sure_no > 114 || ayah_no < 1) {
    return res.status(400).json({ error: 'Geçersiz sure/ayet numarası' });
  }

  // Maksimum favori limiti
  const count = db.prepare('SELECT COUNT(*) as n FROM favorite_ayahs WHERE user_id=?').get(req.userId);
  const limit = 50; // ücretsiz
  if (count.n >= limit) {
    return res.status(400).json({ error: `En fazla ${limit} favori ayet kaydedebilirsiniz` });
  }

  try {
    const r = db.prepare(`
      INSERT INTO favorite_ayahs (user_id, sure_no, ayah_no, arabic, translation, source, sure_name, note)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(req.userId, sure_no, ayah_no, arabic, translation, source || 'yazir', sure_name || null, note || null);

    logger.debug({ userId: req.userId, sure_no, ayah_no }, 'Favori eklendi');
    res.status(201).json({ ok: true, id: r.lastInsertRowid });
  } catch (e) {
    if (e.message?.includes('UNIQUE')) {
      return res.status(409).json({ error: 'Bu ayet zaten favorilerde' });
    }
    throw e;
  }
});

// ── DELETE /api/quran/favorites/:id ──────────────────────────────────────
router.delete('/favorites/:id', authenticate, (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (!Number.isInteger(id)) return res.status(400).json({ error: 'Geçersiz ID' });

  const changes = db.prepare(
    'DELETE FROM favorite_ayahs WHERE id=? AND user_id=?'
  ).run(id, req.userId).changes;

  if (!changes) return res.status(404).json({ error: 'Favori bulunamadı' });
  res.json({ ok: true });
});

// ── DELETE /api/quran/favorites/ayah/:sure/:ayah ──────────────────────────
// sure_no + ayah_no ile direkt sil (frontend için daha kolay)
router.delete('/favorites/ayah/:sure/:ayah', authenticate, (req, res) => {
  const sure_no = parseInt(req.params.sure, 10);
  const ayah_no = parseInt(req.params.ayah, 10);

  const changes = db.prepare(
    'DELETE FROM favorite_ayahs WHERE user_id=? AND sure_no=? AND ayah_no=?'
  ).run(req.userId, sure_no, ayah_no).changes;

  if (!changes) return res.status(404).json({ error: 'Favori bulunamadı' });
  res.json({ ok: true });
});

// ── GET /api/quran/favorites/check/:sure/:ayah ────────────────────────────
// Bu ayet favoride mi?
router.get('/favorites/check/:sure/:ayah', authenticate, (req, res) => {
  const row = db.prepare(
    'SELECT id FROM favorite_ayahs WHERE user_id=? AND sure_no=? AND ayah_no=?'
  ).get(req.userId, parseInt(req.params.sure), parseInt(req.params.ayah));
  res.json({ is_favorite: !!row, id: row?.id || null });
});

// ── GET /api/quran/hatim ──────────────────────────────────────────────────
router.get('/hatim', authenticate, (req, res) => {
  const row = db.prepare(
    'SELECT * FROM hatim_progress WHERE user_id=?'
  ).get(req.userId);

  res.json(row || { user_id: req.userId, sure_no: 1, ayah_no: 1, completed: 0 });
});

// ── PUT /api/quran/hatim ──────────────────────────────────────────────────
router.put('/hatim', authenticate, apiLimiter, (req, res) => {
  const { sure_no, ayah_no, completed } = req.body || {};

  if (!sure_no || !ayah_no) {
    return res.status(400).json({ error: 'sure_no ve ayah_no zorunlu' });
  }

  db.prepare(`
    INSERT INTO hatim_progress (user_id, sure_no, ayah_no, completed, updated_at)
    VALUES (?, ?, ?, ?, unixepoch())
    ON CONFLICT(user_id) DO UPDATE SET
      sure_no    = excluded.sure_no,
      ayah_no    = excluded.ayah_no,
      completed  = excluded.completed,
      updated_at = unixepoch()
  `).run(req.userId, sure_no, ayah_no, completed || 0);

  res.json({ ok: true });
});

module.exports = router;
