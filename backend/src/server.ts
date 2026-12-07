import { createApp } from './app.js';
import { env } from './config/env.js';
import { checkDatabase, pool } from './db/pool.js';
import { applySchema } from './db/schema.js';

const app = createApp();

const server = app.listen(env.PORT, async () => {
  // Garante a tabela no primeiro deploy, sem precisar rodar a migração à mão.
  if (pool) {
    await applySchema(pool).catch((err: Error) => console.error('[db] falha ao aplicar schema:', err.message));
  }
  const db = await checkDatabase();
  console.log(`API rodando em http://localhost:${env.PORT}  (banco: ${db})`);
});

async function shutdown(signal: string) {
  console.log(`${signal} recebido, encerrando...`);
  server.close(async () => {
    await pool?.end();
    process.exit(0);
  });
}

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));
