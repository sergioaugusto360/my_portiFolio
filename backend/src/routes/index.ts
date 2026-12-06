import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { checkDatabase } from '../db/pool.js';
import { HttpError } from '../middleware/errorHandler.js';
import { contactSchema, submitContact } from '../services/contactService.js';
import { listRepos } from '../services/githubService.js';

export const router = Router();

/** Limite rígido no contato para evitar spam: 5 mensagens a cada 15 minutos por IP. */
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Muitas mensagens em pouco tempo. Tente novamente em alguns minutos.' },
});

router.get('/health', async (_req, res) => {
  res.json({
    status: 'ok',
    uptime: Math.round(process.uptime()),
    database: await checkDatabase(),
    timestamp: new Date().toISOString(),
  });
});

router.get('/github/repos', async (_req, res) => {
  try {
    const { data, cached } = await listRepos();
    res.set('Cache-Control', 'public, max-age=300');
    res.set('X-Cache', cached ? 'HIT' : 'MISS');
    res.json({ data });
  } catch (err) {
    console.warn('[github]', (err as Error).message);
    throw new HttpError(502, 'Não foi possível consultar o GitHub agora');
  }
});

router.post('/contact', contactLimiter, async (req, res) => {
  const input = contactSchema.parse(req.body);

  // Honeypot preenchido: responde sucesso sem gravar, para não dar pistas ao robô.
  if (input.website) {
    res.status(202).json({ ok: true });
    return;
  }

  const saved = await submitContact(input, {
    ip: req.ip,
    userAgent: req.get('user-agent'),
  });
  res.status(201).json({ ok: true, id: saved.id, createdAt: saved.createdAt });
});
