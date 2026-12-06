import { createApp } from './app.js';
import { env } from './config/env.js';
import { checkDatabase, pool } from './db/pool.js';

const app = createApp();

const server = app.listen(env.PORT, async () => {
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
