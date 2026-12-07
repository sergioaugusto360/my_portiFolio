import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import type pg from 'pg';

const schemaPath = fileURLToPath(new URL('../../../database/schema.sql', import.meta.url));

/** Aplica database/schema.sql. É idempotente (IF NOT EXISTS), então pode rodar a cada inicialização. */
export async function applySchema(pool: pg.Pool) {
  const sql = await readFile(schemaPath, 'utf8');
  await pool.query(sql);
}
