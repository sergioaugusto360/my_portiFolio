import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { env } from './config/env.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import { router } from './routes/index.js';

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          'default-src': ["'self'"],
          'style-src': ["'self'", 'https://fonts.googleapis.com'],
          'font-src': ["'self'", 'https://fonts.gstatic.com'],
          'img-src': ["'self'", 'data:', 'https://avatars.githubusercontent.com'],
          'connect-src': ["'self'"],
          // HTTPS é forçado pela hospedagem; manter esta diretiva quebraria `npm start` em http://localhost.
          'upgrade-insecure-requests': null,
        },
      },
    }),
  );
  app.use(
    cors({
      origin: env.corsOrigins,
      methods: ['GET', 'POST'],
    }),
  );
  app.use(express.json({ limit: '20kb' }));

  app.use(
    '/api',
    rateLimit({ windowMs: 60 * 1000, limit: 120, standardHeaders: 'draft-7', legacyHeaders: false }),
    router,
  );

  // Em produção, o próprio Express serve o build do front-end (deploy em um único serviço).
  const webDist = fileURLToPath(new URL('../../frontend/dist', import.meta.url));
  if (env.isProduction && existsSync(webDist)) {
    app.use(
      express.static(webDist, { maxAge: '1y', immutable: true, index: false }),
    );
    app.get(/^\/(?!api\/).*/, (_req, res) => {
      res.sendFile('index.html', { root: webDist, maxAge: 0 });
    });
  }

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
