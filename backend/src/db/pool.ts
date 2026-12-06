import pg from 'pg';
import { env } from '../config/env.js';

/** Pool único da aplicação. `null` quando DATABASE_URL não foi configurada. */
export const pool: pg.Pool | null = env.DATABASE_URL
  ? new pg.Pool({
      connectionString: env.DATABASE_URL,
      max: 10,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 5_000,
    })
  : null;

pool?.on('error', (err) => {
  console.error('[db] erro inesperado em conexão ociosa:', err.message);
});

export async function checkDatabase(): Promise<'up' | 'down' | 'disabled'> {
  if (!pool) return 'disabled';
  try {
    await pool.query('SELECT 1');
    return 'up';
  } catch {
    return 'down';
  }
}
